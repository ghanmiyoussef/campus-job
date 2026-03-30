// ============================================================
// Campus Job - Main Server Entry Point
// ============================================================
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

require('dotenv').config();
  // Add this right after require('dotenv').config();
if (!process.env.JWT_SECRET) {
  console.error('❌  JWT_SECRET is not defined. Did you create a .env file?');
  process.exit(1);
}

const app = express();

// ── Middleware ────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// ── Routes ────────────────────────────────────────────────────
const authRoutes    = require('./routes/auth');
const jobRoutes     = require('./routes/jobs');
const applyRoutes   = require('./routes/applications');
const adminRoutes   = require('./routes/admin');

app.use('/api/auth',         authRoutes);
app.use('/api/jobs',         jobRoutes);
app.use('/api/applications', applyRoutes);
app.use('/api/admin',        adminRoutes);

// ── Catch-all: serve frontend for any non-API route ──────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/pages/index.html'));
});

// ── Connect to MongoDB and start server ───────────────────────
const PORT     = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/campusjob';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅  Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀  Campus Job server running at http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌  MongoDB connection error:', err.message);
    process.exit(1);
  });



