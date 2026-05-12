import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Camera,
  MapPin,
  Send,
  X,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Construction,
  Droplets,
  Zap,
  Trash2,
  Shield,
  Heart,
  MoreHorizontal,
} from 'lucide-react';
import { reportsApi } from '../services/api';

const CATEGORIES = [
  { value: 'jalan',     label: 'Jalan',     icon: Construction,  color: 'text-orange-600', bg: 'bg-orange-50' },
  { value: 'air',       label: 'Air',       icon: Droplets,      color: 'text-blue-600',   bg: 'bg-blue-50' },
  { value: 'listrik',   label: 'Listrik',   icon: Zap,           color: 'text-yellow-600', bg: 'bg-yellow-50' },
  { value: 'sampah',    label: 'Sampah',    icon: Trash2,        color: 'text-emerald-600',bg: 'bg-emerald-50' },
  { value: 'keamanan',  label: 'Keamanan',  icon: Shield,        color: 'text-red-600',    bg: 'bg-red-50' },
  { value: 'kesehatan', label: 'Kesehatan', icon: Heart,         color: 'text-pink-600',   bg: 'bg-pink-50' },
  { value: 'lainnya',   label: 'Lainnya',   icon: MoreHorizontal,color: 'text-gray-600',   bg: 'bg-gray-100' },
];

