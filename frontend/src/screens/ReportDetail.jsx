import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  User,
  Phone,
  Shield,
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { reportsApi } from '../services/api';
import { CATEGORY_CONFIG } from '../components/ReportCard';
import { mediaUrl } from '../services/config';

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const TIMELINE_STEPS = [
  {
    status: 'pending',
    label: 'Laporan Diterima',
    desc: 'Laporan Anda telah masuk ke sistem',
    icon: Clock,
  },
  {
    status: 'in_progress',
    label: 'Sedang Diproses',
    desc: 'Petugas sedang menangani laporan',
    icon: Loader2,
  },
  {
    status: 'completed',
    label: 'Selesai',
    desc: 'Laporan telah ditindaklanjuti',
    icon: CheckCircle2,
  },
];

const STATUS_ORDER = ['pending', 'in_progress', 'completed'];

export default function ReportDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    reportsApi
      .getById(id)
      .then((res) => setReport(res.data.data))
      .catch(() => setError('Laporan tidak ditemukan.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="flex flex-col items-center gap-3">
          <div
            className="w-10 h-10 rounded-full border-[3px] border-blue-500 border-t-transparent animate-spin"
          />
          <p className="text-sm text-gray-400">Memuat laporan...</p>
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-surface">
        <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-4">
          <AlertCircle size={28} className="text-red-400" />
        </div>
        <p className="text-gray-600 font-semibold mb-1">Laporan Tidak Ditemukan</p>
        <p className="text-gray-400 text-sm mb-6 text-center">
          {error || 'Laporan tidak ditemukan atau telah dihapus.'}
        </p>
        <button onClick={() => navigate('/laporan')} className="btn-secondary max-w-xs">
          Kembali ke Daftar
        </button>
      </div>
    );
  }

  const cat = CATEGORY_CONFIG[report.category] || CATEGORY_CONFIG.lainnya;
  const CatIcon = cat.icon;
  const currentIdx = STATUS_ORDER.indexOf(report.status);

  return (
    <div className="page-container">
      {/* ── Sticky Header ───────────────────────────────────── */}
      <div className="bg-white sticky top-0 z-10 border-b border-gray-100/80 shadow-sm">
        <div className="px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 active:bg-gray-200 transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-700" strokeWidth={2} />
          </button>
          <h1 className="font-bold text-lg tracking-tight text-gray-900 flex-1 truncate">
            Detail Laporan
          </h1>
          <StatusBadge status={report.status} size="sm" />
        </div>
      </div>

      {/* ── Hero Image ──────────────────────────────────────── */}
      {report.image_url && (
        <div className="relative h-56 bg-gray-200 overflow-hidden">
          <img
            src={mediaUrl(report.image_url)}
            alt="Foto laporan"
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      )}

      {/* ── Content Card (overlapping image) ────────────────── */}
      <div
        className={`mx-0 ${report.image_url ? '-mt-6' : 'mt-0'} bg-white rounded-t-3xl shadow-lg`}
      >
        <div className="px-5 pt-5 pb-4">
          {/* Category + ID row */}
          <div className="flex items-center gap-2 mb-3">
            <span className={`badge text-xs px-2.5 py-1 ${cat.color}`}>
              <CatIcon size={12} strokeWidth={2} />
              {cat.label}
            </span>
            <span className="text-xs text-gray-400 font-mono">
              #{(report.id || report._id)?.slice(-8).toUpperCase()}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-lg font-bold text-gray-900 leading-tight tracking-tight mb-2">
            {report.title}
          </h2>

          {/* Description */}
          <p className="text-sm text-gray-600 leading-relaxed">{report.description}</p>
        </div>

        {/* Divider */}
        <div className="h-2 bg-gray-50" />

        {/* ── Info Rows ─────────────────────────────────────── */}
        <div className="px-5 py-4 space-y-3.5">
          {/* Reporter */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <User size={15} className="text-blue-600" strokeWidth={2} />
            </div>
            <div>
              <p className="text-[11px] text-gray-400 font-medium">Pelapor</p>
              <p className="text-sm font-semibold text-gray-800">
                {report.reporter_name || 'Anonim'}
              </p>
            </div>
          </div>

          {/* Phone */}
          {report.reporter_phone && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone size={15} className="text-green-600" strokeWidth={2} />
              </div>
              <div>
                <p className="text-[11px] text-gray-400 font-medium">No. HP</p>
                <p className="text-sm font-semibold text-gray-800">{report.reporter_phone}</p>
              </div>
            </div>
          )}

          {/* Date */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-violet-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <Calendar size={15} className="text-violet-600" strokeWidth={2} />
            </div>
            <div>
              <p className="text-[11px] text-gray-400 font-medium">Dilaporkan</p>
              <p className="text-sm font-semibold text-gray-800">
                {formatDate(report.created_at)}
              </p>
            </div>
          </div>

          {/* GPS */}
          {report.latitude && report.longitude && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin size={15} className="text-red-500" strokeWidth={2} />
              </div>
              <div>
                <p className="text-[11px] text-gray-400 font-medium">Lokasi GPS</p>
                <a
                  href={`https://maps.google.com/?q=${report.latitude},${report.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-blue-600 underline underline-offset-2"
                >
                  Lihat di Google Maps
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="h-2 bg-gray-50" />

        {/* ── Status Timeline ───────────────────────────────── */}
        <div className="px-5 py-4">
          <h3 className="font-bold text-sm text-gray-800 mb-4 tracking-tight">
            Status Laporan
          </h3>
          <div className="space-y-0">
            {TIMELINE_STEPS.map((step, idx) => {
              const stepIdx = STATUS_ORDER.indexOf(step.status);
              const isDone = stepIdx <= currentIdx;
              const isCurrent = stepIdx === currentIdx;
              const StepIcon = step.icon;
              const isLast = idx === TIMELINE_STEPS.length - 1;

              return (
                <div key={step.status} className="flex items-start gap-4">
                  {/* Dot + line */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isDone
                          ? isCurrent
                            ? 'bg-blue-600 shadow-md shadow-blue-200'
                            : 'bg-blue-500'
                          : 'bg-gray-100'
                      } ${isCurrent ? 'ring-4 ring-blue-100' : ''}`}
                    >
                      {isDone ? (
                        isCurrent && step.status === 'in_progress' ? (
                          <Loader2
                            size={14}
                            className="text-white animate-spin"
                            strokeWidth={2.5}
                          />
                        ) : (
                          <CheckCircle2
                            size={14}
                            className="text-white"
                            strokeWidth={2.5}
                          />
                        )
                      ) : (
                        <span className="text-xs font-bold text-gray-400">{idx + 1}</span>
                      )}
                    </div>
                    {!isLast && (
                      <div
                        className={`w-0.5 h-8 mt-1 rounded-full ${
                          stepIdx < currentIdx ? 'bg-blue-300' : 'bg-gray-100'
                        }`}
                      />
                    )}
                  </div>

                  {/* Text */}
                  <div className={`pt-1 pb-6 ${isLast ? 'pb-0' : ''}`}>
                    <p
                      className={`text-sm font-semibold leading-tight ${
                        isCurrent
                          ? 'text-blue-600'
                          : isDone
                          ? 'text-gray-800'
                          : 'text-gray-400'
                      }`}
                    >
                      {step.label}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Admin Reply ───────────────────────────────────── */}
        {report.admin_reply && (
          <>
            <div className="h-2 bg-gray-50" />
            <div className="mx-5 my-4 rounded-2xl border-l-4 border-blue-400 bg-blue-50 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Shield size={13} className="text-blue-600" strokeWidth={2} />
                </div>
                <span className="text-sm font-bold text-blue-700">Balasan Petugas Desa</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{report.admin_reply}</p>
            </div>
          </>
        )}

        {/* Bottom padding */}
        <div className="h-4" />
      </div>
    </div>
  );
}
