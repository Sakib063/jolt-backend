import { connectDB } from '../config/db.js';

// Hosts such as Vercel load app.js without server.js, so requests make sure of the connection
export default async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
};
