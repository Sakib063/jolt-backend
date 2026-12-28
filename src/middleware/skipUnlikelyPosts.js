import isJobPost from '../utils/isJobPost.js';

/**
 * Answers before Gemini is used when text does not look like a job post.
 * Only runs for clients that ask with `check`, because they let the user send the post again
 * without it. App versions from before this check have no way to do that.
 */
export default (req, res, next) => {
  const { text, check } = req.body;
  if (check !== true || typeof text !== 'string' || !text.trim() || isJobPost(text)) return next();
  return res.json({ isJobPost: false });
};
