import { Router } from 'express';
import { health, page } from '../controllers/healthController.js';

export default Router().get('/health', page).get('/api/health', health);
