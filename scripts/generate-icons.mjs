import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const light = `<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#f4f1ea"/>
  <path fill="#171717" d="M14 18.5c0-3.2 2.6-5.5 7.4-5.5 4.2 0 7 1.8 7.8 4.8l-4.3 1.3c-.4-1.6-1.6-2.4-3.5-2.4-1.8 0-2.9.8-2.9 2.1 0 1.2.8 1.8 3.4 2.5l2.3.6c4.3 1.1 6.3 3.2 6.3 6.8 0 3.8-3.1 6.3-8.1 6.3-4.6 0-7.6-2.1-8.4-5.6l4.4-1.2c.5 1.9 1.9 2.9 4.1 2.9 2.1 0 3.3-.9 3.3-2.3 0-1.3-.9-2-3.6-2.7l-2.2-.6C15.8 24.4 14 22.2 14 18.5z"/>
  <path fill="#171717" d="M34.2 13.4h8.3c5.1 0 8.1 2.7 8.1 7.1 0 3.1-1.6 5.4-4.3 6.4L51.8 35h-5.2l-4.7-7.4h-3.1V35h-4.6V13.4zm4.6 3.8v6.8h3.4c2.2 0 3.5-1.2 3.5-3.4s-1.3-3.4-3.5-3.4h-3.4z"/>
</svg>`;

const maskable = `<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#10151c"/>
  <g transform="translate(8 8) scale(0.75)">
    <path fill="#f4f7f6" d="M14 18.5c0-3.2 2.6-5.5 7.4-5.5 4.2 0 7 1.8 7.8 4.8l-4.3 1.3c-.4-1.6-1.6-2.4-3.5-2.4-1.8 0-2.9.8-2.9 2.1 0 1.2.8 1.8 3.4 2.5l2.3.6c4.3 1.1 6.3 3.2 6.3 6.8 0 3.8-3.1 6.3-8.1 6.3-4.6 0-7.6-2.1-8.4-5.6l4.4-1.2c.5 1.9 1.9 2.9 4.1 2.9 2.1 0 3.3-.9 3.3-2.3 0-1.3-.9-2-3.6-2.7l-2.2-.6C15.8 24.4 14 22.2 14 18.5z"/>
    <path fill="#f4f7f6" d="M34.2 13.4h8.3c5.1 0 8.1 2.7 8.1 7.1 0 3.1-1.6 5.4-4.3 6.4L51.8 35h-5.2l-4.7-7.4h-3.1V35h-4.6V13.4zm4.6 3.8v6.8h3.4c2.2 0 3.5-1.2 3.5-3.4s-1.3-3.4-3.5-3.4h-3.4z"/>
  </g>
</svg>`;

async function png(svg, size) {
  return sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
}

function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + images.length * 16;
  for (const image of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(image.size === 256 ? 0 : image.size, 0);
    entry.writeUInt8(image.size === 256 ? 0 : image.size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(image.buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += image.buffer.length;
  }
  return Buffer.concat([header, ...entries, ...images.map((image) => image.buffer)]);
}

await mkdir("public/icons", { recursive: true });
const sizes = [16, 32, 48, 180, 192, 512];
const rendered = {};
for (const size of sizes) rendered[size] = await png(light, size);

await writeFile("src/app/favicon.ico", ico([16, 32, 48].map((size) => ({ size, buffer: rendered[size] }))));
await writeFile("src/app/apple-icon.png", rendered[180]);
await writeFile("public/icons/icon-192.png", rendered[192]);
await writeFile("public/icons/icon-512.png", rendered[512]);
await writeFile("public/icons/icon-512-maskable.png", await png(maskable, 512));
await writeFile("public/icons/apple-touch-icon.png", rendered[180]);
console.log("icons written");
