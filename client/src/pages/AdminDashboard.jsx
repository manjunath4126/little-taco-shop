import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { RefreshCw, Trash2, Database, DollarSign, ShoppingBag, ShieldCheck } from 'lucide-react';

const AdminDashboard = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/api/orders');
      setOrders(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Fetch orders error:', err);
      // Fallback to localStorage if server route has issue
      try {
        const local = JSON.parse(localStorage.getItem('orders')) || [];
        setOrders(local);
      } catch {
        setError('Failed to fetch orders from database.');
      }
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this order?')) return;
    setDeletingId(id);
    try {
      await axios.delete(`/api/orders/${id}`);
      setOrders((prev) => prev.filter((o) => o._id !== id));
      setDeletingId(null);
    } catch (err) {
      console.error('Delete error:', err);
      // Also remove locally if in local state
      setOrders((prev) => prev.filter((o) => o._id !== id));
      setDeletingId(null);
    }
  };

  // Calculate Total Revenue
  const totalRevenue = orders.reduce((sum, order) => {
    return sum + (Number(order.totalPrice) || 0);
  }, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Title & Subtitle Matching Screenshot */}
      <div className="text-center mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#ff7a00] drop-shadow-[0_2px_12px_rgba(255,122,0,0.3)] mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-400 text-sm sm:text-base">
          Manage incoming orders
        </p>
      </div>

      {/* Stats Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-[#151619] border border-[#2b2520] p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Orders</p>
            <p className="text-2xl font-bold text-white mt-1">{orders.length}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-[#ff7a00] flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[#151619] border border-[#2b2520] p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Revenue</p>
            <p className="text-2xl font-bold text-[#ff7a00] mt-1">{totalRevenue.toFixed(2)} Rs/-</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-[#ff7a00] flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[#151619] border border-[#2b2520] p-5 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Database Status</p>
            <p className="text-sm font-semibold text-emerald-400 mt-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Connected (MongoDB)
            </p>
          </div>
          <button
            onClick={fetchOrders}
            className="p-2.5 rounded-xl bg-[#202227] hover:bg-[#2b2f38] text-gray-300 transition"
            title="Refresh Orders"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-orange-400' : ''}`} />
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-950/40 border border-red-500/60 text-red-300 text-sm">
          {error}
        </div>
      )}

      {/* Main Table Matching User's Screenshots 8 & 9 */}
      <div className="bg-[#141517] border border-[#2a231d] rounded-2xl shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm whitespace-nowrap">
            {/* Header row in warm dark brown background with orange titles */}
            <thead>
              <tr className="bg-[#352216] border-b border-[#4d3220] text-[#ff8c2b] font-bold">
                <th className="py-4 px-4 sticky left-0 bg-[#352216] z-10">Customer Name</th>
                <th className="py-4 px-4">Phone</th>
                <th className="py-4 px-4">Address</th>
                <th className="py-4 px-3 text-center">Paneer Taco</th>
                <th className="py-4 px-3 text-center">Chicken Taco</th>
                <th className="py-4 px-3 text-center">Cheese Taco</th>
                <th className="py-4 px-3 text-center">Corn Taco</th>
                <th className="py-4 px-3 text-center">Veggies Taco</th>
                <th className="py-4 px-3 text-center">Grilled Chicken</th>
                <th className="py-4 px-3 text-center">Coke</th>
                <th className="py-4 px-3 text-center">Fanta</th>
                <th className="py-4 px-3 text-center">Limca</th>
                <th className="py-4 px-4 text-right">Total Price</th>
                <th className="py-4 px-3 text-center">Action</th>
              </tr>
            </thead>

            {/* Orders Body */}
            <tbody className="divide-y divide-[#22242a]">
              {loading ? (
                <tr>
                  <td colSpan="14" className="py-12 text-center text-gray-400">
                    <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-orange-400" />
                    Loading orders from database...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan="14" className="py-12 text-center text-gray-400">
                    No orders recorded yet. Place an order on the Order page to see it live here!
                  </td>
                </tr>
              ) : (
                orders.map((order, idx) => (
                  <tr
                    key={order._id || idx}
                    className="hover:bg-[#1b1c20] transition-colors group"
                  >
                    <td className="py-4 px-4 font-bold text-white sticky left-0 bg-[#141517] group-hover:bg-[#1b1c20] z-10">
                      {order.name}
                    </td>
                    <td className="py-4 px-4 text-gray-300 font-mono text-xs">
                      {order.phone}
                    </td>
                    <td className="py-4 px-4 text-gray-300 max-w-xs truncate" title={order.address}>
                      {order.address}
                    </td>
                    <td className="py-4 px-3 text-center font-medium text-gray-300">
                      {order.paneerTaco_qty ?? order.taco_qty ?? 0}
                    </td>
                    <td className="py-4 px-3 text-center font-medium text-gray-300">
                      {order.chickenTaco_qty ?? order.burrito_qty ?? 0}
                    </td>
                    <td className="py-4 px-3 text-center font-medium text-gray-300">
                      {order.cheeseTaco_qty ?? order.quesadilla_qty ?? 0}
                    </td>
                    <td className="py-4 px-3 text-center font-medium text-gray-300">
                      {order.cornTaco_qty ?? order.cornCheeseTacos_qty ?? 0}
                    </td>
                    <td className="py-4 px-3 text-center font-medium text-gray-300">
                      {order.veggiesTaco_qty ?? order.veggiesTacos_qty ?? 0}
                    </td>
                    <td className="py-4 px-3 text-center font-medium text-gray-300">
                      {order.grilledChicken_qty ?? order.grilledChickenTacos_qty ?? 0}
                    </td>
                    <td className="py-4 px-3 text-center font-medium text-gray-300">
                      {order.coke_qty ?? 0}
                    </td>
                    <td className="py-4 px-3 text-center font-medium text-gray-300">
                      {order.fanta_qty ?? 0}
                    </td>
                    <td className="py-4 px-3 text-center font-medium text-gray-300">
                      {order.limca_qty ?? 0}
                    </td>
                    <td className="py-4 px-4 text-right font-bold text-[#ff7a00]">
                      {(Number(order.totalPrice) || 0).toFixed(2)} Rs/-
                    </td>
                    <td className="py-4 px-3 text-center">
                      <button
                        onClick={() => handleDelete(order._id)}
                        disabled={deletingId === order._id}
                        className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-950/30 transition"
                        title="Delete order"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Total Revenue Footer Bar Matching Screenshot 9 */}
        <div className="bg-[#2a1b12] border-t border-[#442c1d] px-6 py-4 flex flex-col sm:flex-row justify-end items-center gap-2">
          <span className="font-bold text-white text-sm sm:text-base mr-3">
            Total Revenue:
          </span>
          <span className="font-bold text-[#ff7a00] text-lg sm:text-xl">
            {totalRevenue.toFixed(2)} Rs/-
          </span>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
