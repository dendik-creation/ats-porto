import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function publicImageSize(path: string) {
  if (!/^\/(?:[\w-]+\/)*[\w-]+\.webp$/.test(path)) return;

  // Public assets are copied as-is. Read the dimensions without decoding them.
  const image = readFileSync(join('public', path));
  const format = image.toString('ascii', 12, 16);
  switch (format) {
    case 'VP8X':
      return { width: image.readUIntLE(24, 3) + 1, height: image.readUIntLE(27, 3) + 1 };
    case 'VP8L': {
      const dimensions = image.readUInt32LE(21);
      return { width: (dimensions & 0x3fff) + 1, height: ((dimensions >>> 14) & 0x3fff) + 1 };
    }
    case 'VP8 ':
      return { width: image.readUInt16LE(26) & 0x3fff, height: image.readUInt16LE(28) & 0x3fff };
  }
}
