import Review from '../models/Review.js';
import AppError from '../utils/AppError.js';

const PUBLIC_LIMIT = 30;
const ADMIN_LIMIT = 200;

export const submitReview = async ({ name, rating, text }) => {
  await Review.create({ name, rating, text });
};

export const listApproved = () =>
  Review.find({ approved: true })
    .select('name rating text createdAt')
    .sort('-createdAt')
    .limit(PUBLIC_LIMIT);

// Reviews waiting for approval come first
export const listAll = () => Review.find().sort('approved -createdAt').limit(ADMIN_LIMIT);

export const setApproved = async (id, approved) => {
  if (typeof approved !== 'boolean') throw new AppError('approved must be true or false', 400);
  const review = await Review.findByIdAndUpdate(id, { approved }, { returnDocument: 'after' });
  if (!review) throw new AppError('Review not found', 404);
  return review;
};

export const deleteReview = async (id) => {
  if (!(await Review.findByIdAndDelete(id))) throw new AppError('Review not found', 404);
};
