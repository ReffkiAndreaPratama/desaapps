import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, Eye, EyeOff, AlertCircle, Building2, ArrowLeft } from 'lucide-react';
import { authApi } from '../services/api';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (localStorage.getItem('admin_token')) {
      navigate('/admin/panel', { replace: true });
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      return setError('Username dan password wajib diisi.');
    }
    setLoading(true);
    setError('');
    try {
      const res = await authApi.login(form);
      localStorage.setItem('admin_token', res.data.token);
      localStorage.setItem('admin_user', JSON.stringify(res.data.admin));
      navigate('/admin/panel', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login gagal. Periksa username dan password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #2563EB 0%, #1d4ed8 40%, #6d28d9 100%)',
      }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, white, transparent)',
          transform: 'translate(30%, -30%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, white, transparent)',
          transform: 'translate(-30%, 30%)',
        }}
      />

      {/* Login Card */}
      <div className="w-full max-w-sm relative z-10">
        <div className="bg-white rounded-3xl p-8 shadow-2xl animate-slide-up">
          {/* App icon */}
          <div className="flex flex-col items-center mb-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
              style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}
            >
              <Building2 size={30} className="text-white" strokeWidth={1.8} />
            </div>
            <h1 className="text-[22px] font-bold text-gray-900 tracking-tight">Masuk Admin</h1>
            <p className="text-gray-500 text-sm mt-0.5">Desa Sukamaju</p>
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-100 mb-6" />

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div>
              <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
                Username
              </label>
              <div className="relative">
                <User
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  strokeWidth={2}
                />
                <input
                  value={form.username}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, username: e.target.value }));
                    setError('');
                  }}
                  placeholder="Masukkan username"
                  className="input-field pl-10"
                  autoComplete="username"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  strokeWidth={2}
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, password: e.target.value }));
                    setError('');
                  }}
                  placeholder="Masukkan password"
                  className="input-field pl-10 pr-11"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 active:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff size={16} strokeWidth={2} />
                  ) : (
                    <Eye size={16} strokeWidth={2} />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 rounded-xl border border-red-200 animate-slide-up">
                <AlertCircle size={15} className="text-red-500 flex-shrink-0" strokeWidth={2} />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading} className="btn-primary mt-2">
              {loading ? 'Masuk...' : 'Masuk'}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-4">
            Default: admin / admin123
          </p>
        </div>

        {/* Back link */}
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center justify-center gap-2 text-white/80 text-sm font-medium mt-5
            active:text-white transition-colors"
        >
          <ArrowLeft size={15} strokeWidth={2} />
          Kembali ke Aplikasi Warga
        </button>
      </div>
    </div>
  );
}
