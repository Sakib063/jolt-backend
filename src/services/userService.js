import User from '../models/User.js';
import AppError from '../utils/AppError.js';

const findUser = async (id) => {
  const user = await User.findById(id).select('+password');
  if (!user) throw new AppError('User not found', 404);
  return user;
};

export const getProfile = findUser;

export const updateProfile = async (id, { name, phone, email, password, currentPassword }) => {
  const user = await findUser(id);
  const details = Object.entries({ name, phone, email }).filter(([, value]) => value !== undefined);
  user.set(Object.fromEntries(details));

  // Email and password control access to the account
  if (user.isModified('email') || password !== undefined) {
    const isOwner =
      typeof currentPassword === 'string' && (await user.checkPassword(currentPassword));
    // Not 401, which means the login itself is no longer valid
    if (!isOwner) throw new AppError('Current password is incorrect', 403);
  }
  if (password !== undefined) user.password = password;
  return user.save();
};
