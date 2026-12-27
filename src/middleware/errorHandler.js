import { logError } from '../utils/logger.js';

const toResponse = (err) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') return [400, err.message];
  if (err.code === 11000) return [409, `${Object.keys(err.keyValue).join(', ')} already in use`];
  if (err.status) return [err.status, err.message];
  return [500, 'Something went wrong'];
};

// Express recognises error handlers by their four arguments
export default (err, req, res, _next) => {
  const [status, message] = toResponse(err);
  // 4xx answers are the caller's mistakes, such as a wrong password, so they are not logged.
  // The query and body are left out because they can hold personal details
  if (status >= 500) logError('request', err, `${req.method} ${req.originalUrl.split('?')[0]} ${status}`);
  res.status(status).json({ message });
};
