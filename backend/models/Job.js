// ============================================================
// Job Model
// ============================================================
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type:     String,
    required: [true, 'Job title is required'],
    trim:     true,
  },
  company: {
    type:     String,
    required: [true, 'Company / department is required'],
    trim:     true,
  },
  location: {
    type:     String,
    required: [true, 'Location is required'],
    trim:     true,
  },
  // e.g. Tutoring, Research, Administration, IT, Library, Food Services
  category: {
    type:     String,
    required: [true, 'Category is required'],
    trim:     true,
  },
  // Part-time, Internship, Full-time, Volunteer
  type: {
    type:     String,
    required: [true, 'Job type is required'],
    enum:     ['Part-time', 'Internship', 'Full-time', 'Volunteer'],
  },
  salary: {
    type:  String,
    default: 'Negotiable',
  },
  description: {
    type:     String,
    required: [true, 'Description is required'],
  },
  requirements: {
    type:  String,
    default: '',
  },
  deadline: {
    type: Date,
  },
  contactEmail: {
    type:  String,
    required: [true, 'Contact email is required'],
    lowercase: true,
    trim:  true,
  },
  // Who posted this job (admin user id)
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref:  'User',
  },
  createdAt: {
    type:    Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Job', jobSchema);
