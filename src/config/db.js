import mongoose from 'mongoose';
import env from './env.js';
import { logError } from '../utils/logger.js';

// Stops query operators such as { "$gt": "" } being injected through request data
mongoose.set('sanitizeFilter', true);

const CONNECT_TIMEOUT_MS = 10_000;
const PING_TIMEOUT_MS = 2000;
const history = { connectedAt: null, lostAt: null, timesLost: 0 };

mongoose.connection.on('connected', () => {
  history.connectedAt = new Date();
});
mongoose.connection.on('disconnected', () => {
  history.lostAt = new Date();
  history.timesLost += 1;
  logError('database', new Error('Connection to MongoDB lost'));
});

let connecting = null;

/** Connects once and shares that connection. A failed attempt is tried again on the next call. */
export const connectDB = () => {
  connecting ??= mongoose
    .connect(env.MONGO_URI, { serverSelectionTimeoutMS: CONNECT_TIMEOUT_MS })
    .catch((err) => {
      connecting = null;
      throw err;
    });
  return connecting;
};

const ping = async () => {
  await connectDB();
  const { connection } = mongoose;
  if (connection.readyState !== mongoose.ConnectionStates.connected) return null;
  const start = performance.now();
  const timeout = new Promise((_resolve, reject) => {
    setTimeout(reject, PING_TIMEOUT_MS, new Error('Ping timed out')).unref();
  });
  await Promise.race([connection.db.command({ ping: 1 }), timeout]);
  return Math.round(performance.now() - start);
};

/** Asks the database for a reply, rather than trusting that an open connection works. */
export const checkDB = async () => {
  const responseMs = await ping().catch(() => null);
  return { status: responseMs === null ? 'down' : 'working', responseMs, ...history };
};
