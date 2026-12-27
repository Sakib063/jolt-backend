import app from './app.js';
import env from './config/env.js';
import { connectDB } from './config/db.js';
import { logError } from './utils/logger.js';

const exitWith = (source) => (err) => {
  logError(source, err);
  process.exit(1);
};

// Also covers rejected promises that nothing handled
process.on('uncaughtException', exitWith('crash'));

try {
  await connectDB(env.MONGO_URI);
  app
    .listen(env.PORT, () => console.log(`Server running on port ${env.PORT}`))
    .on('error', exitWith('startup'));
} catch (err) {
  exitWith('startup')(err);
}
