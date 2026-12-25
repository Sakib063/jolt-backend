const toResponse = (err) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') return [400, err.message];
  if (err.code === 11000) return [409, `${Object.keys(err.keyValue).join(', ')} already in use`];
  if (err.status) return [err.status, err.message];
  return [500, 'Something went wrong'];
};

// Express recognises error handlers by their four arguments
export default (err, _req, res, _next) => {
  const [status, message] = toResponse(err);
  if (status === 500) console.error(err);
  res.status(status).json({ message });
};
