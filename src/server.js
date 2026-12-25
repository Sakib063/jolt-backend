import app from './app.js';
import env from './config/env.js';
import { connectDB } from './config/db.js';

try {
  await connectDB(env.MONGO_URI);
  app.listen(env.PORT, () => console.log(`Server running on port ${env.PORT}`));
} catch (err) {
  console.error('Failed to start server:', err.message);
  process.exit(1);
}
