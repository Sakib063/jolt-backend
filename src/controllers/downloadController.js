import env from '../config/env.js';
import { countDownload } from '../services/downloadService.js';

// Resumed downloads ask for a later part of the file and are not counted again
const isNewDownload = (req) =>
  req.method === 'GET' && /^bytes=0-/.test(req.headers.range ?? 'bytes=0-');

export const apk = async (req, res, next) => {
  try {
    if (isNewDownload(req)) await countDownload();
    res.redirect(env.APK_URL);
  } catch (err) {
    next(err);
  }
};
