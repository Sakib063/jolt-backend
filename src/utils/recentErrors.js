const LIMIT = 50;
const errors = [];

// Repeats of the newest error are counted, so one outage does not push out everything else
export const remember = ({ source, message, request, time }) => {
  const [latest] = errors;
  if (latest?.source === source && latest.message === message && latest.request === request) {
    latest.count += 1;
    latest.time = time;
    return;
  }
  errors.unshift({ source, message, request, time, count: 1 });
  errors.length = Math.min(errors.length, LIMIT);
};

/** The latest errors since the server started, newest first. */
export const recentErrors = () => errors;
