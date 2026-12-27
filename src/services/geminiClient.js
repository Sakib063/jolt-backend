import env from '../config/env.js';
import AppError from '../utils/AppError.js';
import { track } from '../utils/serviceStatus.js';

const API_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const TIMEOUT_MS = 30_000;

const readText = ({ status, steps = [] }) => {
  if (status !== 'completed') throw new Error(`Gemini returned status "${status}"`);
  return steps
    .filter((step) => step.type === 'model_output')
    .flatMap((step) => step.content ?? [])
    .filter((part) => part.type === 'text')
    .map((part) => part.text)
    .join('');
};

const request = async ({ instruction, input, schema }) => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
    body: JSON.stringify({
      model: env.GEMINI_MODEL,
      system_instruction: instruction,
      input,
      response_format: { type: 'text', mime_type: 'application/json', schema },
      store: false,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Gemini responded ${res.status}: ${await res.text()}`);
  return JSON.parse(readText(await res.json()));
};

// Returns an object matching the given JSON schema
export const generateJson = async (options) => {
  if (!env.GEMINI_API_KEY) throw new AppError('Job extraction is not configured', 503);

  try {
    return await track('gemini', () => request(options));
  } catch (err) {
    throw new AppError('Could not extract job details, please try again', 502, { cause: err });
  }
};
