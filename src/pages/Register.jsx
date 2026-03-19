// File: src/pages/Register.jsx

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    agreeTerms: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!formData.agreeTerms) return setError('Please accept terms');
    
    setLoading(true);
    // Simulating API call
    setTimeout(() => {
      localStorage.setItem('user', JSON.stringify({ name: formData.fullName }));
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex items-center justify-center p-4">
      {/* Background decorative elements for a premium feel */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/50 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-100/50 blur-[120px]"></div>
      </div>

      <div className="w-full max-w-[460px] animate-in fade-in zoom-in duration-500">
        <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-10 md:p-12 border border-white">
          
          {/* Header */}
          <div className="mb-10">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-blue-200">
              <i className="fas fa-cloud text-white text-xl"></i>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Create account</h2>
          </div>

          {error && (
            <div className="mb-6 py-3 px-4 bg-red-50 text-red-600 text-xs font-bold rounded-lg border border-red-100 flex items-center gap-2">
              <i className="fas fa-circle-exclamation"></i> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1">Full Name</label>
              <input
                type="text"
                name="fullName"
                required
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-50 focus:bg-white focus:border-blue-400 transition-all font-semibold text-slate-800 placeholder:text-slate-300"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1">Email Address</label>
              <input
                type="email"
                name="email"
                required
                onChange={handleChange}
                placeholder="john@company.com"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-50 focus:bg-white focus:border-blue-400 transition-all font-semibold text-slate-800 placeholder:text-slate-300"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1">Password</label>
              <input
                type="password"
                name="password"
                required
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-50 focus:bg-white focus:border-blue-400 transition-all font-semibold text-slate-800 placeholder:text-slate-300"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input
                type="checkbox"
                name="agreeTerms"
                onChange={handleChange}
                className="w-5 h-5 rounded-md border-slate-200 text-blue-600 focus:ring-blue-500 transition-all cursor-pointer"
              />
              <label className="text-xs text-slate-500 font-medium leading-relaxed">
                I agree to the <button type="button" className="text-slate-900 font-bold hover:underline">Terms of Service</button>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-slate-200 active:scale-[0.98] disabled:opacity-50 mt-4 flex items-center justify-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500 font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 font-bold hover:text-blue-700 transition-colors">Log in</Link>
          </p>
        </div>

        {/* Minimal Footer */}
        <div className="mt-8 flex justify-center gap-8 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
          <span className="cursor-pointer hover:text-slate-600">Support</span>
          <span className="cursor-pointer hover:text-slate-600">Privacy</span>
          <span className="cursor-pointer hover:text-slate-600">Security</span>
        </div>
      </div>
    </div>
  );
};

export default Register;