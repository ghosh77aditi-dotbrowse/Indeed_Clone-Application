import { SavedJob } from '../models/SavedJob.js';
import { Job } from '../models/Job.js';

// @desc    Toggle save/unsave a job
// @route   POST /api/saved-jobs/:jobId
// @access  Private (Seeker)
export const toggleSaveJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    const existing = await SavedJob.findOne({ user: req.user._id, job: jobId });

    if (existing) {
      await existing.deleteOne();
      return res.status(200).json({
        success: true,
        saved: false,
        message: 'Job removed from saved jobs',
      });
    } else {
      await SavedJob.create({ user: req.user._id, job: jobId });
      return res.status(200).json({
        success: true,
        saved: true,
        message: 'Job saved successfully',
      });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all saved jobs for current user
// @route   GET /api/saved-jobs
// @access  Private (Seeker)
export const getSavedJobs = async (req, res) => {
  try {
    const savedJobs = await SavedJob.find({ user: req.user._id })
      .populate({
        path: 'job',
        populate: { path: 'company', select: 'name logo rating reviewCount' },
      })
      .sort({ createdAt: -1 });

    const jobs = savedJobs
      .filter((s) => s.job != null)
      .map((s) => {
        const j = s.job.toObject();
        j.isSaved = true;
        j.savedAt = s.createdAt;
        return j;
      });

    return res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
