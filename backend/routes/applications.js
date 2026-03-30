// ============================================================
// Applications Routes – /api/applications
// ============================================================
const express     = require('express');
const Application = require('../models/Application');
const Job         = require('../models/Job');

const router = express.Router();

// ── POST /api/applications  – submit an application ──────────
router.post('/', async (req, res) => {
  try {
    const { studentName, studentEmail, message, jobId } = req.body;

    // Make sure the job exists
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const application = await Application.create({ studentName, studentEmail, message, jobId });
    res.status(201).json({ message: 'Application submitted successfully!', application });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ── GET /api/applications  – list all (admin use) ────────────
router.get('/', async (req, res) => {
  try {
    const apps = await Application.find().populate('jobId', 'title company').sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
