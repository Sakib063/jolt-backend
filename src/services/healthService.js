import { checkDB } from '../config/db.js';
import env from '../config/env.js';
import { serviceStatus } from '../utils/serviceStatus.js';

const BYTES_PER_MB = 1024 * 1024;

const overall = (database, services) => {
  if (database.status === 'down') return 'down';
  return services.some(({ status }) => status === 'failing') ? 'degraded' : 'ok';
};

export const getHealth = async () => {
  const database = await checkDB();
  // Based on the last real call, because test calls would use up the free quotas
  const gemini = serviceStatus('gemini', env.GEMINI_API_KEY);
  const youtube = serviceStatus('youtube', env.YOUTUBE_API_KEY);
  return {
    status: overall(database, [gemini, youtube]),
    app: {
      uptimeSeconds: Math.round(process.uptime()),
      memoryMb: Math.round(process.memoryUsage().rss / BYTES_PER_MB),
    },
    database,
    gemini,
    youtube,
  };
};
