import cors from 'cors';
import express from 'express';
import env from './config/env.js';
import AppError from './utils/AppError.js';
import adminRoutes from './routes/adminRoutes.js';
import authRoutes from './routes/authRoutes.js';
import downloadRoutes from './routes/downloadRoutes.js';
import healthRoutes from './routes/healthRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import userRoutes from './routes/userRoutes.js';
import errorHandler from './middleware/errorHandler.js';
import requireDB from './middleware/requireDB.js';

const app = express();

// Lets the intro site, which runs on another address, call this API
app.use(cors({ origin: env.SITE_URL }));
app.use(express.json());
app.use((req, _res, next) => {
  req.body ??= {};
  next();
});

app.use(healthRoutes);
app.use('/api', requireDB);
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/downloads', downloadRoutes);
app.use('/api/admin', adminRoutes);

app.use((_req, _res, next) => next(new AppError('Route not found', 404)));
app.use(errorHandler);

export default app;
