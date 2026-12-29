import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    jobTitle: {
      type: String,
      default: 'Current Employee',
    },
    location: {
      type: String,
      default: '',
    },
    pros: {
      type: String,
      required: true,
    },
    cons: {
      type: String,
      required: true,
    },
    workLifeRating: {
      type: Number,
      default: 4,
      min: 1,
      max: 5,
    },
    payRating: {
      type: Number,
      default: 4,
      min: 1,
      max: 5,
    },
    cultureRating: {
      type: Number,
      default: 4,
      min: 1,
      max: 5,
    },
    managementRating: {
      type: Number,
      default: 4,
      min: 1,
      max: 5,
    },
    isCurrentEmployee: {
      type: Boolean,
      default: true,
    },
    helpfulCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const Review = mongoose.model('Review', reviewSchema);
