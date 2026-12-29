import { Company } from '../models/Company.js';
import { Review } from '../models/Review.js';
import { Job } from '../models/Job.js';

// @desc    Get all companies with search & filters
// @route   GET /api/companies
// @access  Public
export const getCompanies = async (req, res) => {
  try {
    const { q, industry, sort } = req.query;
    const query = {};

    if (q) {
      query.name = { $regex: q, $options: 'i' };
    }
    if (industry && industry !== 'All') {
      query.industry = industry;
    }

    let sortOption = { rating: -1, reviewCount: -1 };
    if (sort === 'reviews') sortOption = { reviewCount: -1 };
    if (sort === 'name') sortOption = { name: 1 };

    const companies = await Company.find(query).sort(sortOption);
    return res.status(200).json({ success: true, count: companies.length, companies });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single company profile by ID or Slug with reviews and open jobs
// @route   GET /api/companies/:id
// @access  Public
export const getCompanyById = async (req, res) => {
  try {
    const isObjectId = req.params.id.match(/^[0-9a-fA-F]{24}$/);
    const query = isObjectId ? { _id: req.params.id } : { slug: req.params.id };

    const company = await Company.findOne(query);
    if (!company) {
      return res.status(404).json({ success: false, message: 'Company not found' });
    }

    // Fetch reviews
    const reviews = await Review.find({ company: company._id })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    // Fetch open jobs
    const jobs = await Job.find({ company: company._id, status: 'active' }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      company,
      reviews,
      jobs,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add a review for a company
// @route   POST /api/companies/:id/reviews
// @access  Private (Seeker)
export const addCompanyReview = async (req, res) => {
  try {
    const { rating, title, jobTitle, location, pros, cons, workLifeRating, payRating, cultureRating } = req.body;

    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ success: false, message: 'Company not found' });
    }

    const review = await Review.create({
      company: company._id,
      user: req.user._id,
      rating: Number(rating) || 5,
      title,
      jobTitle: jobTitle || 'Employee',
      location: location || 'Remote',
      pros,
      cons,
      workLifeRating: Number(workLifeRating) || Number(rating) || 4,
      payRating: Number(payRating) || Number(rating) || 4,
      cultureRating: Number(cultureRating) || Number(rating) || 4,
    });

    // Update company aggregate rating
    const allReviews = await Review.find({ company: company._id });
    const avgRating = (allReviews.reduce((acc, item) => acc + item.rating, 0) / allReviews.length).toFixed(1);
    const avgWorkLife = (allReviews.reduce((acc, item) => acc + (item.workLifeRating || item.rating), 0) / allReviews.length).toFixed(1);
    const avgPay = (allReviews.reduce((acc, item) => acc + (item.payRating || item.rating), 0) / allReviews.length).toFixed(1);
    const avgCulture = (allReviews.reduce((acc, item) => acc + (item.cultureRating || item.rating), 0) / allReviews.length).toFixed(1);

    company.rating = parseFloat(avgRating);
    company.reviewCount = allReviews.length;
    company.workLifeRating = parseFloat(avgWorkLife);
    company.payRating = parseFloat(avgPay);
    company.cultureRating = parseFloat(avgCulture);
    await company.save();

    return res.status(201).json({
      success: true,
      message: 'Review posted successfully',
      review,
      company,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
