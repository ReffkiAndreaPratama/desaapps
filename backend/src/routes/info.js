const express = require('express');
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// GET /api/info/contacts/all  (must be before /:id)
router.get('/contacts/all', async (req, res) => {
  try {
    const contacts = await db.contacts.find({});
    res.json({ success: true, data: contacts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/info
router.get('/', async (req, res) => {
  try {
    const { type } = req.query;
    const query = type ? { type } : {};
    const items = await db.info.find(query).sort({ is_pinned: -1, createdAt: -1 });
    res.json({ success: true, data: items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/info/:id
router.get('/:id', async (req, res) => {
  try {
    const item = await db.info.findOne({ _id: req.params.id });
    if (!item) return res.status(404).json({ success: false, message: 'Info tidak ditemukan.' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/info (admin only)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, content, type, is_pinned } = req.body;
    if (!title || !content) return res.status(400).json({ success: false, message: 'Judul dan konten wajib diisi.' });
    const inserted = await db.info.insert({
      title, content,
      type: type || 'announcement',
      is_pinned: is_pinned ? true : false,
      createdAt: new Date()
    });
    res.status(201).json({ success: true, message: 'Info berhasil ditambahkan.', data: { id: inserted._id } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/info/:id (admin only)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { title, content, type, is_pinned } = req.body;
    const n = await db.info.update(
      { _id: req.params.id },
      { $set: { title, content, type, is_pinned: is_pinned ? true : false } }
    );
    if (n === 0) return res.status(404).json({ success: false, message: 'Info tidak ditemukan.' });
    res.json({ success: true, message: 'Info berhasil diperbarui.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/info/:id (admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const n = await db.info.remove({ _id: req.params.id });
    if (n === 0) return res.status(404).json({ success: false, message: 'Info tidak ditemukan.' });
    res.json({ success: true, message: 'Info berhasil dihapus.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
