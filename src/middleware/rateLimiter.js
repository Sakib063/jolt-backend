import { rateLimit } from 'express-rate-limit';

// Limits how often one IP address can call a route
export default ({ minutes, limit, ...options }) =>
  rateLimit({
    windowMs: minutes * 60 * 1000,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many attempts, please try again later' },
    ...options,
  });
