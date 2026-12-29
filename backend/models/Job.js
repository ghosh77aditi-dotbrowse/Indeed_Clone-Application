import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
    },
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    companyLogo: {
      type: String,
      default: '',
    },
    companyRating: {
      type: Number,
      default: 4.2,
    },
    companyReviewCount: {
      type: Number,
      default: 120,
    },
    location: {
      type: String,
      required: [true, 'Job location is required'],
      trim: true,
    },
    locationType: {
      type: String,
      enum: ['Remote', 'Hybrid', 'On-site'],
      default: 'Remote',
    },
    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Contract', 'Temporary', 'Internship'],
      default: 'Full-time',
    },
    experienceLevel: {
      type: String,
      enum: ['Entry Level', 'Mid Level', 'Senior Level', 'Lead / Principal', 'Executive'],
      default: 'Mid Level',
    },
    salaryMin: {
      type: Number,
      default: 0,
    },
    salaryMax: {
      type: Number,
      default: 0,
    },
    salaryPeriod: {
      type: String,
      enum: ['year', 'month', 'hour', 'week'],
      default: 'year',
    },
    currency: {
      type: String,
      default: '₹',
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
    },
    qualifications: {
      type: [String],
      default: [],
    },
    responsibilities: {
      type: [String],
      default: [],
    },
    benefits: {
      type: [String],
      default: ['Health insurance', '401(k)', 'Paid time off', 'Flexible schedule'],
    },
    screeningQuestions: [
      {
        question: { type: String, required: true },
        required: { type: Boolean, default: true },
        expectedType: { type: String, enum: ['text', 'yes_no', 'number'], default: 'text' },
      },
    ],
    urgentlyHiring: {
      type: Boolean,
      default: false,
    },
    easilyApply: {
      type: Boolean,
      default: true,
    },
    responsiveEmployer: {
      type: Boolean,
      default: true,
    },
    hiringMultipleCandidates: {
      type: Boolean,
      default: false,
    },
    shiftAndSchedule: {
      type: String,
      default: 'Monday to Friday, 8 hour shift',
    },
    status: {
      type: String,
      enum: ['active', 'paused', 'closed'],
      default: 'active',
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    applicantsCount: {
      type: Number,
      default: 0,
    },
    viewsCount: {
      type: Number,
      default: 0,
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Add index for high performance search
jobSchema.index({ title: 'text', companyName: 'text', description: 'text', location: 'text', tags: 'text' });

export const Job = mongoose.model('Job', jobSchema);
