# 📱 Aplikasi Layanan Desa
**Sistem Pelaporan Keluhan & Akses Informasi Desa**

Mobile-first web application untuk memudahkan warga melaporkan keluhan dan mengakses informasi desa.

---

## 🎯 Fitur Utama

### Untuk Warga
- ✅ **Lapor Keluhan** — Submit laporan dengan foto, kategori, lokasi GPS
- 📰 **Info Desa** — Lihat pengumuman & berita desa
- 📞 **Kontak Desa** — Nomor kantor desa & tombol WhatsApp
- 📊 **Tracking Status** — Cek status laporan (pending/proses/selesai)

### Untuk Admin
- 🔐 **Login Admin** — Akses panel admin
- 📋 **Kelola Laporan** — Lihat, update status, balas laporan
- 📢 **Kelola Info** — Posting pengumuman & berita desa
- 📈 **Dashboard** — Statistik laporan

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite |
| Backend | Node.js + Express |
| Database | SQLite3 |
| Upload | Multer (foto laporan) |
| Styling | Tailwind CSS |
| Icons | Lucide React |

---

## 📁 Struktur Folder

```
aplikasi_desa/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── reports.js      ← API laporan
│   │   │   ├── info.js         ← API info desa
│   │   │   └── auth.js         ← API admin login
│   │   ├── middleware/
│   │   │   └── auth.js         ← JWT middleware
│   │   └── db.js               ← SQLite setup
│   ├── uploads/                ← Foto laporan
│   ├── server.js               ← Express server
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── screens/
│   │   │   ├── HomeScreen.jsx
│   │   │   ├── ReportForm.jsx
│   │   │   ├── ReportList.jsx
│   │   │   ├── InfoScreen.jsx
│   │   │   └── AdminPanel.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ReportCard.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── services/
│   │   │   └── api.js          ← Axios API calls
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🚀 Cara Install & Jalankan

### 1. Install Dependencies

```bash
# Backend
cd aplikasi_desa/backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Jalankan Backend (Port 5000)

```bash
cd aplikasi_desa/backend
npm start
```

Backend akan jalan di: `http://localhost:5000`

### 3. Jalankan Frontend (Port 5173)

```bash
cd aplikasi_desa/frontend
npm run dev
```

Frontend akan jalan di: `http://localhost:5173`

### 4. Akses dari HP Android

Pastikan HP dan laptop di jaringan WiFi yang sama, lalu akses:
```
http://[IP-LAPTOP]:5173
```

Contoh: `http://192.168.1.100:5173`

---

## 🔐 Login Admin

Default admin credentials:
- **Username:** `admin`
- **Password:** `admin123`

Ganti password di file `backend/src/routes/auth.js`

---

## 📊 Database Schema

### Table: `reports`
| Column | Type | Description |
|---|---|---|
| id | INTEGER | Primary key |
| title | TEXT | Judul laporan |
| description | TEXT | Deskripsi detail |
| category | TEXT | Kategori (jalan, air, dll) |
| image_url | TEXT | Path foto |
| latitude | REAL | GPS latitude |
| longitude | REAL | GPS longitude |
| status | TEXT | pending/in_progress/completed |
| admin_reply | TEXT | Balasan admin |
| created_at | DATETIME | Waktu submit |

### Table: `info`
| Column | Type | Description |
|---|---|
| id | INTEGER | Primary key |
| title | TEXT | Judul info |
| content | TEXT | Isi pengumuman |
| type | TEXT | announcement/news |
| created_at | DATETIME | Waktu posting |

---

## 🎨 UI Design

**Color Palette:**
- Primary: `#3B82F6` (blue-500)
- Success: `#10B981` (green-500)
- Warning: `#F59E0B` (amber-500)
- Danger: `#EF4444` (red-500)

**Mobile-First:**
- Responsive design
- Large touch targets (min 44px)
- Bottom navigation
- Optimized for 3G networks

---

## 📱 Build untuk Production

### Frontend (Static Files)
```bash
cd aplikasi_desa/frontend
npm run build
```

Output di `frontend/dist/` — deploy ke hosting static (Netlify, Vercel, dll)

### Backend (Node.js Server)
Deploy ke VPS/cloud (Heroku, Railway, DigitalOcean, dll)

---

## 🔧 Konfigurasi

### Backend Port
Edit `backend/server.js`:
```javascript
const PORT = process.env.PORT || 5000;
```

### API Base URL
Edit `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

Untuk production, ganti dengan URL backend yang sudah di-deploy.

---

## 📝 API Endpoints

### Reports
- `POST /api/reports` — Submit laporan baru
- `GET /api/reports` — Get semua laporan
- `GET /api/reports/:id` — Get detail laporan
- `PUT /api/reports/:id` — Update status (admin only)

### Info
- `GET /api/info` — Get semua info
- `POST /api/info` — Post info baru (admin only)

### Auth
- `POST /api/auth/login` — Admin login

---

## 🌐 Akses Offline (PWA)

App ini bisa dijadikan PWA (Progressive Web App):
1. Buka di Chrome Android
2. Menu → "Add to Home Screen"
3. Icon app muncul di home screen
4. Bisa dibuka seperti app native

---

## 📞 Support

Untuk pertanyaan atau bug report, hubungi tim developer KKN.

---

*Dibuat untuk KKN Desa Sukamaju 2024*
