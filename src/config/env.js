import { fileURLToPath } from 'node:url';

const {
  PORT = 5000,
  MONGO_URI,
  JWT_SECRET,
  JWT_EXPIRES_IN = '7d',
  GEMINI_API_KEY,
  GEMINI_MODEL = 'gemini-3.5-flash-lite',
  YOUTUBE_API_KEY,
  ADMIN_PASSWORD,
  SITE_URL = 'http://localhost:5173',
  APK_URL,
  APK_PATH = fileURLToPath(new URL('../../downloads/job-tracker.apk', import.meta.url)),
  ERROR_LOG_PATH = fileURLToPath(new URL('../../logs/error.log', import.meta.url)),
} = process.env;

if (!MONGO_URI || !JWT_SECRET) {
  throw new Error('MONGO_URI and JWT_SECRET must be set (see .env.example)');
}

export default {
  PORT,
  MONGO_URI,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  GEMINI_API_KEY,
  GEMINI_MODEL,
  YOUTUBE_API_KEY,
  ADMIN_PASSWORD,
  SITE_URL,
  APK_URL,
  APK_PATH,
  ERROR_LOG_PATH,
};
