// ============================================================
// Admin Routes – /api/admin  (admin only)
// ============================================================
const express             = require('express');
const Job                 = require('../models/Job');
const Application         = require('../models/Application');
const User                = require('../models/User');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// All admin routes require login + admin role
router.use(protect, adminOnly);

// ── GET /api/admin/stats  – dashboard summary numbers ────────
router.get('/stats', async (req, res) => {
  try {
    const [totalJobs, totalApplications, totalUsers] = await Promise.all([
      Job.countDocuments(),
      Application.countDocuments(),
      User.countDocuments({ role: 'student' }),
    ]);
    res.json({ totalJobs, totalApplications, totalUsers });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/admin/applications – all applications ────────────
router.get('/applications', async (req, res) => {
  try {
    const apps = await Application
      .find()
      .populate('jobId', 'title company')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
