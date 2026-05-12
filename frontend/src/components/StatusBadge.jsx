import React from 'react';

const STATUS_CONFIG = {
  pending: {
    label: 'Menunggu',
    className: 'bg-amber-50 text-amber-700 border border-amber-200',
    dot: 'bg-amber-400',
    pulse: false,
  },
  in_progress: {
    label: 'Diproses',
    className: 'bg-blue-50 text-blue-700 border border-blue-200',
    dot: 'bg-blue-400',
    pulse: true,
  },
  completed: {
    label: 'Selesai',
    className: 'bg-green-50 text-green-700 border border-green-200',
    dot: 'bg-green-400',
    pulse: false,
  },
};

export default function StatusBadge({ status, size = 'md' }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  const isSmall = size === 'sm';

  return (
    <span
      className={`badge ${config.className} ${
        isSmall ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1'
      }`}
    >
      <span
        className={`inline-block rounded-full flex-shrink-0 ${config.dot} ${
          config.pulse ? 'animate-pulse' : ''
        } ${isSmall ? 'w-1.5 h-1.5' : 'w-2 h-2'}`}
      />
      {config.label}
    </span>
  );
}

export { STATUS_CONFIG };
