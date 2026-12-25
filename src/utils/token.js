import jwt from 'jsonwebtoken';
import env from '../config/env.js';

export const signToken = (userId) =>
  jwt.sign({}, env.JWT_SECRET, { subject: String(userId), expiresIn: env.JWT_EXPIRES_IN });

export const verifyToken = (token) => jwt.verify(token, env.JWT_SECRET).sub;
