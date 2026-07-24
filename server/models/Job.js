const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  requirements: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  jobType: {
    type: String,
    enum: ['Full-time', 'Part-time', 'Contract', 'Remote'],
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  salaryMin: {
    type: Number,
  },
  salaryMax: {
    type: Number,
  },
  employer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: ['active', 'closed'],
    default: 'active',
  },
  deadline: {
    type: Date,
  },
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
