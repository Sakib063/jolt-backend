const {
  PORT = 5000,
  MONGO_URI,
  JWT_SECRET,
  JWT_EXPIRES_IN = '7d',
  GEMINI_API_KEY,
  GEMINI_MODEL = 'gemini-3.5-flash-lite',
  YOUTUBE_API_KEY,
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
};
