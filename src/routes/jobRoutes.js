import { Router } from 'express';
import * as jobs from '../controllers/jobController.js';
import auth from '../middleware/auth.js';

const router = Router();

router.use(auth);
router.route('/').get(jobs.list).post(jobs.create);
router.post('/extract', jobs.extract);
router.get('/:id/tutorials', jobs.tutorials);
router.route('/:id').get(jobs.get).patch(jobs.update).delete(jobs.remove);

export default router;
