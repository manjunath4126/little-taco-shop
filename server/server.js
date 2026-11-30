import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes, { ensureAdminExists } from './routes/auth.js';
import ordersRoutes, { ensureSampleOrdersExist } from './routes/orders.js';
import contactRoutes from './routes/contact.js';
import menuRoutes, { ensureMenuItemsExist } from './routes/menu.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/little_taco_shop';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Helper to auto-encode password characters and remove accidental < > brackets in MongoDB URI
export function formatMongoUri(rawUri) {
  if (!rawUri || !rawUri.includes('://')) return rawUri;
  try {
    const protoEnd = rawUri.indexOf('://') + 3;
    const proto = rawUri.slice(0, protoEnd);
    const lastAt = rawUri.lastIndexOf('@');
    if (protoEnd > 2 && lastAt > protoEnd) {
      const creds = rawUri.slice(protoEnd, lastAt);
      const hostAndRest = rawUri.slice(lastAt + 1);
      const colon = creds.indexOf(':');
      if (colon > 0) {
        let user = creds.slice(0, colon);
        let pass = creds.slice(colon + 1);
        if (pass.startsWith('<') && pass.endsWith('>')) {
          pass = pass.slice(1, -1);
        }
        return (
          proto +
          encodeURIComponent(decodeURIComponent(user)) +
          ':' +
          encodeURIComponent(decodeURIComponent(pass)) +
          '@' +
          hostAndRest
        );
      }
    }
  } catch (e) {
    console.warn('URI formatting warning:', e.message);
  }
  return rawUri;
}

// Serverless-friendly cached MongoDB connection
let isConnected = false;

export const connectDB = async () => {
  if (isConnected || mongoose.connection.readyState >= 1) {
    return;
  }
  const formattedUri = formatMongoUri(MONGO_URI);
  try {
    const db = await mongoose.connect(formattedUri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = db.connections[0].readyState >= 1;
    console.log('✅ Connected to MongoDB at:', formattedUri.includes('@') ? 'MongoDB Atlas' : formattedUri);
    await ensureAdminExists();
    await ensureMenuItemsExist();
    await ensureSampleOrdersExist();
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
  }
};

// Initial connection attempt
connectDB();

// Middleware to ensure DB connection per request on serverless
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

// API Routes (mounted with and without /api prefix for flexible Vercel rewrites)
app.use('/api/auth', authRoutes);
app.use('/auth', authRoutes);

app.use('/api/orders', ordersRoutes);
app.use('/orders', ordersRoutes);

app.use('/api/contact', contactRoutes);
app.use('/contact', contactRoutes);

app.use('/api/menu', menuRoutes);
app.use('/menu', menuRoutes);

// Health check
app.get(['/api/health', '/health'], (req, res) => {
  res.json({
    status: 'ok',
    database: mongoose.connection.readyState >= 1 ? 'connected' : 'disconnected',
    time: new Date(),
  });
});

// Serve frontend in standalone production mode
const clientDist = path.join(__dirname, '../client/dist');
app.use(express.static(clientDist));
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(clientDist, 'index.html'), (err) => {
      if (err) {
        res.status(200).send('Little Taco Shop Server is active.');
      }
    });
  }
});

// Only listen when running standalone (not under Vercel serverless)
if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`🚀 Little Taco Shop Server listening on http://localhost:${PORT}`);
  });
}

export default app;
