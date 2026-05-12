import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  X,
  ClipboardX,
  Plus,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import ReportCard from '../components/ReportCard';
import { reportsApi } from '../services/api';

const STATUS_FILTERS = [
  { value: '',            label: 'Semua',    activeClass: 'bg-gray-800 text-white' },
  { value: 'pending',     label: 'Menunggu', activeClass: 'bg-amber-500 text-white' },
  { value: 'in_progress', label: 'Diproses', activeClass: 'bg-blue-500 text-white' },
  { value: 'completed',   label: 'Selesai',  activeClass: 'bg-green-500 text-white' },
];

const CATEGORY_FILTERS = [
  { value: '',          label: 'Semua Kategori' },
  { value: 'jalan',     label: 'Jalan' },
  { value: 'air',       label: 'Air' },
  { value: 'listrik',   label: 'Listrik' },
  { value: 'sampah',    label: 'Sampah' },
  { value: 'keamanan',  label: 'Keamanan' },
  { value: 'kesehatan', label: 'Kesehatan' },
  { value: 'lainnya',   label: 'Lainnya' },
];

function SkeletonCard() {
  return (
    <div className="card p-4">
      <div className="flex gap-3">
        <div className="skeleton w-10 h-10 rounded-xl flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 rounded w-3/4" />
          <div className="skeleton h-3 rounded w-full" />
          <div className="skeleton h-3 rounded w-1/2" />
          <div className="flex gap-2 mt-1">
            <div className="skeleton h-5 rounded-full w-16" />
            <div className="skeleton h-5 rounded-full w-20" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ReportList() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const fetchReports = async () => {
    setLoading(true);
    setError('');
    try {
      const params = { limit: 100 };
      if (statusFilter) params.status = statusFilter;
      if (categoryFilter) params.category = categoryFilter;
      const res = await reportsApi.getAll(params);
      setReports(res.data.data || []);
    } catch {
      setError('Gagal memuat laporan. Periksa koneksi internet Anda.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [statusFilter, categoryFilter]);

  const filtered = reports.filter(
    (r) =>
      !search ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase())
  );

  const hasActiveFilter = statusFilter || categoryFilter;

  return (
    <div className="page-container">
      {/* ── Sticky Header ───────────────────────────────────── */}
      <div className="bg-white sticky top-0 z-10 border-b border-gray-100/80 shadow-sm">
        {/* Title row */}
        <div className="px-4 pt-4 pb-3 flex items-center justify-between">
          <h1 className="font-bold text-lg tracking-tight text-gray-900">Laporan Warga</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters((p) => !p)}
              className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${
                showFilters || hasActiveFilter
                  ? 'bg-blue-50 text-blue-600'
                  : 'bg-gray-100 text-gray-500'
              }`}
            >
              <Filter size={18} strokeWidth={2} />
            </button>
            <button
              onClick={() => navigate('/lapor')}
              className="flex items-center gap-1.5 text-white text-sm font-semibold px-4 h-10 rounded-xl
                active:scale-95 transition-transform"
              style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}
            >
              <Plus size={16} strokeWidth={2.5} />
              Lapor
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div className="px-4 pb-3">
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              strokeWidth={2}
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari laporan..."
              className="w-full pl-10 pr-10 h-11 bg-gray-50 border border-gray-200 rounded-xl text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                placeholder-gray-400 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 bg-gray-300 rounded-full
                  flex items-center justify-center active:bg-gray-400"
              >
                <X size={11} className="text-white" strokeWidth={2.5} />
              </button>
            )}
          </div>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="px-4 pb-3 border-t border-gray-50 pt-2 space-y-2.5 animate-slide-up">
            {/* Status chips */}
            <div>
              <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wide mb-1.5">
                Status
              </p>
              <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
                {STATUS_FILTERS.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setStatusFilter(f.value)}
                    className={`flex-shrink-0 text-xs px-3.5 py-1.5 rounded-full font-semibold transition-all ${
                      statusFilter === f.value
                        ? f.activeClass
                        : 'bg-gray-100 text-gray-600 active:bg-gray-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category chips */}
            <div>
              <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wide mb-1.5">
                Kategori
              </p>
              <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
                {CATEGORY_FILTERS.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setCategoryFilter(f.value)}
                    className={`flex-shrink-0 text-xs px-3.5 py-1.5 rounded-full font-semibold transition-all ${
                      categoryFilter === f.value
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 active:bg-gray-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Content ─────────────────────────────────────────── */}
      <div className="px-4 py-4">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center py-16 text-center">
            <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-4">
              <AlertCircle size={28} className="text-red-400" />
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Gagal Memuat</p>
            <p className="text-gray-400 text-xs mb-5 max-w-[200px]">{error}</p>
            <button onClick={fetchReports} className="btn-secondary max-w-[160px]">
              <RefreshCw size={15} />
              Coba Lagi
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center mb-4">
              <ClipboardX size={36} className="text-gray-300" strokeWidth={1.5} />
            </div>
            <p className="text-gray-600 text-base font-semibold mb-1">
              {search ? 'Laporan tidak ditemukan' : 'Belum ada laporan'}
            </p>
            <p className="text-gray-400 text-sm mb-6 max-w-[220px]">
              {search
                ? 'Coba kata kunci yang berbeda'
                : 'Jadilah yang pertama melaporkan masalah di desa'}
            </p>
            {!search && (
              <button onClick={() => navigate('/lapor')} className="btn-primary max-w-[200px]">
                <Plus size={16} />
                Buat Laporan
              </button>
            )}
          </div>
        ) : (
          <>
            <p className="text-xs text-gray-400 font-medium mb-3">
              {filtered.length} laporan ditemukan
            </p>
            <div className="space-y-3">
              {filtered.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
