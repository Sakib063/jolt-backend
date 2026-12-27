import { Router } from 'express';
import { apk, status } from '../controllers/downloadController.js';

export default Router().get('/', status).get('/apk', apk);
