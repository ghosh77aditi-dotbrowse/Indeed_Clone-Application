import { Application } from '../models/Application.js';
import { Job } from '../models/Job.js';

// @desc    Apply to a job
// @route   POST /api/applications
// @access  Private (Seeker)
export const applyJob = async (req, res) => {
  try {
    const { jobId, fullName, email, phone, resumeUrl, resumeOriginalName, coverLetter, screeningAnswers } = req.body;

    if (!jobId) {
      return res.status(400).json({ success: false, message: 'Job ID is required' });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (job.status !== 'active') {
      return res.status(400).json({ success: false, message: 'This job posting is no longer accepting applications' });
    }

    // Check if user already applied
    const existingApp = await Application.findOne({
      job: jobId,
      applicant: req.user._id,
    });

    if (existingApp) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this job',
      });
    }

    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      fullName: fullName || req.user.name,
      email: email || req.user.email,
      phone: phone || req.user.phone || '',
      resumeUrl: resumeUrl || req.user.resumeUrl || '',
      resumeOriginalName: resumeOriginalName || req.user.resumeOriginalName || 'Resume.pdf',
      coverLetter: coverLetter || '',
      screeningAnswers: screeningAnswers || [],
      status: 'Applied',
    });

    // Increment applicants counter on job
    await Job.findByIdAndUpdate(jobId, { $inc: { applicantsCount: 1 } });

    return res.status(201).json({
      success: true,
      message: 'Application submitted successfully!',
      application,
    });
  } catch (error) {
    console.error('Apply job error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current seeker's applications
// @route   GET /api/applications/my-applications
// @access  Private (Seeker)
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate({
        path: 'job',
        select: 'title companyName companyLogo location locationType jobType salaryMin salaryMax salaryPeriod status',
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all applications for a specific job (Employer)
// @route   GET /api/applications/job/:jobId
// @access  Private (Employer)
export const getJobApplicants = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    // Verify ownership
    if (job.postedBy && job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to view applicants for this job' });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate('applicant', 'name email headline bio location skills experience education avatar')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      jobTitle: job.title,
      applications,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update application status & recruiter notes (Employer)
// @route   PUT /api/applications/:id/status
// @access  Private (Employer)
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status, recruiterNotes } = req.body;

    const application = await Application.findById(req.params.id).populate('job');
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    if (status) application.status = status;
    if (recruiterNotes !== undefined) application.recruiterNotes = recruiterNotes;

    await application.save();

    return res.status(200).json({
      success: true,
      message: `Candidate status updated to ${application.status}`,
      application,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get dashboard metrics & stats
// @route   GET /api/applications/stats
// @access  Private
export const getStats = async (req, res) => {
  try {
    if (req.user.role === 'employer') {
      const myJobs = await Job.find({ postedBy: req.user._id });
      const jobIds = myJobs.map((j) => j._id);

      const totalApplications = await Application.countDocuments({ job: { $in: jobIds } });
      const reviewing = await Application.countDocuments({ job: { $in: jobIds }, status: 'Reviewing' });
      const interviewing = await Application.countDocuments({ job: { $in: jobIds }, status: 'Interviewing' });
      const hired = await Application.countDocuments({ job: { $in: jobIds }, status: 'Hired' });

      return res.status(200).json({
        success: true,
        stats: {
          totalJobs: myJobs.length,
          activeJobs: myJobs.filter((j) => j.status === 'active').length,
          totalApplications,
          reviewing,
          interviewing,
          hired,
        },
      });
    } else {
      const totalApplied = await Application.countDocuments({ applicant: req.user._id });
      const reviewing = await Application.countDocuments({ applicant: req.user._id, status: 'Reviewing' });
      const interviewing = await Application.countDocuments({ applicant: req.user._id, status: 'Interviewing' });
      const offered = await Application.countDocuments({ applicant: req.user._id, status: 'Offered' });

      return res.status(200).json({
        success: true,
        stats: {
          totalApplied,
          reviewing,
          interviewing,
          offered,
        },
      });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
