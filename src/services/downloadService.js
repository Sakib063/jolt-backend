import { access } from 'node:fs/promises';
import env from '../config/env.js';
import DownloadCount from '../models/DownloadCount.js';

export const isApkAvailable = async () => {
  if (env.APK_URL) return true;
  try {
    await access(env.APK_PATH);
    return true;
  } catch {
    return false;
  }
};

const dayOf = (date) => date.toISOString().slice(0, 10);

export const countDownload = () =>
  DownloadCount.updateOne({ _id: dayOf(new Date()) }, { $inc: { count: 1 } }, { upsert: true });

export const downloadTotals = async () => {
  const days = await DownloadCount.find();
  return { total: days.reduce((total, day) => total + day.count, 0) };
};
