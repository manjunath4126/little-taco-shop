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

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB at:', MONGO_URI);
    await ensureAdminExists();
    await ensureMenuItemsExist();
    await ensureSampleOrdersExist();
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
  });

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/menu', menuRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});

// Serve frontend in production if built
const clientDist = path.join(__dirname, '../client/dist');
app.use(express.static(clientDist));
app.get('*', (req, res) => {
  // If not an api route, serve index.html
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(clientDist, 'index.html'), (err) => {
      if (err) {
        res.status(200).send('Little Taco Shop API is running. Vite dev server runs at http://localhost:5173');
      }
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Little Taco Shop Server listening on http://localhost:${PORT}`);
});
