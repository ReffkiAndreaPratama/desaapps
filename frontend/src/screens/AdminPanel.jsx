import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LogOut,
  BarChart3,
  ClipboardList,
  Newspaper,
  RefreshCw,
  Trash2,
  Save,
  Plus,
  X,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Pin,
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { reportsApi, infoApi } from '../services/api';

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'reports',   label: 'Laporan',   icon: ClipboardList },
  { id: 'info',      label: 'Info',      icon: Newspaper },
];

function formatDate(d) {
  return new Date(d).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/* ── Skeleton ─────────────────────────────────────────────── */
function SkeletonStatCard() {
  return (
    <div className="card p-4 space-y-2">
      <div className="skeleton h-8 w-8 rounded-xl" />
      <div className="skeleton h-8 rounded w-1/2" />
      <div className="skeleton h-3 rounded w-3/4" />
    </div>
  );
}

/* ── Dashboard Tab ────────────────────────────────────────── */
function DashboardTab() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportsApi
      .getStats()
      .then((res) => setStats(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonStatCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const statCards = [
    {
      label: 'Total Laporan',
      value: stats.total,
      icon: ClipboardList,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      valueBg: 'bg-blue-50',
      valueColor: 'text-blue-700',
    },
    {
      label: 'Menunggu',
      value: stats.by_status.pending,
      icon: AlertCircle,
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      valueBg: 'bg-amber-50',
      valueColor: 'text-amber-700',
    },
    {
      label: 'Diproses',
      value: stats.by_status.in_progress,
      icon: RefreshCw,
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
      valueBg: 'bg-violet-50',
      valueColor: 'text-violet-700',
    },
    {
      label: 'Selesai',
      value: stats.by_status.completed,
      icon: CheckCircle2,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      valueBg: 'bg-green-50',
      valueColor: 'text-green-700',
    },
  ];

  return (
    <div className="space-y-5">
      {/* Stat grid */}
      <div className="grid grid-cols-2 gap-3">
        {statCards.map(({ label, value, icon: Icon, iconBg, iconColor, valueBg, valueColor }) => (
          <div key={label} className={`card p-4 ${valueBg}`}>
            <div className={`w-9 h-9 ${iconBg} rounded-xl flex items-center justify-center mb-2`}>
              <Icon size={17} className={iconColor} strokeWidth={2} />
            </div>
            <p className={`text-3xl font-bold ${valueColor} leading-none`}>{value}</p>
            <p className={`text-xs font-semibold mt-1 ${valueColor} opacity-80`}>{label}</p>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      {stats.total > 0 && (
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={15} className="text-blue-600" strokeWidth={2} />
            <p className="text-sm font-bold text-gray-800">Progres Penanganan</p>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden flex gap-0.5">
            {stats.by_status.pending > 0 && (
              <div
                className="bg-amber-400 h-full rounded-full transition-all"
                style={{ width: `${(stats.by_status.pending / stats.total) * 100}%` }}
              />
            )}
            {stats.by_status.in_progress > 0 && (
              <div
                className="bg-blue-400 h-full rounded-full transition-all"
                style={{ width: `${(stats.by_status.in_progress / stats.total) * 100}%` }}
              />
            )}
            {stats.by_status.completed > 0 && (
              <div
                className="bg-green-400 h-full rounded-full transition-all"
                style={{ width: `${(stats.by_status.completed / stats.total) * 100}%` }}
              />
            )}
          </div>
          <div className="flex gap-4 mt-2.5">
            {[
              { color: 'bg-amber-400', label: 'Menunggu', value: stats.by_status.pending },
              { color: 'bg-blue-400',  label: 'Diproses', value: stats.by_status.in_progress },
              { color: 'bg-green-400', label: 'Selesai',  value: stats.by_status.completed },
            ].map(({ color, label, value }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
                <span className="text-xs text-gray-500">
                  {label} ({value})
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category breakdown */}
      {stats.by_category && stats.by_category.length > 0 && (
        <div className="card p-4">
          <p className="text-sm font-bold text-gray-800 mb-3">Laporan per Kategori</p>
          <div className="space-y-2.5">
            {stats.by_category.map(({ category, count }) => (
              <div key={category} className="flex items-center gap-3">
                <span className="text-xs text-gray-600 w-20 capitalize font-medium">
                  {category}
                </span>
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(count / stats.total) * 100}%`,
                      background: 'linear-gradient(90deg, #2563EB, #7C3AED)',
                    }}
                  />
                </div>
                <span className="text-xs font-bold text-gray-700 w-5 text-right">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Reports Tab ──────────────────────────────────────────── */
function ReportsTab() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [updating, setUpdating] = useState(false);
  const [statusFilter, setStatusFilter] = useState('');

  const fetchReports = async () => {
    setLoading(true);
    try {
      const params = { limit: 100 };
      if (statusFilter) params.status = statusFilter;
      const res = await reportsApi.getAll(params);
      setReports(res.data.data || []);
    } catch {}
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [statusFilter]);

  const handleUpdate = async (id, status) => {
    setUpdating(true);
    try {
      await reportsApi.updateStatus(id, { status, admin_reply: replyText });
      setSelected(null);
      setReplyText('');
      fetchReports();
    } catch {}
    finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Hapus laporan ini? Tindakan tidak dapat dibatalkan.')) return;
    try {
      await reportsApi.delete(id);
      fetchReports();
    } catch {}
  };

  const STATUS_BORDER = {
    pending:     'border-l-amber-400',
    in_progress: 'border-l-blue-400',
    completed:   'border-l-green-400',
  };

  return (
    <div>
      {/* Filter chips */}
      <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide pb-0.5">
        {[
          { value: '',            label: 'Semua',    active: 'bg-gray-800 text-white' },
          { value: 'pending',     label: 'Menunggu', active: 'bg-amber-500 text-white' },
          { value: 'in_progress', label: 'Diproses', active: 'bg-blue-500 text-white' },
          { value: 'completed',   label: 'Selesai',  active: 'bg-green-500 text-white' },
        ].map((f) => (
          <button
            key={f.value}
            onClick={() => setStatusFilter(f.value)}
            className={`flex-shrink-0 text-xs px-3.5 py-1.5 rounded-full font-semibold transition-all ${
              statusFilter === f.value
                ? f.active
                : 'bg-gray-100 text-gray-600 active:bg-gray-200'
            }`}
          >
            {f.label}
          </button>
        ))}
        <button
          onClick={fetchReports}
          className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full active:bg-gray-200"
        >
          <RefreshCw size={13} className="text-gray-500" strokeWidth={2} />
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card p-4 space-y-2">
              <div className="skeleton h-4 rounded w-3/4" />
              <div className="skeleton h-3 rounded w-full" />
              <div className="skeleton h-3 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : reports.length === 0 ? (
        <div className="py-12 text-center text-gray-400 text-sm">
          Tidak ada laporan
        </div>
      ) : (
        <div className="space-y-3">
          {reports.map((report) => {
            const rid = report._id || report.id;
            const isSelected = selected?._id === rid || selected?.id === rid;
            const borderClass = STATUS_BORDER[report.status] || 'border-l-gray-300';

            return (
              <div key={rid} className={`card border-l-4 ${borderClass} overflow-hidden`}>
                <button
                  onClick={() => {
                    if (isSelected) {
                      setSelected(null);
                    } else {
                      setSelected(report);
                      setReplyText(report.admin_reply || '');
                    }
                  }}
                  className="w-full text-left p-4 active:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <p className="font-semibold text-sm text-gray-900 line-clamp-1 flex-1">
                      {report.title}
                    </p>
                    <StatusBadge status={report.status} size="sm" />
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-2 mb-2 leading-relaxed">
                    {report.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="capitalize">
                      {report.category} &bull; {report.reporter_name || 'Anonim'}
                    </span>
                    <span>{formatDate(report.createdAt || report.created_at)}</span>
                  </div>
                </button>

                {/* Expanded admin actions */}
                {isSelected && (
                  <div className="border-t border-gray-100 p-4 bg-gray-50/80 space-y-4 animate-slide-up">
                    {/* Status buttons */}
                    <div>
                      <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wide mb-2">
                        Ubah Status
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        {[
                          { value: 'pending',     label: 'Menunggu', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
                          { value: 'in_progress', label: 'Diproses', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
                          { value: 'completed',   label: 'Selesai',  cls: 'bg-green-50 text-green-700 border-green-200' },
                        ].map((s) => (
                          <button
                            key={s.value}
                            onClick={() => handleUpdate(rid, s.value)}
                            disabled={updating || report.status === s.value}
                            className={`text-xs px-3.5 py-1.5 rounded-full border font-semibold transition-all
                              ${report.status === s.value ? 'opacity-40 cursor-default' : 'active:scale-95'}
                              ${s.cls}`}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Reply textarea */}
                    <div>
                      <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wide mb-2">
                        Balasan Admin
                      </p>
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Tulis balasan untuk pelapor..."
                        className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-2.5 bg-white
                          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                          resize-none placeholder-gray-400"
                        rows={3}
                      />
                      <button
                        onClick={() => handleUpdate(rid, report.status)}
                        disabled={updating}
                        className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-white
                          px-4 py-2 rounded-xl active:scale-95 transition-transform disabled:opacity-60"
                        style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}
                      >
                        <Save size={13} strokeWidth={2} />
                        {updating ? 'Menyimpan...' : 'Simpan Balasan'}
                      </button>
                    </div>

                    {/* Delete */}
                    <button
                      onClick={() => handleDelete(rid)}
                      className="flex items-center gap-1.5 text-xs text-red-500 font-semibold active:text-red-700"
                    >
                      <Trash2 size={13} strokeWidth={2} />
                      Hapus Laporan
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ── Info Tab ─────────────────────────────────────────────── */
function InfoTab() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '',
    content: '',
    type: 'announcement',
    is_pinned: false,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchInfo = async () => {
    setLoading(true);
    try {
      const res = await infoApi.getAll();
      setItems(res.data.data || []);
    } catch {}
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInfo();
  }, []);

  const handleSave = async () => {
    if (!form.title || !form.content) return setError('Judul dan konten wajib diisi.');
    setSaving(true);
    setError('');
    try {
      await infoApi.create(form);
      setShowForm(false);
      setForm({ title: '', content: '', type: 'announcement', is_pinned: false });
      fetchInfo();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menyimpan.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Hapus info ini?')) return;
    try {
      await infoApi.delete(id);
      fetchInfo();
    } catch {}
  };

  return (
    <div>
      {/* Add button */}
      <button
        onClick={() => setShowForm((p) => !p)}
        className="w-full flex items-center justify-center gap-2 text-white text-sm font-semibold
          py-3 rounded-xl mb-4 active:scale-[0.98] transition-transform"
        style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}
      >
        {showForm ? <X size={16} strokeWidth={2.5} /> : <Plus size={16} strokeWidth={2.5} />}
        {showForm ? 'Batal' : 'Tambah Info Baru'}
      </button>

      {/* Add form */}
      {showForm && (
        <div className="card p-4 mb-4 space-y-3 animate-slide-up">
          {/* Type toggle */}
          <div className="flex gap-2">
            {[
              { value: 'announcement', label: 'Pengumuman' },
              { value: 'news',         label: 'Berita' },
            ].map((t) => (
              <button
                key={t.value}
                onClick={() => setForm((p) => ({ ...p, type: t.value }))}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${
                  form.type === t.value
                    ? 'border-blue-500 bg-blue-50 text-blue-600'
                    : 'border-gray-100 bg-white text-gray-600 active:bg-gray-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <input
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            placeholder="Judul info"
            className="input-field"
          />

          <textarea
            value={form.content}
            onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
            placeholder="Isi pengumuman/berita..."
            className="input-field resize-none"
            rows={4}
          />

          <label className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_pinned}
              onChange={(e) => setForm((p) => ({ ...p, is_pinned: e.target.checked }))}
              className="w-4 h-4 rounded accent-blue-600"
            />
            <Pin size={14} className="text-gray-400" strokeWidth={2} />
            Tandai sebagai penting (pin)
          </label>

          {error && (
            <div className="flex items-center gap-2 p-2.5 bg-red-50 rounded-xl text-xs text-red-600 border border-red-100">
              <AlertCircle size={13} strokeWidth={2} />
              {error}
            </div>
          )}

          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary"
          >
            <Save size={16} strokeWidth={2} />
            {saving ? 'Menyimpan...' : 'Simpan Info'}
          </button>
        </div>
      )}

      {/* Info list */}
      {loading ? (
        <div className="py-8 text-center text-gray-400 text-sm">Memuat...</div>
      ) : items.length === 0 ? (
        <div className="py-8 text-center text-gray-400 text-sm">Belum ada info</div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const iid = item._id || item.id;
            return (
              <div key={iid} className="card p-4">
                <div className="flex items-start justify-between gap-2">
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
                    <p className="font-semibold text-sm text-gray-900 leading-tight">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                      {item.content}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-1.5">
                      {formatDate(item.createdAt || item.created_at)}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(iid)}
                    className="w-8 h-8 flex items-center justify-center text-red-400 active:text-red-600
                      bg-red-50 rounded-xl flex-shrink-0 active:bg-red-100 transition-colors"
                  >
                    <Trash2 size={15} strokeWidth={2} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ── Main Admin Panel ─────────────────────────────────────── */
export default function AdminPanel() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const admin = JSON.parse(localStorage.getItem('admin_user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    navigate('/admin', { replace: true });
  };

  // Get initials for avatar
  const initials = (admin.name || admin.username || 'A')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-surface">
      {/* ── Header ──────────────────────────────────────────── */}
      <div
        className="px-4 pt-10 pb-5"
        style={{
          background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-xs font-medium tracking-wide uppercase">
              Panel Admin
            </p>
            <h1 className="text-white font-bold text-lg tracking-tight mt-0.5">
              Desa Sukamaju
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="flex flex-col items-end">
              <p className="text-white text-sm font-semibold">{admin.name || 'Admin'}</p>
              <p className="text-gray-400 text-xs">{admin.username}</p>
            </div>
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}
            >
              {initials}
            </div>
            <button
              onClick={handleLogout}
              className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center
                active:bg-white/20 transition-colors"
            >
              <LogOut size={17} className="text-white" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Tab Bar ─────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
        <div className="flex">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-semibold
                transition-colors border-b-2 ${
                  activeTab === id
                    ? 'text-blue-600 border-blue-500'
                    : 'text-gray-400 border-transparent active:text-gray-600'
                }`}
            >
              <Icon size={18} strokeWidth={activeTab === id ? 2.5 : 1.8} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Content ─────────────────────────────────────────── */}
      <div className="px-4 py-5 pb-10">
        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'reports'   && <ReportsTab />}
        {activeTab === 'info'      && <InfoTab />}
      </div>
    </div>
  );
}
