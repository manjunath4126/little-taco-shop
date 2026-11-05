import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Menu from './pages/Menu';
import StoreHours from './pages/StoreHours';
import Contact from './pages/Contact';
import Order from './pages/Order';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-[#0c0d0f] text-gray-200">
            <Navbar />
            <main className="flex-1">
              <Routes>
                {/* Modern SPA routes */}
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/hours" element={<StoreHours />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/order" element={<Order />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />

                {/* Legacy file-name compatibility from original Lab PDF */}
                <Route path="/index1.html" element={<Navigate to="/" replace />} />
                <Route path="/menu.html" element={<Navigate to="/menu" replace />} />
                <Route path="/hours.html" element={<Navigate to="/hours" replace />} />
                <Route path="/contact1.html" element={<Navigate to="/contact" replace />} />
                <Route path="/order.html" element={<Navigate to="/order" replace />} />
                <Route path="/admin_login.html" element={<Navigate to="/admin/login" replace />} />
                <Route path="/admin_dashboard.html" element={<Navigate to="/admin/dashboard" replace />} />

                {/* Catch all fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
