// ============================================================
// Application Model
// ============================================================
const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  studentName: {
    type:     String,
    required: [true, 'Student name is required'],
    trim:     true,
  },
  studentEmail: {
    type:      String,
    required:  [true, 'Student email is required'],
    lowercase: true,
    trim:      true,
  },
  message: {
    type:    String,
    default: '',
  },
  // Which job they applied to
  jobId: {
    type:     mongoose.Schema.Types.ObjectId,
    ref:      'Job',
    required: [true, 'Job ID is required'],
  },
  createdAt: {
    type:    Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Application', applicationSchema);
