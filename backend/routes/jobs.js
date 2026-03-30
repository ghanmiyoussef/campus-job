// ============================================================
// Jobs Routes – /api/jobs  (public read, protected write)
// ============================================================
const express             = require('express');
const Job                 = require('../models/Job');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// ── GET /api/jobs  – list all jobs (with optional filters) ────
router.get('/', async (req, res) => {
  try {
    const { keyword, category, location, type } = req.query;
    const query = {};

    // Keyword searches title and description
    if (keyword) {
      query.$or = [
        { title:       { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { company:     { $regex: keyword, $options: 'i' } },
      ];
    }
    if (category) query.category = { $regex: category, $options: 'i' };
    if (location) query.location = { $regex: location, $options: 'i' };
    if (type)     query.type     = type;

    const jobs = await Job.find(query).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/jobs/:id  – single job detail ───────────────────
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/jobs  – create a job (admin only) ──────────────
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const job = await Job.create({ ...req.body, postedBy: req.user._id });
    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ── PUT /api/jobs/:id  – update a job (admin only) ───────────
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ── DELETE /api/jobs/:id  – remove a job (admin only) ────────
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json({ message: 'Job deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
