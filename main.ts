// news-image-20261128 — make.fun entry (Node 22, standard library only).
// The entry is the image in this repository: copy entry.png to the grader's
// output directory. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, openSync, readSync, closeSync, fstatSync } from 'node:fs';
import { join } from 'node:path';

const IMAGE = new URL('./entry.png', import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The grader supplies a writable /output; creating it is a no-op there and
// keeps a local run working when the directory was not made first. The copy
// is byte-for-byte, so both graded runs write identical bytes.
mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(IMAGE, join(OUT_DIR, 'entry.png'));

// Report on stderr if the image would trip the gate's size limits, so a
// local run shows the problem before submission. The gate itself still
// decides; this program copies the file either way.
const limits = { maxBytes: 1048576, maxWidth: 1024, maxHeight: 1024 };
const problems = gateProblems(IMAGE, limits);
for (const p of problems) console.error(p);

/** Each gate size limit the image at `file` breaks, one line each; none when it is within them. */
function gateProblems(file: URL, { maxBytes, maxWidth, maxHeight }: { maxBytes: number; maxWidth: number; maxHeight: number }): string[] {
  const fd = openSync(file, 'r');
  let bytes: number;
  let head: Buffer;
  try {
    bytes = fstatSync(fd).size;
    head = Buffer.alloc(Math.min(bytes, 4 * 1024 * 1024));
    head = head.subarray(0, readSync(fd, head, 0, head.length, 0));
  } finally {
    closeSync(fd);
  }
  const problems: string[] = [];
  if (bytes > maxBytes) problems.push(`entry.png is ${bytes.toLocaleString('en-US')} bytes (max ${maxBytes.toLocaleString('en-US')})`);
  const size = imageSize(head);
  if (size === null) {
    problems.push('entry.png is neither a PNG nor a JPEG whose size can be read');
  } else if (size.width > maxWidth || size.height > maxHeight) {
    problems.push(`entry.png is ${size.width}x${size.height} pixels (max ${maxWidth}x${maxHeight})`);
  }
  return problems;
}

/** Width and height in pixels from a PNG IHDR or a JPEG frame header, or null when the bytes are neither. */
function imageSize(b: Uint8Array): { width: number; height: number } | null {
  const u16 = (at: number): number => (b[at]! << 8) | b[at + 1]!;
  const u32 = (at: number): number => ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && pngMagic.every((v, i) => b[i] === v) && String.fromCharCode(...b.subarray(12, 16)) === 'IHDR') {
    return { width: u32(16), height: u32(20) };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  // Walk JPEG segments to the first frame header (SOF0–SOF15, skipping DHT, JPG and DAC).
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) at += 1;
    else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) at += 2;
    else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) return null;
    else at += 2 + u16(at + 2);
  }
  return null;
}
