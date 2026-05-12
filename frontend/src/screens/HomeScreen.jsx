import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Home,
  Megaphone,
  ChevronRight,
  ClipboardList,
  Newspaper,
  Phone,
  ArrowRight,
  Pin,
} from 'lucide-react';
import { reportsApi, infoApi } from '../services/api';

function SkeletonInfoCard() {
  return (
    <div className="card p-4">
      <div className="flex gap-3">
        <div className="skeleton w-10 h-10 rounded-xl flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-3.5 rounded w-1/3" />
          <div className="skeleton h-4 rounded w-3/4" />
          <div className="skeleton h-3 rounded w-full" />
          <div className="skeleton h-3 rounded w-2/3" />
        </div>
      </div>
    </div>
  );
}

export default function HomeScreen() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, pending: 0, in_progress: 0, completed: 0 });
  const [latestInfo, setLatestInfo] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allReportsRes, infoRes] = await Promise.all([
          reportsApi.getAll({ limit: 999 }),
          infoApi.getAll(),
        ]);
        const allReports = allReportsRes.data.data || [];
        const pending = allReports.filter((r) => r.status === 'pending').length;
        const in_progress = allReports.filter((r) => r.status === 'in_progress').length;
        const completed = allReports.filter((r) => r.status === 'completed').length;
        setStats({ total: allReports.length, pending, in_progress, completed });
        setLatestInfo((infoRes.data.data || []).slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statItems = [
    { label: 'Total',    value: stats.total,       color: 'text-blue-600',  bg: 'bg-blue-50' },
    { label: 'Menunggu', value: stats.pending,      color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Proses',   value: stats.in_progress,  color: 'text-violet-600',bg: 'bg-violet-50' },
    { label: 'Selesai',  value: stats.completed,    color: 'text-green-600', bg: 'bg-green-50' },
  ];

  const quickMenuItems = [
    {
      icon: ClipboardList,
      label: 'Laporan',
      path: '/laporan',
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-50',
    },
    {
      icon: Newspaper,
      label: 'Info Desa',
      path: '/info',
      iconColor: 'text-green-600',
      iconBg: 'bg-green-50',
    },
    {
      icon: Phone,
      label: 'Kontak',
      path: '/kontak',
      iconColor: 'text-violet-600',
      iconBg: 'bg-violet-50',
    },
  ];

  return (
    <div className="page-container">
      {/* ── Hero Header ─────────────────────────────────────── */}
      <div
        className="relative px-5 pt-14 pb-20"
        style={{
          background: 'linear-gradient(135deg, #2563EB 0%, #1d4ed8 50%, #6d28d9 100%)',
        }}
      >
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, white, transparent)', transform: 'translate(30%, -30%)' }} />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, white, transparent)', transform: 'translate(-30%, 30%)' }} />

        <div className="relative flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <Home size={22} className="text-white" strokeWidth={2} />
            </div>
            <div>
              <p className="text-blue-200 text-xs font-medium">Selamat datang di</p>
              <h1 className="text-white text-xl font-bold leading-tight tracking-tight">
                Desa Sukamaju
              </h1>
            </div>
          </div>
          <button className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center backdrop-blur-sm active:bg-white/25 transition-colors">
            <Bell size={20} className="text-white" strokeWidth={1.8} />
          </button>
        </div>

        <p className="relative text-blue-100 text-sm mt-4 leading-relaxed">
          Layanan Pengaduan &amp; Informasi Warga
        </p>
      </div>

      {/* ── Stats Strip (overlapping header) ────────────────── */}
      <div className="mx-4 -mt-10 relative z-10">
        <div className="card shadow-lg p-4">
          <div className="grid grid-cols-4 divide-x divide-gray-100">
            {statItems.map(({ label, value, color, bg }) => (
              <div key={label} className="flex flex-col items-center px-1">
                <span className={`text-2xl font-bold ${color} leading-none`}>
                  {loading ? (
                    <span className="skeleton inline-block w-6 h-6 rounded" />
                  ) : (
                    value
                  )}
                </span>
                <span className="text-[10px] text-gray-500 mt-1 font-medium text-center leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main CTA ─────────────────────────────────────────── */}
      <div className="mx-4 mt-4">
        <button
          onClick={() => navigate('/lapor')}
          className="w-full rounded-2xl p-5 flex items-center gap-4 active:scale-[0.98] transition-transform duration-150"
          style={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #7C3AED 100%)',
            boxShadow: '0 8px 24px rgba(37,99,235,0.35)',
          }}
        >
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
            <Megaphone size={22} className="text-white" strokeWidth={2} />
          </div>
          <div className="flex-1 text-left">
            <p className="text-white font-bold text-lg leading-tight tracking-tight">
              Lapor Keluhan
            </p>
            <p className="text-blue-100 text-[13px] mt-0.5">
              Sampaikan masalah lingkungan Anda
            </p>
          </div>
          <ArrowRight size={20} className="text-white/80 flex-shrink-0" />
        </button>
      </div>

      {/* ── Quick Menu ───────────────────────────────────────── */}
      <div className="mx-4 mt-4 grid grid-cols-3 gap-3">
        {quickMenuItems.map(({ icon: Icon, label, path, iconColor, iconBg }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            className="card p-4 flex flex-col items-center gap-2.5
              active:scale-95 transition-transform duration-150"
          >
            <div className={`w-11 h-11 ${iconBg} rounded-xl flex items-center justify-center`}>
              <Icon size={20} className={iconColor} strokeWidth={2} />
            </div>
            <span className="text-xs font-semibold text-gray-700 text-center leading-tight">
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* ── Latest Info ──────────────────────────────────────── */}
      <div className="mx-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="section-title">Info Terbaru</h2>
          <button
            onClick={() => navigate('/info')}
            className="flex items-center gap-1 text-blue-600 text-sm font-semibold active:opacity-70"
          >
            Lihat semua
            <ChevronRight size={14} />
          </button>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <SkeletonInfoCard key={i} />
            ))}
          </div>
        ) : latestInfo.length === 0 ? (
          <div className="card p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-3">
              <Newspaper size={28} className="text-gray-300" />
            </div>
            <p className="text-gray-500 text-sm font-medium">Belum ada info desa</p>
            <p className="text-gray-400 text-xs mt-1">Informasi akan muncul di sini</p>
          </div>
        ) : (
          <div className="space-y-3">
            {latestInfo.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate('/info')}
                className={`w-full text-left card border-l-4 p-4
                  active:bg-gray-50 transition-colors duration-150
                  ${item.type === 'announcement' ? 'border-l-blue-400' : 'border-l-green-400'}`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      item.type === 'announcement' ? 'bg-blue-50' : 'bg-green-50'
                    }`}
                  >
                    {item.type === 'announcement' ? (
                      <Megaphone size={18} className="text-blue-600" strokeWidth={2} />
                    ) : (
                      <Newspaper size={18} className="text-green-600" strokeWidth={2} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      {item.is_pinned && (
                        <span className="badge bg-red-50 text-red-600 border border-red-100 text-[10px] px-2 py-0.5">
                          <Pin size={9} />
                          Penting
                        </span>
                      )}
                      <span
                        className={`badge text-[10px] px-2 py-0.5 ${
                          item.type === 'announcement'
                            ? 'bg-blue-50 text-blue-600'
                            : 'bg-green-50 text-green-600'
                        }`}
                      >
                        {item.type === 'announcement' ? 'Pengumuman' : 'Berita'}
                      </span>
                    </div>
                    <p className="font-semibold text-sm text-gray-900 line-clamp-1 leading-tight">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500 line-clamp-2 mt-0.5 leading-relaxed">
                      {item.content}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-1.5 text-right">
                      {new Date(item.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mx-4 mt-6 pb-4 text-center">
        <p className="text-xs text-gray-400">Desa Sukamaju, Kec. Cikaret, Kab. Bogor</p>
        <p className="text-[10px] text-gray-300 mt-0.5">v1.0.0</p>
      </div>
    </div>
  );
}
