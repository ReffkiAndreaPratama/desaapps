import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Megaphone,
  Newspaper,
  Pin,
  RefreshCw,
  AlertCircle,
  ChevronDown,
} from 'lucide-react';
import { infoApi } from '../services/api';

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function SkeletonCard() {
  return (
    <div className="card p-4">
      <div className="flex gap-3">
        <div className="skeleton w-10 h-10 rounded-xl flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-3 rounded w-1/4" />
          <div className="skeleton h-4 rounded w-3/4" />
          <div className="skeleton h-3 rounded w-1/3" />
        </div>
      </div>
    </div>
  );
}

const TABS = [
  { value: 'all',          label: 'Semua' },
  { value: 'announcement', label: 'Pengumuman' },
  { value: 'news',         label: 'Berita' },
];

export default function InfoScreen() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [expanded, setExpanded] = useState(null);

  const fetchInfo = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await infoApi.getAll();
      setItems(res.data.data || []);
    } catch {
      setError('Gagal memuat informasi desa.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInfo();
  }, []);

  const filtered = items.filter((item) => {
    if (activeTab === 'all') return true;
    return item.type === activeTab;
  });

  return (
    <div className="page-container">
      {/* ── Gradient Header ─────────────────────────────────── */}
      <div
        className="px-5 pt-14 pb-6"
        style={{
          background: 'linear-gradient(135deg, #2563EB 0%, #1d4ed8 50%, #6d28d9 100%)',
        }}
      >
        <h1 className="text-white font-bold text-xl tracking-tight">Info Desa</h1>
        <p className="text-blue-200 text-sm mt-1">Pengumuman &amp; berita terkini</p>

        {/* Tab pills on colored header */}
        <div className="flex gap-2 mt-4">
          {TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all active:scale-95 ${
                activeTab === tab.value
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'bg-white/20 text-white active:bg-white/30'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Content ─────────────────────────────────────────── */}
      <div className="px-4 py-4">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center py-16 text-center">
            <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-4">
              <AlertCircle size={28} className="text-red-400" />
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Gagal Memuat</p>
            <p className="text-gray-400 text-xs mb-5">{error}</p>
            <button onClick={fetchInfo} className="btn-secondary max-w-[160px]">
              <RefreshCw size={15} />
              Coba Lagi
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center mb-4">
              <Newspaper size={36} className="text-gray-300" strokeWidth={1.5} />
            </div>
            <p className="text-gray-600 text-base font-semibold mb-1">Belum ada informasi</p>
            <p className="text-gray-400 text-sm">Informasi desa akan muncul di sini</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => {
              const isExpanded = expanded === item.id;
              const isAnnouncement = item.type === 'announcement';

              return (
                <div key={item.id} className="card overflow-hidden">
                  <button
                    onClick={() => setExpanded(isExpanded ? null : item.id)}
                    className="w-full text-left p-4 active:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      {/* Icon */}
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          isAnnouncement ? 'bg-blue-50' : 'bg-green-50'
                        }`}
                      >
                        {isAnnouncement ? (
                          <Megaphone
                            size={18}
                            className="text-blue-600"
                            strokeWidth={2}
                          />
                        ) : (
                          <Newspaper
                            size={18}
                            className="text-green-600"
                            strokeWidth={2}
                          />
                        )}
                      </div>

                      {/* Text */}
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
                              isAnnouncement
                                ? 'bg-blue-50 text-blue-600'
                                : 'bg-green-50 text-green-600'
                            }`}
                          >
                            {isAnnouncement ? 'Pengumuman' : 'Berita'}
                          </span>
                        </div>
                        <p className="font-semibold text-[15px] text-gray-900 leading-tight">
                          {item.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {formatDate(item.created_at)}
                        </p>
                      </div>

                      {/* Chevron */}
                      <ChevronDown
                        size={18}
                        className={`text-gray-400 flex-shrink-0 mt-1 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {/* Expanded content */}
                  {isExpanded && (
                    <div className="border-t border-gray-100 px-4 pb-4 pt-3 animate-slide-up">
                      <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
                        {item.content}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
