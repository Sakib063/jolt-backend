import AppError from '../utils/AppError.js';

/** Builds a check that passes the bearer token to `accept`, which throws if it is not valid. */
export default (accept) => (req, _res, next) => {
  try {
    const [scheme, token] = (req.headers.authorization ?? '').split(' ');
    if (scheme !== 'Bearer') throw new Error('Missing token');
    accept(token, req);
    next();
  } catch {
    next(new AppError('Not authorized', 401));
  }
};
