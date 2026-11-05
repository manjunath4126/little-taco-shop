import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, User as UserIcon, AlertCircle } from 'lucide-react';

const AdminLogin = () => {
  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Administrator',
    email: 'admin@gmail.com',
    password: 'password',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // If already authenticated, redirect
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    if (isRegistering) {
      const res = await register(formData.email, formData.password, formData.name);
      setSubmitting(false);
      if (res.success) {
        navigate('/admin/dashboard');
      } else {
        setError(res.message);
      }
    } else {
      const res = await login(formData.email, formData.password);
      setSubmitting(false);
      if (res.success) {
        navigate('/admin/dashboard');
      } else {
        setError(res.message);
      }
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-[#151619] border border-[#272932] rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden backdrop-blur-md">
        
        {/* Glow backdrop */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="text-center mb-8 relative">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#ff7a00] drop-shadow-[0_2px_12px_rgba(255,122,0,0.35)]">
            {isRegistering ? 'Register Admin' : 'Admin Login'}
          </h2>
          <p className="text-gray-400 text-xs mt-2">
            Demo credentials prefilled: <span className="text-gray-300">admin@gmail.com</span> / <span className="text-gray-300">password</span>
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-950/40 border border-red-500/60 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {isRegistering && (
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-gray-500 absolute left-4 top-3.5" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Administrator"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#0e0f11] border border-[#2b2e37] text-white text-sm placeholder-gray-500 focus:outline-none focus:border-[#ff7a00] transition"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-500 absolute left-4 top-3.5" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="admin@gmail.com"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#0e0f11] border border-[#2b2e37] text-white text-sm placeholder-gray-500 focus:outline-none focus:border-[#ff7a00] transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-500 absolute left-4 top-3.5" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#0e0f11] border border-[#2b2e37] text-white text-sm placeholder-gray-500 focus:outline-none focus:border-[#ff7a00] transition"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="btn-orange-glow w-full text-white font-bold py-3.5 px-6 rounded-full text-sm sm:text-base tracking-wide shadow-lg transition duration-200 cursor-pointer"
            >
              {submitting
                ? 'Processing...'
                : isRegistering
                ? 'Create Account'
                : 'Login to Dashboard'}
            </button>
          </div>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError('');
              }}
              className="text-xs text-gray-400 hover:text-orange-400 transition"
            >
              {isRegistering
                ? 'Already have an account? Login here'
                : "Don't have an account? Register here"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
