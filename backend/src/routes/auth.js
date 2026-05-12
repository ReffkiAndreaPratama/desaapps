const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { JWT_SECRET, authMiddleware } = require('../middleware/auth');

const router = express.Router();

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ success: false, message: 'Username dan password wajib diisi.' });

    const admin = await db.admins.findOne({ username });
    if (!admin || !bcrypt.compareSync(password, admin.password)) {
      return res.status(401).json({ success: false, message: 'Username atau password salah.' });
    }

    const token = jwt.sign(
      { id: admin._id, username: admin.username, name: admin.name },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ success: true, message: 'Login berhasil.', token, admin: { id: admin._id, username: admin.username, name: admin.name } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/change-password
router.post('/change-password', authMiddleware, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) return res.status(400).json({ success: false, message: 'Password lama dan baru wajib diisi.' });

    const admin = await db.admins.findOne({ _id: req.admin.id });
    if (!bcrypt.compareSync(currentPassword, admin.password)) {
      return res.status(401).json({ success: false, message: 'Password lama salah.' });
    }

    const hashed = bcrypt.hashSync(newPassword, 10);
    await db.admins.update({ _id: req.admin.id }, { $set: { password: hashed } });
    res.json({ success: true, message: 'Password berhasil diubah.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
