import mongoose from 'mongoose';
import { compress, decompress } from '../utils/textCompression.js';

const toText = mongoose.Schema.Types.String.cast();
// When building JSON, Mongoose passes { type: 'Buffer', data } instead of a Buffer
const toBuffer = (value) => (Buffer.isBuffer(value) ? value : Buffer.from(value));

// A schema field that is used as text but stored compressed.
// The database cannot search inside these fields.
const compressedText = {
  type: Buffer,
  set: (value) => (value == null ? value : compress(toText(value).replaceAll('\0', '').trim())),
  get: (value) => (value == null ? value : decompress(toBuffer(value))),
};

export default compressedText;
