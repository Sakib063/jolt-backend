import { Router } from 'express';
import { getMe, updateMe } from '../controllers/userController.js';
import auth from '../middleware/auth.js';

const router = Router();

router.use(auth);
router.route('/me').get(getMe).patch(updateMe);

export default router;
