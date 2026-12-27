import Tutorial from '../models/Tutorial.js';
import { logError } from '../utils/logger.js';
import skillKey from '../utils/skillKey.js';
import { searchVideos } from './youtubeClient.js';

const VIDEOS_PER_SKILL = 2;
// Keeps one job from using up the daily search limit
const MAX_SKILLS = 10;

const findVideos = async (key, query) => {
  const cached = await Tutorial.findOne({ skill: key });
  if (cached) return cached.videos;

  const videos = await searchVideos(query, VIDEOS_PER_SKILL);
  await Tutorial.updateOne({ skill: key }, { videos }, { upsert: true });
  return videos;
};

const suggestForSkill = async ([key, skill]) => {
  const query = `${skill} tutorial`;
  const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  try {
    return { skill, searchUrl, videos: await findVideos(key, query) };
  } catch (err) {
    // The app can still show searchUrl, for example when the daily limit is reached
    logError('youtube', err);
    return { skill, searchUrl, videos: [] };
  }
};

export const suggestTutorials = (skills) => {
  const unique = new Map();
  for (const skill of skills) {
    const key = skillKey(skill);
    if (key && !unique.has(key)) unique.set(key, skill);
  }
  return Promise.all([...unique].slice(0, MAX_SKILLS).map(suggestForSkill));
};
