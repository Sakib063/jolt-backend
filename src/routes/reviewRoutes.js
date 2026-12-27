import { Router } from 'express';
import { create, list } from '../controllers/reviewController.js';
import rateLimiter from '../middleware/rateLimiter.js';

export default Router()
  .get('/', list)
  .post('/', rateLimiter({ minutes: 60, limit: 5 }), create);
