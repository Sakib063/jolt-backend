import env from '../config/env.js';
import { countDownload, isApkAvailable } from '../services/downloadService.js';
import AppError from '../utils/AppError.js';

export const status = async (_req, res, next) => {
  try {
    res.json({ available: await isApkAvailable() });
  } catch (err) {
    next(err);
  }
};

// Resumed downloads ask for a later part of the file and are not counted again
const isNewDownload = (req) =>
  req.method === 'GET' && /^bytes=0-/.test(req.headers.range ?? 'bytes=0-');

export const apk = async (req, res, next) => {
  try {
    if (!(await isApkAvailable())) throw new AppError('The app is not available yet', 404);
    if (isNewDownload(req)) await countDownload();
    if (env.APK_URL) return res.redirect(env.APK_URL);
    res.type('application/vnd.android.package-archive');
    res.download(env.APK_PATH, 'jolt.apk', (err) => {
      if (err && !res.headersSent) next(err);
    });
  } catch (err) {
    next(err);
  }
};
