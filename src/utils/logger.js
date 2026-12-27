import { appendFileSync, mkdirSync, renameSync, statSync } from 'node:fs';
import { dirname } from 'node:path';
import env from '../config/env.js';
import { remember } from './recentErrors.js';

const MAX_FILE_BYTES = 1024 * 1024;
const MAX_MESSAGE = 500;
const MAX_DETAILS = 5000;

const SECRETS = [
  env.JWT_SECRET,
  env.GEMINI_API_KEY,
  env.YOUTUBE_API_KEY,
  env.ADMIN_PASSWORD,
].filter(Boolean);

const redact = (text) =>
  SECRETS.reduce((safe, secret) => safe.replaceAll(secret, '[hidden]'), text).replace(
    /\/\/[^/\s@]+@/g,
    '//[hidden]@',
  );

const withCauses = (err) => (err?.cause ? [err, ...withCauses(err.cause)] : [err]);

const writeToFile = (text) => {
  try {
    mkdirSync(dirname(env.ERROR_LOG_PATH), { recursive: true });
    const size = statSync(env.ERROR_LOG_PATH, { throwIfNoEntry: false })?.size ?? 0;
    if (size > MAX_FILE_BYTES) renameSync(env.ERROR_LOG_PATH, `${env.ERROR_LOG_PATH}.old`);
    appendFileSync(env.ERROR_LOG_PATH, text);
  } catch {
    // Some hosts have no writable disk. The console still has the error
  }
};

/** Records an error. `request` says which call it happened in, if any. */
export const logError = (source, err, request) => {
  const chain = withCauses(err);
  const message = redact(chain.map((e) => e?.message ?? String(e)).join(': '))
    .replace(/\s+/g, ' ')
    .slice(0, MAX_MESSAGE);
  const details = redact(chain.map((e) => e?.stack ?? String(e)).join('\nCaused by: '));
  const time = new Date().toISOString();

  const heading = [time, 'ERROR', `[${source}]`, request, message].filter(Boolean).join(' ');
  const text = `${heading}\n${details.slice(0, MAX_DETAILS)}\n`;
  console.error(text);
  writeToFile(`${text}\n`);
  remember({ source, message, request, time });
};
