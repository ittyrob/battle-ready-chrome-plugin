/**
 * generate-icons.js
 * Generates minimal valid PNG files for the BattleReady Chrome extension.
 * Color: #6366f1 (indigo/purple)
 * Sizes: 16x16, 48x48, 128x128
 *
 * Uses only Node.js built-ins (fs, zlib, path).
 */

'use strict';

const fs   = require('fs');
const path = require('path');
const zlib = require('zlib');

// ---- PNG helpers -----------------------------------------------------------

function crc32(buf) {
  const table = crc32.table || (crc32.table = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c;
    }
    return t;
  })());
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) crc = table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBytes = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.concat([typeBytes, data]);
  const crcVal = Buffer.alloc(4);
  crcVal.writeUInt32BE(crc32(crcBuf), 0);
  return Buffer.concat([len, typeBytes, data, crcVal]);
}

function buildPNG(size, r, g, b) {
  // PNG signature
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR: width, height, bit depth 8, color type 2 (RGB), compression 0, filter 0, interlace 0
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8]  = 8; // bit depth
  ihdr[9]  = 2; // color type RGB
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  // Raw image data: for each row, filter byte (0) + RGB pixels
  const rowSize  = 1 + size * 3; // filter byte + RGB bytes
  const rawData  = Buffer.alloc(size * rowSize);
  for (let y = 0; y < size; y++) {
    const offset = y * rowSize;
    rawData[offset] = 0; // filter type None
    for (let x = 0; x < size; x++) {
      rawData[offset + 1 + x * 3]     = r;
      rawData[offset + 1 + x * 3 + 1] = g;
      rawData[offset + 1 + x * 3 + 2] = b;
    }
  }

  const compressed = zlib.deflateSync(rawData);

  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', compressed),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// ---- Write icons -----------------------------------------------------------

const iconsDir = path.join(__dirname, '..', 'public', 'icons');
fs.mkdirSync(iconsDir, { recursive: true });

// #6366f1  =>  R=99  G=102  B=241
const R = 0x63; // 99
const G = 0x66; // 102
const B = 0xf1; // 241

const sizes = [16, 48, 128];

for (const size of sizes) {
  const pngData = buildPNG(size, R, G, B);
  const outPath = path.join(iconsDir, `icon${size}.png`);
  fs.writeFileSync(outPath, pngData);
  console.log(`Written: ${outPath}  (${pngData.length} bytes)`);
}

console.log('Done. All icons generated successfully.');
