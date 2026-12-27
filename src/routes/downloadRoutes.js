import { Router } from 'express';
import { apk } from '../controllers/downloadController.js';

export default Router().get('/apk', apk);
