import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import { signToken } from '../utils/token.js';

export const register = async ({ name, phone, email, password }) => {
  const user = await User.create({ name, phone, email, password });
  return { user, token: signToken(user.id) };
};

export const login = async ({ email, password }) => {
  if (typeof email !== 'string' || typeof password !== 'string') {
    throw new AppError('Email and password are required', 400);
  }
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.checkPassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }
  return { user, token: signToken(user.id) };
};
