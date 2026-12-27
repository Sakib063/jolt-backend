import { Router } from 'express';
import { ipKeyGenerator } from 'express-rate-limit';
import { login, register } from '../controllers/authController.js';
import rateLimiter from '../middleware/rateLimiter.js';

// Counts wrong passwords per account and connection, because phones on the same
// mobile network can share one IP address
const loginLimiter = rateLimiter({
  minutes: 15,
  limit: 10,
  skipSuccessfulRequests: true,
  keyGenerator: (req) =>
    `${ipKeyGenerator(req.ip)} ${String(req.body.email).trim().toLowerCase()}`,
});

export default Router().post('/register', register).post('/login', loginLimiter, login);
