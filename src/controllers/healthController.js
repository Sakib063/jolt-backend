import { fileURLToPath } from 'node:url';
import { getHealth } from '../services/healthService.js';

const PAGE = fileURLToPath(new URL('../views/health.html', import.meta.url));

export const page = (_req, res) => res.sendFile(PAGE);

export const health = async (_req, res, next) => {
  try {
    const result = await getHealth();
    res
      .status(result.status === 'down' ? 503 : 200)
      .set('Cache-Control', 'no-store')
      .json(result);
  } catch (err) {
    next(err);
  }
};