export default function ReportForm() {
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    reporter_name: '',
    reporter_phone: '',
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [location, setLocation] = useState(null);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState('');
  const [showReporterInfo, setShowReporterInfo] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran foto maksimal 5MB.');
      return;
    }
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError('GPS tidak tersedia di perangkat ini.');
      return;
    }
    setLoadingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLoadingLocation(false);
      },
      () => {
        setError('Gagal mendapatkan lokasi. Pastikan GPS aktif.');
        setLoadingLocation(false);
      },
      { timeout: 10000 }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError('Judul laporan wajib diisi.');
    if (!form.description.trim()) return setError('Deskripsi wajib diisi.');
    if (!form.category) return setError('Pilih kategori laporan.');

    setSubmitting(true);
    setError('');

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (v) formData.append(k, v);
      });
      if (image) formData.append('image', image);
      if (location) {
        formData.append('latitude', location.lat);
        formData.append('longitude', location.lng);
      }

      const res = await reportsApi.create(formData);
      const reportId = res.data?.data?._id || res.data?.data?.id || '';
      setSuccess({ id: reportId });
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal mengirim laporan. Coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  /* ── Success Screen ──────────────────────────────────────── */
  if (success) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-white animate-fade-in">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-scale-in">
          <CheckCircle2 size={48} className="text-green-500" strokeWidth={2} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">
          Laporan Terkirim!
        </h2>
        <p className="text-gray-500 text-center text-sm mb-5 leading-relaxed max-w-[260px]">
          Terima kasih. Laporan Anda telah diterima dan akan segera ditindaklanjuti oleh petugas desa.
        </p>
        {success.id && (
          <div className="bg-gray-100 rounded-xl px-4 py-2 mb-6">
            <span className="text-xs text-gray-500 font-medium">ID Laporan: </span>
            <span className="text-xs font-mono font-bold text-gray-700">
              #{success.id.slice(-8).toUpperCase()}
            </span>
          </div>
        )}
        <div className="w-full space-y-3 max-w-xs">
          <button onClick={() => navigate('/laporan')} className="btn-primary">
            Lihat Status Laporan
          </button>
          <button onClick={() => navigate('/')} className="btn-secondary">
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* ── Header ──────────────────────────────────────────── */}
      <div className="bg-white sticky top-0 z-10 border-b border-gray-100/80 shadow-sm">
        <div className="px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 active:bg-gray-200 transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-700" strokeWidth={2} />
          </button>
          <div className="flex-1">
            <h1 className="font-bold text-lg tracking-tight text-gray-900">Buat Laporan</h1>
          </div>
          <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
            Warga
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-4 py-5 space-y-5">
        {/* ── Category Selector ─────────────────────────────── */}
        <div>
          <label className="block text-[13px] font-semibold text-gray-700 mb-2">
            Kategori <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-4 gap-2">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const selected = form.category === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => {
                    setForm((p) => ({ ...p, category: cat.value }));
                    setError('');
                  }}
                  className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border-2 transition-all duration-150 active:scale-95 ${
                    selected
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-100 bg-white active:bg-gray-50'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      selected ? cat.bg : 'bg-gray-100'
                    }`}
                  >
                    <Icon
                      size={18}
                      className={selected ? cat.color : 'text-gray-400'}
                      strokeWidth={2}
                    />
                  </div>
                  <span
                    className={`text-[10px] font-semibold leading-tight text-center ${
                      selected ? 'text-blue-600' : 'text-gray-600'
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Title ─────────────────────────────────────────── */}
        <div>
          <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
            Judul Laporan <span className="text-red-500">*</span>
          </label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Contoh: Jalan berlubang di RT 03"
            className="input-field"
            maxLength={100}
          />
        </div>

        {/* ── Description ───────────────────────────────────── */}
        <div>
          <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
            Deskripsi <span className="text-red-500">*</span>
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Jelaskan masalah secara detail: lokasi, kondisi, dampak..."
            className="input-field resize-none"
            rows={4}
            maxLength={1000}
          />
          <p className="text-[11px] text-gray-400 mt-1 text-right">
            {form.description.length}/1000
          </p>
        </div>

        {/* ── Photo Upload ──────────────────────────────────── */}
        <div>
          <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
            Foto (Opsional)
          </label>
          {imagePreview ? (
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-48 object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setImage(null);
                  setImagePreview(null);
                }}
                className="absolute top-2.5 right-2.5 w-8 h-8 bg-black/50 backdrop-blur-sm
                  rounded-full flex items-center justify-center active:bg-black/70"
              >
                <X size={15} className="text-white" strokeWidth={2.5} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full h-40 border-2 border-dashed border-gray-200 rounded-2xl
                flex flex-col items-center justify-center gap-2
                active:bg-gray-50 transition-colors bg-white"
            >
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                <Camera size={22} className="text-gray-400" strokeWidth={1.8} />
              </div>
              <span className="text-sm font-medium text-gray-500">Ambil Foto</span>
              <span className="text-xs text-gray-400">atau pilih dari galeri</span>
            </button>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        {/* ── GPS Location ──────────────────────────────────── */}
        <div>
          <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
            Lokasi GPS (Opsional)
          </label>
          {location ? (
            <div className="flex items-center gap-2.5 px-4 py-3 bg-green-50 rounded-xl border border-green-200">
              <MapPin size={16} className="text-green-600 flex-shrink-0" strokeWidth={2} />
              <span className="text-sm text-green-700 flex-1 font-medium">
                {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
              </span>
              <button
                type="button"
                onClick={() => setLocation(null)}
                className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center active:bg-green-300"
              >
                <X size={12} className="text-green-700" strokeWidth={2.5} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleGetLocation}
              disabled={loadingLocation}
              className="btn-secondary text-sm disabled:opacity-60"
            >
              <MapPin size={16} strokeWidth={2} />
              {loadingLocation ? 'Mendapatkan lokasi...' : 'Gunakan Lokasi Saya'}
            </button>
          )}
        </div>

        {/* ── Reporter Info (collapsible) ────────────────────── */}
        <div className="card overflow-hidden">
          <button
            type="button"
            onClick={() => setShowReporterInfo((p) => !p)}
            className="w-full flex items-center justify-between px-4 py-3.5 active:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                <User size={15} className="text-blue-600" strokeWidth={2} />
              </div>
              <span className="text-sm font-semibold text-gray-700">Info Pelapor</span>
              <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                Opsional
              </span>
            </div>
            <ChevronDown
              size={18}
              className={`text-gray-400 transition-transform duration-200 ${
                showReporterInfo ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showReporterInfo && (
            <div className="px-4 pb-4 space-y-3 border-t border-gray-50 pt-3 animate-slide-up">
              <div className="relative">
                <User
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  strokeWidth={2}
                />
                <input
                  name="reporter_name"
                  value={form.reporter_name}
                  onChange={handleChange}
                  placeholder="Nama Anda (atau kosongkan untuk anonim)"
                  className="input-field pl-10"
                />
              </div>
              <div className="relative">
                <Phone
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  strokeWidth={2}
                />
                <input
                  name="reporter_phone"
                  value={form.reporter_phone}
                  onChange={handleChange}
                  placeholder="No. HP (untuk notifikasi)"
                  className="input-field pl-10"
                  type="tel"
                />
              </div>
            </div>
          )}
        </div>

        {/* ── Submit ────────────────────────────────────────── */}
        <button type="submit" disabled={submitting} className="btn-primary">
          <Send size={17} strokeWidth={2} />
          {submitting ? 'Mengirim...' : 'Kirim Laporan'}
        </button>
      </form>

      {/* ── Error Toast ───────────────────────────────────────── */}
      {error && (
        <div
          className="fixed bottom-28 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[440px]
            bg-red-600 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg
            flex items-center gap-2.5 animate-slide-up z-50"
        >
          <AlertCircle size={16} className="flex-shrink-0" strokeWidth={2} />
          <span className="flex-1">{error}</span>
          <button
            onClick={() => setError('')}
            className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0"
          >
            <X size={11} strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  );
}
