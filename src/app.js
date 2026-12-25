import express from 'express';
import AppError from './utils/AppError.js';
import authRoutes from './routes/authRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import userRoutes from './routes/userRoutes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(express.json());
app.use((req, _res, next) => {
  req.body ??= {};
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/users', userRoutes);

app.use((_req, _res, next) => next(new AppError('Route not found', 404)));
app.use(errorHandler);

export default app;
