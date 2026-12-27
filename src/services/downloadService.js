import { access } from 'node:fs/promises';
import env from '../config/env.js';
import DownloadCount from '../models/DownloadCount.js';

export const isApkAvailable = () =>
  access(env.APK_PATH).then(
    () => true,
    () => false
  );

const dayOf = (date) => date.toISOString().slice(0, 10);

export const countDownload = () =>
  DownloadCount.updateOne({ _id: dayOf(new Date()) }, { $inc: { count: 1 } }, { upsert: true });

export const downloadTotals = async () => {
  const weekStart = dayOf(new Date(Date.now() - 6 * 24 * 60 * 60 * 1000));
  const days = await DownloadCount.find();
  const sum = (list) => list.reduce((total, day) => total + day.count, 0);
  return { total: sum(days), lastWeek: sum(days.filter((day) => day.id >= weekStart)) };
};
