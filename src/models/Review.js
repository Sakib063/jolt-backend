import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
      validate: { validator: Number.isInteger, message: 'Rating must be a whole number' },
    },
    text: { type: String, required: true, trim: true, maxlength: 600 },
    // Only approved reviews are shown on the site
    approved: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

export default mongoose.model('Review', reviewSchema);
