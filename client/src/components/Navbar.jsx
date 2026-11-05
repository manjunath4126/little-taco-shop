import React from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const { totalItemsCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const isDashboard = location.pathname.startsWith('/admin/dashboard');

  return (
    <header className="w-full bg-[#0d0e10]/95 backdrop-blur-md sticky top-0 z-50 border-b border-[#202227]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="text-2xl sm:text-3xl font-serif tracking-tight flex items-center gap-1 group">
          <span className="text-white font-bold transition-colors">Little</span>
          <span className="text-[#ff7a00] font-extrabold drop-shadow-[0_0_12px_rgba(255,122,0,0.4)]">Taco</span>
          <span className="text-white font-bold transition-colors">Shop</span>
        </Link>

        {/* Center Nav Links */}
        {!isDashboard ? (
          <nav className="hidden md:flex items-center space-x-1 sm:space-x-2">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#291e17] text-[#ff8c2b] shadow-inner'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/menu"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#291e17] text-[#ff8c2b] shadow-inner'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              Our Menu
            </NavLink>

            <NavLink
              to="/hours"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#291e17] text-[#ff8c2b] shadow-inner'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              Store Hours
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#291e17] text-[#ff8c2b] shadow-inner'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              Contact Us
            </NavLink>

            <NavLink
              to="/order"
              className={({ isActive }) =>
                `relative px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#291e17] text-[#ff8c2b] shadow-inner'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              Order
              {totalItemsCount > 0 && (
                <span className="ml-1.5 px-2 py-0.5 text-xs font-bold rounded-full bg-[#ff7a00] text-white">
                  {totalItemsCount}
                </span>
              )}
            </NavLink>
          </nav>
        ) : (
          <div className="hidden md:flex items-center text-sm text-gray-400">
            <span className="text-gray-200 font-semibold mr-2">Admin Mode</span>
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
        )}

        {/* Right CTA */}
        <div className="flex items-center space-x-3">
          {isDashboard ? (
            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="px-4 py-2 text-xs font-semibold text-gray-300 bg-[#1e2025] hover:bg-[#282a32] rounded-full transition"
              >
                View Website
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate('/admin/login');
                }}
                className="px-5 py-2 text-sm font-semibold rounded-full bg-[#202227] hover:bg-red-950/40 text-gray-200 hover:text-red-400 border border-gray-700/60 hover:border-red-600/50 transition-all shadow"
              >
                Logout
              </button>
            </div>
          ) : isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                to="/admin/dashboard"
                className="btn-orange-glow text-white font-semibold px-5 py-2 text-sm rounded-full tracking-wide inline-flex items-center gap-2"
              >
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="px-3.5 py-1.5 text-xs font-medium text-gray-400 hover:text-white transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/admin/login"
              className="btn-orange-glow text-white font-semibold px-6 py-2.5 text-sm rounded-full tracking-wide inline-flex items-center gap-1.5"
            >
              Admin Login
            </Link>
          )}
        </div>
      </div>

      {/* Mobile nav links */}
      {!isDashboard && (
        <div className="md:hidden flex items-center justify-around py-2.5 border-t border-[#1c1d22] bg-[#0c0d0f] text-xs">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'text-[#ff7a00] font-bold' : 'text-gray-400')}>
            Home
          </NavLink>
          <NavLink to="/menu" className={({ isActive }) => (isActive ? 'text-[#ff7a00] font-bold' : 'text-gray-400')}>
            Our Menu
          </NavLink>
          <NavLink to="/hours" className={({ isActive }) => (isActive ? 'text-[#ff7a00] font-bold' : 'text-gray-400')}>
            Store Hours
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'text-[#ff7a00] font-bold' : 'text-gray-400')}>
            Contact Us
          </NavLink>
          <NavLink to="/order" className={({ isActive }) => (isActive ? 'text-[#ff7a00] font-bold' : 'text-gray-400')}>
            Order ({totalItemsCount})
          </NavLink>
        </div>
      )}
    </header>
  );
};

export default Navbar;
