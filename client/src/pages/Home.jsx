import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-8 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6 lg:space-y-8 pr-0 lg:pr-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-[1.15] tracking-tight">
              Experience the <br />
              <span className="text-[#ff7a00] drop-shadow-[0_2px_15px_rgba(255,122,0,0.35)]">
                Authentic
              </span>{' '}
              Taste of <br />
              Mexico
            </h1>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
              Welcome to Taco Shop! We pride ourselves on serving delicious tacos
              made with the freshest ingredients. From our signature crunchy
              chicken tacos to delightful vegetarian options, there's something
              for everyone.
            </p>

            <div className="pt-2">
              <Link
                to="/order"
                className="btn-orange-glow inline-flex items-center justify-center text-white font-bold text-base sm:text-lg px-8 py-3.5 rounded-full shadow-lg hover:shadow-orange-500/40"
              >
                Order Now
              </Link>
            </div>
          </div>

          {/* Right Hero Image Column */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-xl overflow-hidden rounded-[28px] sm:rounded-[36px] shadow-2xl border border-white/5 bg-[#141518]">
              <img
                src="/images/hero-tacos.jpg"
                alt="Authentic Mexican Tacos Platter"
                className="w-full h-auto object-cover object-center transform hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[28px] sm:rounded-[36px] pointer-events-none" />
            </div>
          </div>

        </div>

        {/* Feature Highlights from PDF */}
        <div className="mt-16 sm:mt-24 pt-12 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-6 rounded-2xl bg-[#141518]/60 border border-white/5 hover:border-orange-500/30 transition">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center mx-auto mb-4 text-2xl">
              🌮
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Handcrafted Tacos</h3>
            <p className="text-sm text-gray-400">
              Stone-ground corn tortillas baked fresh daily with traditional recipes.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#141518]/60 border border-white/5 hover:border-orange-500/30 transition">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center mx-auto mb-4 text-2xl">
              🥬
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Fresh Ingredients</h3>
            <p className="text-sm text-gray-400">
              Locally sourced crisp vegetables, premium paneer, and prime cuts.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#141518]/60 border border-white/5 hover:border-orange-500/30 transition">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center mx-auto mb-4 text-2xl">
              ⚡
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Fast Ordering</h3>
            <p className="text-sm text-gray-400">
              Seamless online ordering with real-time tracking directly to your doorstep.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
