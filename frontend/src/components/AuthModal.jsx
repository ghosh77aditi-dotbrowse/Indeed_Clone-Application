import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, Sparkles, Building2, User, Lock, Mail, ArrowRight } from 'lucide-react';

export const AuthModal = () => {
  const {
    isAuthModalOpen,
    authModalTab,
    closeAuthModal,
    openAuthModal,
    login,
    register,
    quickDemoLogin,
  } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'seeker',
    companyName: '',
  });

  const [loading, setLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (authModalTab === 'login') {
      await login(formData.email, formData.password);
    } else {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        companyName: formData.companyName,
      });
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-gray-200 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center gap-1.5">
            <span className="text-2xl font-black text-[#2557a7]">indeed</span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#2557a7] mb-1"></span>
          </div>
          <button
            onClick={closeAuthModal}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => openAuthModal('login')}
            className={`flex-1 py-3 text-sm font-bold text-center border-b-2 transition-colors ${
              authModalTab === 'login'
                ? 'border-[#2557a7] text-[#2557a7]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Sign in
          </button>
          <button
            onClick={() => openAuthModal('register')}
            className={`flex-1 py-3 text-sm font-bold text-center border-b-2 transition-colors ${
              authModalTab === 'register'
                ? 'border-[#2557a7] text-[#2557a7]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Create account
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6">
          {/* Quick 1-Click Demo Login Box */}
          <div className="mb-6 p-3.5 bg-blue-50/60 rounded-xl border border-blue-100">
            <p className="text-xs font-bold text-blue-900 mb-2 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#2557a7]" />
              Quick 1-Click Demo Access
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => quickDemoLogin('seeker')}
                className="text-xs font-semibold text-left p-2 rounded-lg bg-white border border-blue-200 text-[#2557a7] hover:bg-blue-50 transition-colors"
              >
                <span className="block font-bold">Aditi Ghosh</span>
                <span className="text-[10px] text-gray-500">Job Seeker Demo</span>
              </button>
              <button
                type="button"
                onClick={() => quickDemoLogin('employer')}
                className="text-xs font-semibold text-left p-2 rounded-lg bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-50 transition-colors"
              >
                <span className="block font-bold">Sarah Jenkins</span>
                <span className="text-[10px] text-gray-500">Stripe Recruiter</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {authModalTab === 'register' && (
              <>
                {/* Account Type Selection */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                    I want to
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'seeker' })}
                      className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 ${
                        formData.role === 'seeker'
                          ? 'border-[#2557a7] bg-blue-50 text-[#2557a7]'
                          : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <User className="w-3.5 h-3.5" />
                      Find Jobs
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'employer' })}
                      className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 ${
                        formData.role === 'employer'
                          ? 'border-[#2557a7] bg-blue-50 text-[#2557a7]'
                          : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Building2 className="w-3.5 h-3.5" />
                      Hire Candidates
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                  />
                </div>

                {formData.role === 'employer' && (
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="Acme Corp"
                      className="w-full px-3.5 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                    />
                  </div>
                )}
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2557a7] text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#2557a7] hover:bg-[#164081] text-white font-bold py-2.5 rounded-xl shadow-sm text-sm transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>{loading ? 'Processing...' : authModalTab === 'login' ? 'Sign In' : 'Create Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-4">
            By continuing, you acknowledge our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};
