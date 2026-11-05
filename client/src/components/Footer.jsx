import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full border-t border-[#1e2025] bg-[#0a0a0c] py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-500 gap-4">
        <div className="flex items-center gap-2">
          <span className="font-serif text-white font-bold">Little <span className="text-[#ff7a00]">Taco</span> Shop</span>
          <span>•</span>
          <p>Copyright &copy; {new Date().getFullYear()} Taco Shop. All rights reserved.</p>
        </div>
        <div className="flex items-center space-x-6 text-xs text-gray-400">
          <Link to="/hours" className="hover:text-orange-400 transition">Store Hours</Link>
          <Link to="/contact" className="hover:text-orange-400 transition">Location & Contact</Link>
          <Link to="/admin/login" className="hover:text-orange-400 transition">Staff Portal</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
