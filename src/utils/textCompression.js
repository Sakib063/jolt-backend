import { brotliCompressSync, brotliDecompressSync } from 'node:zlib';

// Marks compressed values. Ordinary text never starts with this byte.
const MARKER = Buffer.from([0]);

// Text too short to shrink is kept as it is
export const compress = (text) => {
  const plain = Buffer.from(text);
  const packed = Buffer.concat([MARKER, brotliCompressSync(plain)]);
  return packed.length < plain.length ? packed : plain;
};

// Also reads text saved before compression was added
export const decompress = (data) =>
  data[0] === MARKER[0] ? brotliDecompressSync(data.subarray(1)).toString() : data.toString();
