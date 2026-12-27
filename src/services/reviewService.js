import Review from '../models/Review.js';
import AppError from '../utils/AppError.js';

const PUBLIC_LIMIT = 30;

export const submitReview = async ({ name, rating, text }) => {
  await Review.create({ name, rating, text });
};

export const list = () =>
  Review.find()
    .select('name rating text createdAt')
    .sort('-createdAt')
    .limit(PUBLIC_LIMIT);

export const deleteReview = async (id) => {
  if (!(await Review.findByIdAndDelete(id))) throw new AppError('Review not found', 404);
};
