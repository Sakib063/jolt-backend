import AppError from '../utils/AppError.js';
import { verifyToken } from '../utils/token.js';

export default (req, _res, next) => {
  try {
    const [scheme, token] = (req.headers.authorization ?? '').split(' ');
    if (scheme !== 'Bearer') throw new Error('Missing token');
    req.userId = verifyToken(token);
    next();
  } catch {
    next(new AppError('Not authorized', 401));
  }
};
