import env from '../config/env.js';
import { track } from '../utils/serviceStatus.js';

const API_URL = 'https://www.googleapis.com/youtube/v3/search';
const TIMEOUT_MS = 10_000;
const ENTITIES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };

// YouTube returns HTML-escaped text in search results
const decode = (text) => text.replace(/&(amp|lt|gt|quot|#39);/g, (entity) => ENTITIES[entity]);

const toVideo = ({ id, snippet }) => ({
  title: decode(snippet.title),
  channel: decode(snippet.channelTitle),
  thumbnail: snippet.thumbnails?.medium?.url,
  url: `https://www.youtube.com/watch?v=${id.videoId}`,
});

const request = async (query, limit) => {
  const params = new URLSearchParams({
    part: 'snippet',
    type: 'video',
    order: 'relevance',
    safeSearch: 'strict',
    maxResults: limit,
    q: query,
  });
  const res = await fetch(`${API_URL}?${params}`, {
    headers: { 'x-goog-api-key': env.YOUTUBE_API_KEY },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`YouTube responded ${res.status}: ${await res.text()}`);
  return (await res.json()).items.map(toVideo);
};

export const searchVideos = async (query, limit) => {
  if (!env.YOUTUBE_API_KEY) throw new Error('YOUTUBE_API_KEY is not set');
  return track('youtube', () => request(query, limit));
};
