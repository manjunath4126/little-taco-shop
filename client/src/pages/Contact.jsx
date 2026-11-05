import React, { useState } from 'react';
import axios from 'axios';
import { Mail, Phone, MapPin, Send, RotateCcw, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState({ submitting: false, success: false, error: '' });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setStatus({ submitting: false, success: false, error: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ submitting: false, success: false, error: 'Please fill out all fields.' });
      return;
    }

    setStatus({ submitting: true, success: false, error: '' });
    try {
      await axios.post('/api/contact', formData);
      setStatus({ submitting: false, success: true, error: '' });
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setStatus((prev) => ({ ...prev, success: false }));
      }, 5000);
    } catch (err) {
      console.error(err);
      setStatus({
        submitting: false,
        success: false,
        error: 'Failed to send message. Please try again later.',
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#ff7a00] mb-3 drop-shadow-[0_2px_12px_rgba(255,122,0,0.3)]">
          Contact Us
        </h1>
        <p className="text-gray-300 text-base">
          Have questions, catering inquiries, or feedback? Send us a message or visit our shop!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
        
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-[#151619] border border-[#262830] rounded-3xl p-6 sm:p-8 shadow-xl">
          <h2 className="font-serif text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span>Send Us A Message</span>
          </h2>

          {status.success && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/60 text-emerald-300 text-sm flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Thank you! Your message has been submitted successfully.</span>
            </div>
          )}

          {status.error && (
            <div className="mb-6 p-4 rounded-xl bg-red-950/40 border border-red-500/60 text-red-300 text-sm">
              {status.error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Name:
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full px-4 py-3 rounded-xl bg-[#0e0f11] border border-[#2b2e37] text-white placeholder-gray-500 focus:outline-none focus:border-[#ff7a00] focus:ring-1 focus:ring-[#ff7a00] transition"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email:
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your email"
                required
                className="w-full px-4 py-3 rounded-xl bg-[#0e0f11] border border-[#2b2e37] text-white placeholder-gray-500 focus:outline-none focus:border-[#ff7a00] focus:ring-1 focus:ring-[#ff7a00] transition"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                Your Message:
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Type your message here"
                required
                className="w-full px-4 py-3 rounded-xl bg-[#0e0f11] border border-[#2b2e37] text-white placeholder-gray-500 focus:outline-none focus:border-[#ff7a00] focus:ring-1 focus:ring-[#ff7a00] transition"
              />
            </div>

            <div className="flex items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={status.submitting}
                className="btn-orange-glow text-white font-bold px-6 py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 flex-1 sm:flex-none"
              >
                <Send className="w-4 h-4" />
                {status.submitting ? 'Sending...' : 'Send Message'}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 rounded-xl border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white text-sm transition flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
            </div>
          </form>
        </div>

        {/* Location & Info Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="overflow-hidden rounded-3xl border border-[#262830] bg-[#151619]">
            <img
              src="/images/hero-tacos.jpg"
              alt="Little Taco Shop Tacos"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="font-serif text-xl font-bold text-[#ff7a00] mb-4">
                Our Location
              </h3>
              
              <div className="space-y-4 text-sm text-gray-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Address:</p>
                    <p className="text-gray-400">Road No: 2, Nizampet</p>
                    <p className="text-gray-400">Hyderabad, Telangana - 500090</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-orange-400 shrink-0" />
                  <div>
                    <p className="font-semibold text-white">Phone:</p>
                    <a href="tel:+917670969278" className="text-orange-400 hover:underline">
                      +91 7670969278
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-orange-400 shrink-0" />
                  <div>
                    <p className="font-semibold text-white">Email:</p>
                    <span className="text-gray-400">contact@littletacoshop.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
