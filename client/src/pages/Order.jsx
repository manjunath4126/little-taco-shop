import React, { useState } from 'react';
import axios from 'axios';
import { useCart, ITEM_PRICES } from '../context/CartContext';
import { Plus, Minus, ShoppingBag, CheckCircle2, AlertCircle } from 'lucide-react';

const Order = () => {
  const { quantities, setItemQty, clearCart, subtotal, gst, total } = useCart();

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleQtyChange = (key, delta) => {
    const current = quantities[key] || 0;
    const nextVal = Math.max(0, current + delta);
    setItemQty(key, nextVal);
  };

  const handleDirectInput = (key, val) => {
    const parsed = parseInt(val, 10);
    setItemQty(key, isNaN(parsed) ? 0 : Math.max(0, parsed));
  };

  const handleCustomerChange = (e) => {
    setCustomer((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmitOrder = async (e) => {
    if (e) e.preventDefault();
    setErrorMessage('');

    if (total <= 0) {
      setErrorMessage('Please select at least one taco or drink to place an order.');
      return;
    }

    if (!customer.name.trim() || !customer.phone.trim() || !customer.address.trim()) {
      setErrorMessage('Please provide your Full Name, Phone Number, and Delivery Address.');
      return;
    }

    setSubmitting(true);
    try {
      const orderPayload = {
        name: customer.name.trim(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
        ...quantities,
        subtotal,
        gst,
        totalPrice: total,
      };

      // 1. Save to MongoDB Backend
      const res = await axios.post('/api/orders', orderPayload);

      // 2. Also save to localStorage for lab compatibility
      try {
        const localOrders = JSON.parse(localStorage.getItem('orders')) || [];
        localOrders.push(orderPayload);
        localStorage.setItem('orders', JSON.stringify(localOrders));
      } catch (err) {
        console.warn('localStorage error:', err);
      }

      // Success State matching screenshot
      setOrderSuccess({
        subtotal: subtotal.toFixed(2),
        gst: gst.toFixed(2),
        totalPaid: total.toFixed(2),
      });

      // Clear form & cart
      clearCart();
      setCustomer({ name: '', phone: '', address: '' });
      setSubmitting(false);
    } catch (err) {
      console.error(err);
      setSubmitting(false);
      setErrorMessage(
        err.response?.data?.message || 'Failed to submit order. Please check that the server is running.'
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
          Place Your <span className="text-[#ff7a00]">Order</span>
        </h1>
        <p className="text-gray-400 text-sm">
          Customize your taco selection and enter your delivery details below.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-6 p-4 rounded-2xl bg-red-950/40 border border-red-500/60 text-red-300 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Menu Items & Delivery Info */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Select Items Card */}
          <div className="bg-[#151619] border border-[#24262d] rounded-3xl p-6 sm:p-8 shadow-xl">
            <h2 className="font-serif text-2xl font-bold text-[#ff7a00] mb-6">
              Select Your Items
            </h2>

            <div className="space-y-4">
              {Object.entries(ITEM_PRICES).map(([id, item]) => {
                const qty = quantities[item.key] || 0;
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-[#0e0f11] border border-[#242730] hover:border-[#383d4a] transition-all"
                  >
                    <div>
                      <h4 className="text-white font-semibold text-sm sm:text-base">
                        {item.name}
                      </h4>
                      <p className="text-[#ff7a00] font-medium text-xs sm:text-sm">
                        {item.price} Rs/-
                      </p>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => handleQtyChange(item.key, -1)}
                        className="w-8 h-8 rounded-lg bg-[#1f2229] hover:bg-[#2b2f38] text-gray-300 flex items-center justify-center transition"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>

                      <input
                        type="number"
                        min="0"
                        value={qty}
                        onChange={(e) => handleDirectInput(item.key, e.target.value)}
                        className="w-12 text-center bg-[#15171c] border border-gray-700 rounded-lg py-1 text-white font-bold text-sm focus:outline-none focus:border-[#ff7a00]"
                      />

                      <button
                        type="button"
                        onClick={() => handleQtyChange(item.key, 1)}
                        className="w-8 h-8 rounded-lg bg-[#ff7a00]/20 hover:bg-[#ff7a00] text-[#ff7a00] hover:text-white flex items-center justify-center transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Delivery Information Card */}
          <div className="bg-[#151619] border border-[#24262d] rounded-3xl p-6 sm:p-8 shadow-xl">
            <h2 className="font-serif text-2xl font-bold text-[#ff7a00] mb-6">
              Delivery Information
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={customer.name}
                  onChange={handleCustomerChange}
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#0e0f11] border border-[#2b2e37] text-white placeholder-gray-500 focus:outline-none focus:border-[#ff7a00] transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={customer.phone}
                  onChange={handleCustomerChange}
                  placeholder="+91 9876543210"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#0e0f11] border border-[#2b2e37] text-white placeholder-gray-500 focus:outline-none focus:border-[#ff7a00] transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Delivery Address
                </label>
                <textarea
                  name="address"
                  rows="3"
                  value={customer.address}
                  onChange={handleCustomerChange}
                  placeholder="Enter full address..."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#0e0f11] border border-[#2b2e37] text-white placeholder-gray-500 focus:outline-none focus:border-[#ff7a00] transition"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Order Total Card (Matching Screenshot) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="bg-[#1b1713] border border-[#37271c] rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            <h2 className="font-serif text-3xl font-bold text-white mb-6">
              Order Total
            </h2>

            <div className="space-y-3 text-base text-gray-300 mb-6">
              <div className="flex justify-between items-center">
                <span>Subtotal:</span>
                <span className="font-semibold text-white">{subtotal.toFixed(2)} Rs/-</span>
              </div>
              <div className="flex justify-between items-center">
                <span>GST (18%):</span>
                <span className="font-semibold text-white">{gst.toFixed(2)} Rs/-</span>
              </div>
              
              <div className="h-px bg-[#3f2c20] my-4" />

              <div className="flex justify-between items-center text-lg sm:text-xl font-bold">
                <span className="text-white">Total:</span>
                <span className="text-[#ff7a00] text-2xl">{total.toFixed(2)} Rs/-</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmitOrder}
              disabled={submitting}
              className="btn-orange-glow w-full text-white font-bold text-lg py-4 px-6 rounded-full shadow-xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {submitting ? 'Placing Order...' : 'Submit Order'}
            </button>

            {/* Success Box Matching Screenshot 6 */}
            {orderSuccess && (
              <div className="mt-6 p-5 rounded-2xl bg-[#0c1f13] border border-emerald-500/70 text-emerald-400 space-y-1.5 shadow-lg animate-in fade-in">
                <div className="font-bold text-lg text-emerald-300 flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5" /> Success!
                </div>
                <div className="text-sm flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold">{orderSuccess.subtotal} Rs/-</span>
                </div>
                <div className="text-sm flex justify-between">
                  <span>GST:</span>
                  <span className="font-semibold">{orderSuccess.gst} Rs/-</span>
                </div>
                <div className="text-base font-bold text-emerald-300 flex justify-between pt-1 border-t border-emerald-500/30">
                  <span>Total Paid:</span>
                  <span>{orderSuccess.totalPaid} Rs/-</span>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Order;
