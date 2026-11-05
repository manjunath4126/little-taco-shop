# 🌮 Little Taco Shop - Full Stack MERN Application

A full-stack modern web application built for **Little Taco Shop** based on the GRIET Full Stack Web Development Lab specification and dark-themed UI designs with warm orange accents.

---

## 🛠️ Tech Stack (MERN)

- **M - MongoDB**: Local database (`mongodb://127.0.0.1:27017/little_taco_shop`) using Mongoose ODM with schemas for Orders, Users (Admin), Menu Items, and Contact messages.
- **E - Express.js**: RESTful backend API on Node.js handling orders, inventory, pricing, 18% GST calculation, customer messages, and JWT authentication.
- **R - React.js**: Fast SPA built with Vite, React Router DOM, Tailwind CSS, Lucide icons, and Cart/Auth Contexts.
- **N - Node.js**: Server runtime connecting all layers seamlessly.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** (v18+)
- **MongoDB** running locally on port `27017` (already active on Windows Service `MongoDB`)

### 2. Start the Backend Server (Port 5000)
```powershell
cd server
npm start
```
> The server automatically connects to MongoDB, seeds the default admin user, menu items, and initial sample orders.
> URL: **http://localhost:5000** (serves both API and the built React frontend!)

### 3. Start the Frontend Dev Server (Optional, with Hot Reload)
```powershell
cd client
npm run dev
```
> URL: **http://localhost:5173** (proxies API requests to port 5000)

---

## 🔐 Admin Credentials

- **Email**: `admin@gmail.com`
- **Password**: `password`
- *(New admin accounts can also be registered directly from the Admin Login screen)*

---

## 📱 Page Overview

| Route | Page Name | Description |
|---|---|---|
| `/` or `/index1.html` | **Home** | Hero section with *"Experience the Authentic Taste of Mexico"*, description, CTA *"Order Now"*, and taco platter image. |
| `/menu` or `/menu.html` | **Our Menu** | Interactive cards for 6 signature tacos and 3 refreshing drinks with real-time *"Add to Cart"*. |
| `/hours` or `/hours.html` | **Store Hours** | Dedicated dark card showcasing business hours (Sun-Thu 11am-9pm, Fri-Sat 11am-11pm). |
| `/contact` or `/contact1.html` | **Contact Us** | Inquiry message form connected to MongoDB + Nizampet location info. |
| `/order` or `/order.html` | **Place Your Order** | Quantity counters for all items, Delivery Information form, dynamic Subtotal + 18% GST calculation, and animated green Success card upon ordering. |
| `/admin/login` or `/admin_login.html` | **Admin Login** | Secure JWT authentication form with demo credentials. |
| `/admin/dashboard` or `/admin_dashboard.html` | **Admin Dashboard** | Real-time table displaying incoming customer orders, item breakdown, total pricing, and live Total Revenue calculation! |

---

## 📡 REST API Endpoints

- `GET /api/orders` - Retrieve all orders from MongoDB (sorted by date)
- `POST /api/orders` - Place a new order with automatic GST calculation
- `DELETE /api/orders/:id` - Delete an order (admin management)
- `GET /api/orders/stats` - Summary statistics (total orders, total revenue)
- `POST /api/auth/login` - Admin authentication with JWT
- `POST /api/auth/register` - Create new admin accounts
- `POST /api/contact` - Save customer contact messages
- `GET /api/menu` - Fetch menu items
