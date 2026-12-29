import { Job } from '../models/Job.js';
import { Company } from '../models/Company.js';
import { SavedJob } from '../models/SavedJob.js';

// @desc    Get all jobs with filtering, search, and pagination
// @route   GET /api/jobs
// @access  Public
export const getJobs = async (req, res) => {
  try {
    const {
      q, what, location, where, jobType, locationType,
      experienceLevel, minSalary, datePosted, sort, page = 1, limit = 15,
    } = req.query;

    const baseQuery = { status: 'active' };

    // --- Keyword search across multiple fields ---
    const searchTerm = q || what;
    if (searchTerm && searchTerm.trim() !== '') {
      const regex = new RegExp(searchTerm.trim(), 'i');
      baseQuery.$or = [
        { title: regex }, { companyName: regex }, { description: regex },
        { tags: regex }, { qualifications: regex }, { responsibilities: regex },
      ];
    }

    // --- Non-location filters ---
    if (jobType && jobType !== 'All') baseQuery.jobType = { $in: jobType.split(',') };
    if (locationType && locationType !== 'All') baseQuery.locationType = { $in: locationType.split(',') };
    if (experienceLevel && experienceLevel !== 'All') baseQuery.experienceLevel = { $in: experienceLevel.split(',') };

    if (minSalary && Number(minSalary) > 0) {
      const salaryOr = [{ salaryMax: { $gte: Number(minSalary) } }, { salaryMin: { $gte: Number(minSalary) } }];
      if (baseQuery.$or) {
        baseQuery.$and = (baseQuery.$and || []).concat([{ $or: salaryOr }]);
      } else {
        baseQuery.$or = salaryOr;
      }
    }

    if (datePosted && datePosted !== 'all') {
      const daysMap = { '24h': 1, '1d': 1, '3d': 3, '7d': 7, '14d': 14 };
      const days = daysMap[datePosted] || 30;
      baseQuery.createdAt = { $gte: new Date(Date.now() - days * 86400000) };
    }

    const sortOptions =
      sort === 'salary' ? { salaryMax: -1 } :
      sort === 'rating' ? { companyRating: -1 } :
      { createdAt: -1 };

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(parseInt(limit, 10) || 15, 50);
    const skip = (pageNum - 1) * limitNum;

    // --- SMART LOCATION SEARCH WITH FALLBACK ---
    const locationTerm = (location || where || '').trim();

    let queryWithLoc = { ...baseQuery };
    if (locationTerm) {
      if (locationTerm.toLowerCase() === 'remote') {
        queryWithLoc.locationType = 'Remote';
      } else {
        const locRegex = new RegExp(locationTerm, 'i');
        const locCond = { $or: [{ location: locRegex }, { locationType: locRegex }] };
        queryWithLoc.$and = (queryWithLoc.$and || []).concat([locCond]);
      }
    }

    let totalJobs = await Job.countDocuments(queryWithLoc);
    let jobs = await Job.find(queryWithLoc)
      .sort(sortOptions).skip(skip).limit(limitNum)
      .populate('company', 'name logo rating reviewCount industry website perks');

    // FALLBACK 1: location given but no results → ignore location, keep keyword filters
    if (jobs.length === 0 && locationTerm) {
      totalJobs = await Job.countDocuments(baseQuery);
      jobs = await Job.find(baseQuery)
        .sort(sortOptions).skip(skip).limit(limitNum)
        .populate('company', 'name logo rating reviewCount industry website perks');
    }

    // FALLBACK 2: still nothing → return all active jobs
    if (jobs.length === 0) {
      const allActive = { status: 'active' };
      totalJobs = await Job.countDocuments(allActive);
      jobs = await Job.find(allActive)
        .sort(sortOptions).skip(skip).limit(limitNum)
        .populate('company', 'name logo rating reviewCount industry website perks');
    }

    let savedJobIds = new Set();
    if (req.user) {
      const saved = await SavedJob.find({ user: req.user._id }).select('job');
      savedJobIds = new Set(saved.map((s) => s.job.toString()));
    }

    const formattedJobs = jobs.map((job) => {
      const jobObj = job.toObject();
      jobObj.isSaved = savedJobIds.has(job._id.toString());
      return jobObj;
    });

    return res.status(200).json({
      success: true, count: formattedJobs.length, totalJobs,
      totalPages: Math.ceil(totalJobs / limitNum), currentPage: pageNum,
      jobs: formattedJobs,
    });
  } catch (error) {
    console.error('Get jobs error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
// @access  Public
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate(
      'company', 'name logo banner rating reviewCount industry website headquarters about perks employeeCount'
    );
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
    Job.findByIdAndUpdate(req.params.id, { $inc: { viewsCount: 1 } }).exec();
    const jobObj = job.toObject();
    if (req.user) {
      const saved = await SavedJob.findOne({ user: req.user._id, job: job._id });
      jobObj.isSaved = !!saved;
    } else {
      jobObj.isSaved = false;
    }
    return res.status(200).json({ success: true, job: jobObj });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new job posting
// @route   POST /api/jobs
// @access  Private (Employer only)
export const createJob = async (req, res) => {
  try {
    const {
      title, companyName, companyLogo, location, locationType, jobType, experienceLevel,
      salaryMin, salaryMax, salaryPeriod, currency, description, qualifications,
      responsibilities, benefits, screeningQuestions, urgentlyHiring, easilyApply,
      shiftAndSchedule, tags,
    } = req.body;

    if (!title || !location || !description) {
      return res.status(400).json({ success: false, message: 'Please provide job title, location, and description' });
    }

    const effectiveCompanyName = companyName || req.user.companyName || 'Featured Employer';
    let company = await Company.findOne({ name: { $regex: new RegExp(`^${effectiveCompanyName.trim()}$`, 'i') } });
    if (!company) {
      company = await Company.create({ name: effectiveCompanyName.trim(), logo: companyLogo || '', industry: 'Technology', about: `${effectiveCompanyName} is a growing company hiring talent.` });
    }

    const newJob = await Job.create({
      title, company: company._id, companyName: effectiveCompanyName,
      companyLogo: companyLogo || company.logo || '', companyRating: company.rating || 4.2,
      companyReviewCount: company.reviewCount || 10, location, locationType: locationType || 'Remote',
      jobType: jobType || 'Full-time', experienceLevel: experienceLevel || 'Mid Level',
      salaryMin: Number(salaryMin) || 0, salaryMax: Number(salaryMax) || 0,
      salaryPeriod: salaryPeriod || 'year', currency: currency || '₹', description,
      qualifications: Array.isArray(qualifications) ? qualifications : qualifications ? qualifications.split('\n').map((q) => q.trim()).filter(Boolean) : [],
      responsibilities: Array.isArray(responsibilities) ? responsibilities : responsibilities ? responsibilities.split('\n').map((r) => r.trim()).filter(Boolean) : [],
      benefits: Array.isArray(benefits) ? benefits : benefits ? benefits.split('\n').map((b) => b.trim()).filter(Boolean) : [],
      screeningQuestions: screeningQuestions || [], urgentlyHiring: Boolean(urgentlyHiring),
      easilyApply: easilyApply !== undefined ? Boolean(easilyApply) : true,
      shiftAndSchedule: shiftAndSchedule || 'Full-time, Monday to Friday',
      tags: Array.isArray(tags) ? tags : tags ? tags.split(',').map((t) => t.trim()) : [],
      postedBy: req.user._id,
    });

    return res.status(201).json({ success: true, job: newJob });
  } catch (error) {
    console.error('Create job error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update a job posting
// @route   PUT /api/jobs/:id
// @access  Private (Employer only)
export const updateJob = async (req, res) => {
  try {
    let job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
    if (job.postedBy && job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this job' });
    }
    job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    return res.status(200).json({ success: true, job });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a job posting
// @route   DELETE /api/jobs/:id
// @access  Private (Employer only)
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
    if (job.postedBy && job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this job' });
    }
    await job.deleteOne();
    return res.status(200).json({ success: true, message: 'Job deleted successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get jobs posted by current employer
// @route   GET /api/jobs/employer/my-jobs
// @access  Private (Employer only)
export const getMyPostedJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: jobs.length, jobs });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get featured popular jobs
// @route   GET /api/jobs/featured
// @access  Public
export const getFeaturedJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: 'active' })
      .sort({ companyRating: -1, applicantsCount: -1 }).limit(8)
      .populate('company', 'name logo rating reviewCount');
    return res.status(200).json({ success: true, jobs });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
