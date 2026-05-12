import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Construction,
  Droplets,
  Zap,
  Trash2,
  Shield,
  Heart,
  MoreHorizontal,
} from 'lucide-react';
import StatusBadge from './StatusBadge';
import { mediaUrl } from '../services/config';

const CATEGORY_CONFIG = {
  jalan: {
    label: 'Jalan',
    icon: Construction,
    color: 'bg-orange-100 text-orange-700',
    border: 'border-l-orange-400',
  },
  air: {
    label: 'Air',
    icon: Droplets,
    color: 'bg-blue-100 text-blue-700',
    border: 'border-l-blue-400',
  },
  listrik: {
    label: 'Listrik',
    icon: Zap,
    color: 'bg-yellow-100 text-yellow-700',
    border: 'border-l-yellow-400',
  },
  sampah: {
    label: 'Sampah',
    icon: Trash2,
    color: 'bg-emerald-100 text-emerald-700',
    border: 'border-l-emerald-400',
  },
  keamanan: {
    label: 'Keamanan',
    icon: Shield,
    color: 'bg-red-100 text-red-700',
    border: 'border-l-red-400',
  },
  kesehatan: {
    label: 'Kesehatan',
    icon: Heart,
    color: 'bg-pink-100 text-pink-700',
    border: 'border-l-pink-400',
  },
  lainnya: {
    label: 'Lainnya',
    icon: MoreHorizontal,
    color: 'bg-gray-100 text-gray-600',
    border: 'border-l-gray-300',
  },
};

const STATUS_BORDER = {
  pending:     'border-l-amber-400',
  in_progress: 'border-l-blue-400',
  completed:   'border-l-green-400',
};

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function ReportCard({ report }) {
  const navigate = useNavigate();
  const reportId = report.id || report._id;
  const cat = CATEGORY_CONFIG[report.category] || CATEGORY_CONFIG.lainnya;
  const CatIcon = cat.icon;
  const statusBorder = STATUS_BORDER[report.status] || 'border-l-gray-300';

  return (
    <button
      onClick={() => navigate(`/laporan/${reportId}`)}
      className={`w-full text-left card border-l-4 ${statusBorder} p-4
        active:bg-gray-50/50 transition-all duration-150 active:scale-[0.99]`}
    >
      <div className="flex items-start gap-3">
        {/* Category icon */}
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cat.color}`}
        >
          <CatIcon size={18} strokeWidth={2} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 flex-1">
              {report.title}
            </h3>
            <ChevronRight size={16} className="text-gray-300 flex-shrink-0 mt-0.5" />
          </div>

          <p className="text-xs text-gray-500 line-clamp-2 mb-2.5 leading-relaxed">
            {report.description}
          </p>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={`badge text-[10px] px-2 py-0.5 ${cat.color}`}>
                {cat.label}
              </span>
              <StatusBadge status={report.status} size="sm" />
            </div>
            <span className="text-[10px] text-gray-400 flex-shrink-0">
              {formatDate(report.created_at)}
            </span>
          </div>
        </div>
      </div>

      {/* Image preview */}
      {report.image_url && (
        <div className="mt-3 rounded-xl overflow-hidden h-36 bg-gray-100">
          <img
            src={mediaUrl(report.image_url)}
            alt="Foto laporan"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>
      )}
    </button>
  );
}

export { CATEGORY_CONFIG };
