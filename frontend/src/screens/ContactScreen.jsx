import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Building2,
  ShieldAlert,
  Ambulance,
  Flame,
} from 'lucide-react';
import { infoApi } from '../services/api';

const OFFICE_HOURS = [
  { day: 'Senin – Kamis', hours: '08.00 – 15.00 WIB', closed: false },
  { day: 'Jumat',         hours: '08.00 – 11.30 WIB', closed: false },
  { day: 'Sabtu – Minggu',hours: 'Tutup',              closed: true },
];

const EMERGENCY_CONTACTS = [
  { label: 'Polisi',   number: '110', icon: ShieldAlert, color: 'text-blue-600',  bg: 'bg-blue-50' },
  { label: 'Ambulans', number: '119', icon: Ambulance,   color: 'text-red-600',   bg: 'bg-red-50' },
  { label: 'Pemadam',  number: '113', icon: Flame,       color: 'text-orange-600',bg: 'bg-orange-50' },
];

function getContactMeta(type) {
  switch (type) {
    case 'whatsapp':
      return { icon: MessageCircle, bg: 'bg-green-500', actionLabel: 'Chat', actionColor: 'text-green-600' };
    case 'phone':
      return { icon: Phone,         bg: 'bg-blue-500',  actionLabel: 'Telepon', actionColor: 'text-blue-600' };
    case 'email':
      return { icon: Mail,          bg: 'bg-violet-500',actionLabel: 'Email', actionColor: 'text-violet-600' };
    default:
      return { icon: Phone,         bg: 'bg-gray-500',  actionLabel: 'Kontak', actionColor: 'text-gray-600' };
  }
}

function handleContactAction(contact) {
  if (contact.type === 'whatsapp') {
    window.open(
      `https://wa.me/${contact.value}?text=Halo, saya warga Desa Sukamaju ingin bertanya...`,
      '_blank'
    );
  } else if (contact.type === 'phone') {
    window.open(`tel:${contact.value}`, '_self');
  } else if (contact.type === 'email') {
    window.open(`mailto:${contact.value}`, '_self');
  }
}

export default function ContactScreen() {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    infoApi
      .getContacts()
      .then((res) => setContacts(res.data.data || []))
      .catch(() => {});
  }, []);

  const displayContacts =
    contacts.length > 0
      ? contacts
      : [
          { id: 'wa-default',    type: 'whatsapp', label: 'WhatsApp Kepala Desa', value: '6281234567890' },
          { id: 'phone-default', type: 'phone',    label: 'Kantor Desa',          value: '025112345' },
        ];

  return (
    <div className="page-container">
      {/* ── Hero Card ───────────────────────────────────────── */}
      <div className="mx-4 mt-5">
        <div
          className="rounded-2xl p-6 text-white"
          style={{
            background: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
            boxShadow: '0 8px 24px rgba(37,99,235,0.3)',
          }}
        >
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm">
            <Building2 size={28} className="text-white" strokeWidth={1.8} />
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-tight mb-1">
            Kantor Desa Sukamaju
          </h2>
          <p className="text-blue-100 text-[13px] mb-3">
            Kecamatan Cikaret, Kabupaten Bogor, Jawa Barat
          </p>
          <div className="flex items-center gap-2 text-blue-100 text-sm">
            <MapPin size={14} strokeWidth={2} />
            <span>Jl. Raya Sukamaju No. 1</span>
          </div>
        </div>
      </div>

      {/* ── Office Hours ─────────────────────────────────────── */}
      <div className="mx-4 mt-4">
        <div className="card p-4">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center">
              <Clock size={15} className="text-blue-600" strokeWidth={2} />
            </div>
            <h3 className="font-bold text-sm text-gray-800">Jam Pelayanan</h3>
          </div>
          <div className="space-y-0 divide-y divide-gray-50">
            {OFFICE_HOURS.map(({ day, hours, closed }, idx) => (
              <div
                key={day}
                className={`flex justify-between items-center py-2.5 ${
                  idx % 2 === 0 ? '' : 'bg-gray-50/50 -mx-4 px-4'
                }`}
              >
                <span className="text-sm text-gray-600">{day}</span>
                <span
                  className={`text-sm font-semibold ${
                    closed ? 'text-red-500' : 'text-gray-900'
                  }`}
                >
                  {hours}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Contact Buttons ──────────────────────────────────── */}
      <div className="mx-4 mt-4">
        <h3 className="font-bold text-sm text-gray-800 mb-3">Hubungi Kami</h3>
        <div className="space-y-3">
          {displayContacts.map((contact) => {
            const { icon: Icon, bg, actionLabel, actionColor } = getContactMeta(contact.type);
            return (
              <button
                key={contact.id}
                onClick={() => handleContactAction(contact)}
                className="w-full card p-4 flex items-center gap-4
                  active:scale-[0.98] transition-transform duration-150"
              >
                <div
                  className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center flex-shrink-0`}
                >
                  <Icon size={22} className="text-white" strokeWidth={2} />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-sm text-gray-900">{contact.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{contact.value}</p>
                </div>
                <span
                  className={`text-xs font-semibold ${actionColor} bg-gray-50 px-2.5 py-1 rounded-full`}
                >
                  {actionLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Emergency Section ────────────────────────────────── */}
      <div className="mx-4 mt-4 mb-4">
        <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert size={16} className="text-red-600" strokeWidth={2} />
            <h3 className="font-bold text-sm text-red-700">Nomor Darurat</h3>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {EMERGENCY_CONTACTS.map(({ label, number, icon: Icon, color, bg }) => (
              <button
                key={number}
                onClick={() => window.open(`tel:${number}`, '_self')}
                className="bg-white rounded-xl p-3 flex flex-col items-center gap-1.5
                  active:scale-95 transition-transform border border-red-100"
              >
                <div className={`w-9 h-9 ${bg} rounded-xl flex items-center justify-center`}>
                  <Icon size={18} className={color} strokeWidth={2} />
                </div>
                <span className={`text-sm font-bold ${color}`}>{number}</span>
                <span className="text-[10px] text-gray-500 font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
