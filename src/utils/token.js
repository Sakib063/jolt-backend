import jwt from 'jsonwebtoken';
import env from '../config/env.js';

const ADMIN = 'admin';

export const signToken = (userId) =>
  jwt.sign({}, env.JWT_SECRET, { subject: String(userId), expiresIn: env.JWT_EXPIRES_IN });

export const verifyToken = (token) => {
  const { sub, aud } = jwt.verify(token, env.JWT_SECRET);
  if (aud === ADMIN) throw new Error('Not a user token');
  return sub;
};

export const signAdminToken = () =>
  jwt.sign({}, env.JWT_SECRET, { audience: ADMIN, expiresIn: '8h' });

export const verifyAdminToken = (token) => jwt.verify(token, env.JWT_SECRET, { audience: ADMIN });
