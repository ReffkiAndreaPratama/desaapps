/**
 * Database layer using NeDB (pure JavaScript, no native compilation)
 * Data stored as JSON files in /data folder
 */
const Datastore = require('nedb-promises');
const path = require('path');
const bcrypt = require('bcryptjs');
const fs = require('fs');

const DATA_DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// ─── Collections ─────────────────────────────────────────────
const db = {
  reports:  Datastore.create({ filename: path.join(DATA_DIR, 'reports.db'),  autoload: true }),
  info:     Datastore.create({ filename: path.join(DATA_DIR, 'info.db'),     autoload: true }),
  admins:   Datastore.create({ filename: path.join(DATA_DIR, 'admins.db'),   autoload: true }),
  contacts: Datastore.create({ filename: path.join(DATA_DIR, 'contacts.db'), autoload: true }),
};

// ─── Seed function ────────────────────────────────────────────
async function seed() {
  // Admin
  const adminCount = await db.admins.count({});
  if (adminCount === 0) {
    const hashed = bcrypt.hashSync('admin123', 10);
    await db.admins.insert({ username: 'admin', password: hashed, name: 'Admin Desa', createdAt: new Date() });
    console.log('✅ Default admin: admin / admin123');
  }

  // Info
  const infoCount = await db.info.count({});
  if (infoCount === 0) {
    const now = new Date();
    await db.info.insert([
      { title: 'Selamat Datang di Aplikasi Desa Sukamaju', content: 'Aplikasi ini dibuat untuk memudahkan warga dalam menyampaikan keluhan dan mengakses informasi desa. Silakan gunakan fitur Lapor Keluhan untuk menyampaikan masalah di lingkungan Anda.', type: 'announcement', is_pinned: true, createdAt: now },
      { title: 'Jadwal Posyandu Bulan Ini', content: 'Posyandu Balita akan dilaksanakan pada tanggal 15 setiap bulan di Balai Desa. Bawa buku KIA dan kartu posyandu. Gratis untuk semua warga.', type: 'announcement', is_pinned: false, createdAt: new Date(now - 86400000) },
      { title: 'Perbaikan Jalan Dusun Ciawi Selesai', content: 'Perbaikan jalan di Dusun Ciawi sepanjang 500 meter telah selesai dilaksanakan. Terima kasih atas kesabaran warga selama proses perbaikan berlangsung.', type: 'news', is_pinned: false, createdAt: new Date(now - 172800000) },
      { title: 'Pendaftaran BLT Tahap 2 Dibuka', content: 'Pendaftaran Bantuan Langsung Tunai (BLT) tahap 2 dibuka mulai tanggal 1 hingga 15 bulan ini. Datang ke kantor desa dengan membawa KTP dan KK asli.', type: 'announcement', is_pinned: false, createdAt: new Date(now - 259200000) },
      { title: 'Gotong Royong Bersih Desa', content: 'Kegiatan gotong royong bersih desa akan dilaksanakan pada hari Minggu pukul 07.00 WIB. Seluruh warga diharapkan berpartisipasi membawa peralatan kebersihan masing-masing.', type: 'news', is_pinned: false, createdAt: new Date(now - 345600000) },
    ]);
    console.log('✅ Sample info seeded');
  }

  // Contacts
  const contactCount = await db.contacts.count({});
  if (contactCount === 0) {
    await db.contacts.insert([
      { label: 'Kantor Desa Sukamaju', value: '(0251) 123-4567', type: 'phone' },
      { label: 'WhatsApp Kepala Desa', value: '6281234567890', type: 'whatsapp' },
      { label: 'WhatsApp Sekretaris Desa', value: '6289876543210', type: 'whatsapp' },
      { label: 'Email Desa', value: 'desa.sukamaju@gmail.com', type: 'email' },
    ]);
    console.log('✅ Sample contacts seeded');
  }

  // Sample reports
  const reportCount = await db.reports.count({});
  if (reportCount === 0) {
    const now = new Date();
    await db.reports.insert([
      { title: 'Jalan Berlubang di RT 03', description: 'Jalan di depan SDN 01 berlubang cukup dalam dan berbahaya untuk pengendara motor, terutama saat hujan.', category: 'jalan', status: 'in_progress', reporter_name: 'Pak Budi', reporter_phone: null, image_url: null, latitude: null, longitude: null, admin_reply: 'Laporan sudah diterima, tim sedang melakukan survei lokasi.', createdAt: new Date(now - 5 * 86400000), updatedAt: new Date(now - 2 * 86400000) },
      { title: 'Saluran Air Tersumbat', description: 'Saluran air di Gang Mawar sudah tersumbat selama 2 minggu, menyebabkan banjir kecil saat hujan.', category: 'air', status: 'pending', reporter_name: 'Bu Sari', reporter_phone: null, image_url: null, latitude: null, longitude: null, admin_reply: null, createdAt: new Date(now - 3 * 86400000), updatedAt: new Date(now - 3 * 86400000) },
      { title: 'Lampu Jalan Mati', description: 'Lampu jalan di depan Masjid Al-Ikhlas sudah mati sejak seminggu lalu, membuat jalan gelap di malam hari.', category: 'listrik', status: 'completed', reporter_name: 'Pak Hendra', reporter_phone: null, image_url: null, latitude: null, longitude: null, admin_reply: 'Lampu jalan sudah diperbaiki oleh PLN pada tanggal 5 April 2024.', createdAt: new Date(now - 10 * 86400000), updatedAt: new Date(now - 7 * 86400000) },
    ]);
    console.log('✅ Sample reports seeded');
  }
}

seed().catch(console.error);

module.exports = db;
