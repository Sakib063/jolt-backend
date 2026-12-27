import { createHash, timingSafeEqual } from 'node:crypto';
import env from '../config/env.js';
import Job from '../models/Job.js';
import Review from '../models/Review.js';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import { signAdminToken } from '../utils/token.js';
import { downloadTotals } from './downloadService.js';

const USER_LIMIT = 200;

const hash = (value) => createHash('sha256').update(value).digest();

export const login = ({ password }) => {
  if (!env.ADMIN_PASSWORD) throw new AppError('The admin panel is not set up', 503);
  if (typeof password !== 'string' || !timingSafeEqual(hash(password), hash(env.ADMIN_PASSWORD))) {
    throw new AppError('Wrong password', 401);
  }
  return { token: signAdminToken() };
};

export const getStats = async () => {
  const [downloads, users, reviews, pendingReviews] = await Promise.all([
    downloadTotals(),
    User.countDocuments(),
    Review.countDocuments(),
    Review.countDocuments({ approved: false }),
  ]);
  return { downloads, users, reviews, pendingReviews };
};

// The newest users, with how many jobs each has saved but not what they are
export const listUsers = async () => {
  const users = await User.find().select('name email createdAt').sort('-createdAt').limit(USER_LIMIT);
  const counts = await Job.aggregate([
    { $match: { user: { $in: users.map((user) => user._id) } } },
    { $group: { _id: '$user', count: { $sum: 1 } } },
  ]);
  const jobsOf = new Map(counts.map(({ _id, count }) => [String(_id), count]));
  return users.map((user) => ({ ...user.toJSON(), jobs: jobsOf.get(user.id) ?? 0 }));
};
