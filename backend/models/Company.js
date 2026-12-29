import mongoose from 'mongoose';

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide company name'],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      lowercase: true,
      trim: true,
    },
    logo: {
      type: String,
      default: '',
    },
    banner: {
      type: String,
      default: '',
    },
    website: {
      type: String,
      default: '',
    },
    industry: {
      type: String,
      required: true,
      default: 'Technology',
    },
    headquarters: {
      type: String,
      default: 'Kolkata, West Bengal',
    },
    employeeCount: {
      type: String,
      default: '1,000 - 5,000 employees',
    },
    about: {
      type: String,
      default: '',
    },
    rating: {
      type: Number,
      default: 4.2,
      min: 1,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    workLifeRating: {
      type: Number,
      default: 4.1,
    },
    payRating: {
      type: Number,
      default: 4.3,
    },
    cultureRating: {
      type: Number,
      default: 4.2,
    },
    verified: {
      type: Boolean,
      default: true,
    },
    perks: {
      type: [String],
      default: ['Health Insurance', '401(k) Matching', 'Remote Flexibility', 'Paid Time Off', 'Wellness Stipend'],
    },
    ceo: {
      name: { type: String, default: 'Leadership Team' },
      approvalRating: { type: Number, default: 88 },
    },
  },
  {
    timestamps: true,
  }
);

companySchema.pre('save', function (next) {
  if (this.name && !this.slug) {
    this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
  next();
});

export const Company = mongoose.model('Company', companySchema);
