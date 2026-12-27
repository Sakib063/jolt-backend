import { Router } from 'express';
import * as admin from '../controllers/adminController.js';
import adminAuth from '../middleware/adminAuth.js';
import rateLimiter from '../middleware/rateLimiter.js';

const router = Router();

// Only wrong passwords use up attempts
const loginLimiter = rateLimiter({ minutes: 15, limit: 10, skipSuccessfulRequests: true });

router.post('/login', loginLimiter, admin.login);
router.use(adminAuth);
router.get('/stats', admin.stats);
router.get('/errors', admin.errors);
router.get('/users', admin.users);
router.get('/reviews', admin.reviews);
router.route('/reviews/:id').patch(admin.updateReview).delete(admin.removeReview);

export default router;
