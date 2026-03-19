// File: src/pages/ForgotPassword.jsx

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validate email
      if (!email) {
        throw new Error('Please enter your email address');
      }

      // Email validation regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error('Please enter a valid email address');
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Show success message
      setSuccess(true);
      setEmail('');

      // Redirect after 3 seconds
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-indigo-100 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Section - Features */}
          <div className="hidden lg:flex flex-col justify-center space-y-8">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <i className="fas fa-cloud-upload-alt text-white text-2xl"></i>
              </div>
              <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                CloudShare
              </h1>
            </div>

            {/* Main Message */}
            <div>
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-lock-open text-blue-600 text-xl"></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Recovery Made Easy</h3>
                  <p className="text-slate-600">We'll send you a link to reset your password in minutes</p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-envelope text-purple-600 text-xl"></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Secure Verification</h3>
                  <p className="text-slate-600">We'll verify it's really you via email confirmation</p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-shield-alt text-green-600 text-xl"></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Your Account is Safe</h3>
                  <p className="text-slate-600">Bank-level security protects all your files</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-clock text-orange-600 text-xl"></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Quick & Simple</h3>
                  <p className="text-slate-600">Takes less than 2 minutes to reset your password</p>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200">
              <h4 className="font-bold text-slate-900 mb-2">💡 Pro Tip</h4>
              <p className="text-sm text-slate-600">
                Check your spam folder if you don't see the reset email within a few minutes. Our emails sometimes end up there!
              </p>
            </div>
          </div>

          {/* Right Section - Form */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <i className="fas fa-key text-white text-2xl"></i>
                  </div>
                </div>
                <h2 className="text-3xl font-black text-slate-900 mb-2">Reset Password</h2>
                <p className="text-slate-600">Enter your email to receive a password reset link</p>
              </div>

              {/* Success Message */}
              {success && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">
                  <i className="fas fa-check-circle text-green-600 mt-0.5 flex-shrink-0"></i>
                  <div>
                    <p className="font-bold text-green-900 mb-1">Email sent successfully!</p>
                    <p className="text-sm text-green-700">Check your email for the password reset link. Redirecting to login...</p>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
                  <i className="fas fa-exclamation-circle text-red-600"></i>
                  <span className="text-sm text-red-700">{error}</span>
                </div>
              )}

              {/* Form */}
              {!success ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Email Input */}
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-slate-50 hover:bg-white"
                        disabled={loading}
                      />
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      We'll send a password reset link to this email address.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-6 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <i className="fas fa-spinner animate-spin"></i>
                        Sending Link...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-envelope"></i>
                        Send Reset Link
                      </>
                    )}
                  </button>

                  {/* Info Box */}
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-xs text-blue-700 flex items-center gap-2">
                      <i className="fas fa-info-circle flex-shrink-0"></i>
                      <span>The reset link will expire in 24 hours for security reasons</span>
                    </p>
                  </div>
                </form>
              ) : null}

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-slate-600">Or</span>
                </div>
              </div>

              {/* Action Links */}
              <div className="space-y-3">
                <Link
                  to="/login"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all font-semibold text-slate-700 flex items-center justify-center gap-2"
                >
                  <i className="fas fa-arrow-left"></i>
                  Back to Sign In
                </Link>

                <Link
                  to="/register"
                  className="w-full px-4 py-2.5 bg-slate-100 rounded-xl hover:bg-slate-200 transition-all font-semibold text-slate-700 flex items-center justify-center gap-2"
                >
                  <i className="fas fa-user-plus"></i>
                  Create New Account
                </Link>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-6 border-t border-slate-200 text-center text-xs text-slate-500">
                <p>
                  <a href="#" className="hover:text-slate-700">Contact Support</a> if you need additional help
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;