const express = require('express');
const multer = require('multer');
const path = require('path');
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// ─── Multer Config ────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads')),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, 'report-' + unique + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (/jpeg|jpg|png|gif|webp/.test(file.mimetype)) cb(null, true);
    else cb(new Error('Hanya file gambar yang diperbolehkan.'));
  }
});

// GET /api/reports
router.get('/', async (req, res) => {
  try {
    const { status, category } = req.query;
    const query = {};
    if (status) query.status = status;
    if (category) query.category = category;

    const reports = await db.reports.find(query).sort({ createdAt: -1 });
    res.json({ success: true, data: reports, total: reports.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/reports/stats/summary
router.get('/stats/summary', authMiddleware, async (req, res) => {
  try {
    const all = await db.reports.find({});
    const byStatus = { pending: 0, in_progress: 0, completed: 0 };
    const byCat = {};
    all.forEach(r => {
      byStatus[r.status] = (byStatus[r.status] || 0) + 1;
      byCat[r.category] = (byCat[r.category] || 0) + 1;
    });
    const by_category = Object.entries(byCat).map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);

    res.json({ success: true, data: { total: all.length, by_status: byStatus, by_category } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/reports/:id
router.get('/:id', async (req, res) => {
  try {
    const report = await db.reports.findOne({ _id: req.params.id });
    if (!report) return res.status(404).json({ success: false, message: 'Laporan tidak ditemukan.' });
    res.json({ success: true, data: { ...report, id: report._id } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/reports
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { title, description, category, latitude, longitude, reporter_name, reporter_phone } = req.body;
    if (!title || !description) return res.status(400).json({ success: false, message: 'Judul dan deskripsi wajib diisi.' });

    const doc = {
      title, description,
      category: category || 'lainnya',
      image_url: req.file ? `/uploads/${req.file.filename}` : null,
      latitude: latitude ? parseFloat(latitude) : null,
      longitude: longitude ? parseFloat(longitude) : null,
      status: 'pending',
      admin_reply: null,
      reporter_name: reporter_name || 'Anonim',
      reporter_phone: reporter_phone || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const inserted = await db.reports.insert(doc);
    res.status(201).json({ success: true, message: 'Laporan berhasil dikirim!', data: { id: inserted._id } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/reports/:id
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { status, admin_reply } = req.body;
    const valid = ['pending', 'in_progress', 'completed'];
    if (!status || !valid.includes(status)) return res.status(400).json({ success: false, message: 'Status tidak valid.' });

    const n = await db.reports.update(
      { _id: req.params.id },
      { $set: { status, admin_reply: admin_reply || null, updatedAt: new Date() } }
    );
    if (n === 0) return res.status(404).json({ success: false, message: 'Laporan tidak ditemukan.' });
    res.json({ success: true, message: 'Status berhasil diperbarui.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/reports/:id
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const n = await db.reports.remove({ _id: req.params.id });
    if (n === 0) return res.status(404).json({ success: false, message: 'Laporan tidak ditemukan.' });
    res.json({ success: true, message: 'Laporan berhasil dihapus.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
