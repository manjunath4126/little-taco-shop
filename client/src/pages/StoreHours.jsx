import React from 'react';
import { Clock, Calendar, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const StoreHours = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto w-full text-center">
        
        {/* Page Title */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#ff7a00] mb-4 drop-shadow-[0_2px_15px_rgba(255,122,0,0.35)]">
          Store Hours
        </h1>

        <p className="text-gray-300 text-base sm:text-lg mb-10 max-w-xl mx-auto">
          We are open 7 days a week! Stop by and satisfy your cravings.
        </p>

        {/* Central Hours Card */}
        <div className="bg-[#1b1713]/90 border border-[#35281e] rounded-3xl p-8 sm:p-12 max-w-md mx-auto shadow-2xl relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />

          {/* Sunday - Thursday */}
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#ff7a00] tracking-tight mb-2">
              Sunday - Thursday
            </h2>
            <p className="text-lg sm:text-xl font-semibold text-gray-100 tracking-wide">
              11:00 AM - 9:00 PM
            </p>
          </div>

          <div className="w-24 h-px bg-[#3e2e22] mx-auto my-6" />

          {/* Friday - Saturday */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#ff7a00] tracking-tight mb-2">
              Friday - Saturday
            </h2>
            <p className="text-lg sm:text-xl font-semibold text-gray-100 tracking-wide">
              11:00 AM - 11:00 PM
            </p>
          </div>
        </div>

        {/* Additional Info Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto text-left">
          <div className="p-5 rounded-2xl bg-[#141518]/70 border border-white/5 flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-400 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Our Location</h4>
              <p className="text-xs text-gray-400 mt-1">Road No: 2, Nizampet, Hyderabad, Telangana</p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#141518]/70 border border-white/5 flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-400 shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Direct Line</h4>
              <p className="text-xs text-gray-400 mt-1">
                <a href="tel:+917670969278" className="hover:text-orange-400 transition">
                  +91 7670969278
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Link
            to="/order"
            className="btn-orange-glow text-white font-bold px-8 py-3 rounded-full text-base inline-block shadow-lg"
          >
            Order Takeaway / Delivery
          </Link>
        </div>

      </div>
    </div>
  );
};

export default StoreHours;
