import { Router } from 'express';
import * as jobs from '../controllers/jobController.js';
import auth from '../middleware/auth.js';
import rateLimiter from '../middleware/rateLimiter.js';
import skipUnlikelyPosts from '../middleware/skipUnlikelyPosts.js';

const router = Router();

// Shares the free Gemini quota fairly. Server errors do not use up a turn
const extractLimiter = rateLimiter({
  minutes: 24 * 60,
  limit: 20,
  keyGenerator: (req) => req.userId,
  skipFailedRequests: true,
  requestWasSuccessful: (_req, res) => res.statusCode < 500,
  message: { message: 'You have reached the limit of 20 posts a day. You can still fill in the form by hand.' },
});

router.use(auth);
router.route('/').get(jobs.list).post(jobs.create);
// Checked before the limit, so a post that is skipped does not use up a turn
router.post('/extract', skipUnlikelyPosts, extractLimiter, jobs.extract);
router.get('/:id/tutorials', jobs.tutorials);
router.route('/:id').get(jobs.get).patch(jobs.update).delete(jobs.remove);

export default router;
