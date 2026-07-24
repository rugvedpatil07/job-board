const Application = require('../models/Application');
const Job = require('../models/Job');
const sendEmail = require('../utils/emailService');

// @desc    Apply for a job
// @route   POST /api/applications
// @access  Private (Candidate)
const applyForJob = async (req, res, next) => {
  try {
    const { jobId, coverLetter } = req.body;
    let resumeUrl = req.user.resumeUrl;

    if (req.file) {
      resumeUrl = `/uploads/${req.file.filename}`;
    }

    if (!resumeUrl) {
      res.status(400);
      throw new Error('Please provide a resume');
    }

    const job = await Job.findById(jobId).populate('employer');
    if (!job) {
      res.status(404);
      throw new Error('Job not found');
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      candidate: req.user.id,
    });

    if (existingApplication) {
      res.status(400);
      throw new Error('You have already applied for this job');
    }

    const application = await Application.create({
      job: jobId,
      candidate: req.user.id,
      resumeUrl,
      coverLetter,
    });

    // Send confirmation email to candidate
    try {
      await sendEmail({
        email: req.user.email,
        subject: `Application Received: ${job.title}`,
        message: `Hi ${req.user.name},\n\nYour application for ${job.title} at ${job.employer.companyName} has been received successfully.\n\nBest regards,\nJob Board Team`,
      });
      // Send email to employer
      await sendEmail({
        email: job.employer.email,
        subject: `New Application for ${job.title}`,
        message: `Hi ${job.employer.name},\n\nYou have received a new application for ${job.title} from ${req.user.name}.\n\nCheck your dashboard for details.\n\nBest regards,\nJob Board Team`,
      });
    } catch (err) {
      console.error('Email error:', err);
    }

    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
};

// @desc    Get candidate's applications
// @route   GET /api/applications/candidate
// @access  Private (Candidate)
const getCandidateApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ candidate: req.user.id })
      .populate('job', 'title companyName location')
      .sort({ createdAt: -1 });
    res.status(200).json(applications);
  } catch (error) {
    next(error);
  }
};

// @desc    Get employer's job applications
// @route   GET /api/applications/employer
// @access  Private (Employer)
const getEmployerApplications = async (req, res, next) => {
  try {
    // Find all jobs by this employer
    const jobs = await Job.find({ employer: req.user.id }).select('_id');
    const jobIds = jobs.map((job) => job._id);

    const applications = await Application.find({ job: { $in: jobIds } })
      .populate('job', 'title')
      .populate('candidate', 'name email skills bio')
      .sort({ createdAt: -1 });

    res.status(200).json(applications);
  } catch (error) {
    next(error);
  }
};

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private (Employer)
const updateApplicationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id)
      .populate('job')
      .populate('candidate');

    if (!application) {
      res.status(404);
      throw new Error('Application not found');
    }

    if (application.job.employer.toString() !== req.user.id) {
      res.status(401);
      throw new Error('Not authorized');
    }

    application.status = status;
    const updatedApplication = await application.save();

    // Send email to candidate about status update
    try {
      await sendEmail({
        email: application.candidate.email,
        subject: `Application Status Updated: ${application.job.title}`,
        message: `Hi ${application.candidate.name},\n\nYour application status for ${application.job.title} has been updated to: ${status}.\n\nBest regards,\nJob Board Team`,
      });
    } catch (err) {
      console.error('Email error:', err);
    }

    res.status(200).json(updatedApplication);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  applyForJob,
  getCandidateApplications,
  getEmployerApplications,
  updateApplicationStatus,
};
