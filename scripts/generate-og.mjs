import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const themes = {
  clean: { bg: "#f7f4ee", fg: "#171717", muted: "#3f3f3f", accent: "#1f6b32", chip: "#e7e1d6", ring: "#ffffff" },
  cinematic: { bg: "#070b12", fg: "#f4f7fb", muted: "#c5d0dc", accent: "#7ee0d6", chip: "#15202c", ring: "#7ee0d6" },
  console: { bg: "#07110f", fg: "#e7fff8", muted: "#b7d4cc", accent: "#5eead4", chip: "#10211c", ring: "#5eead4" },
};

function fragments(theme, width, height) {
  const t = themes[theme];
  return Array.from({ length: 22 }, (_, i) => {
    const x = 24 + ((i * 113) % (width - 70));
    const y = 18 + ((i * 71) % (height - 50));
    const w = 16 + (i % 5) * 10;
    const h = 7 + (i % 3) * 6;
    const kind = i % 3;
    if (kind === 0) {
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${t.accent}" opacity="0.22" transform="rotate(${(i * 19) % 36 - 18} ${x} ${y})"/>`;
    }
    if (kind === 1) {
      return `<rect x="${x}" y="${y}" width="${h + 8}" height="${h + 8}" rx="2" fill="${t.chip}" stroke="${t.accent}" stroke-opacity="0.35" opacity="0.7"/>`;
    }
    return `<circle cx="${x}" cy="${y}" r="${3 + (i % 3)}" fill="${t.accent}" opacity="0.35"/>`;
  }).join("");
}

function background(theme, width, height) {
  const t = themes[theme];
  return `<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <rect width="${width}" height="${height}" fill="${t.bg}"/>
  ${fragments(theme, width, height)}
</svg>`;
}

function copy(theme, width, height) {
  const t = themes[theme];
  const safeLeft = Math.round((width - height) / 2);
  const textX = safeLeft + 292;
  return `<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <rect x="${textX}" y="168" width="54" height="54" rx="14" fill="${t.chip}"/>
  <text x="${textX + 27}" y="204" text-anchor="middle" font-family="Inter, Liberation Sans, sans-serif" font-size="22" font-weight="700" fill="${t.fg}">SR</text>
  <text x="${textX}" y="268" font-family="Inter, Liberation Sans, sans-serif" font-size="52" font-weight="700" fill="${t.fg}">Seth Riley</text>
  <text x="${textX}" y="312" font-family="Inter, Liberation Sans, sans-serif" font-size="22" font-weight="600" fill="${t.accent}">Director of Data Engineering</text>
  <text x="${textX}" y="342" font-family="Inter, Liberation Sans, sans-serif" font-size="22" font-weight="600" fill="${t.accent}">&amp; AI Solutions</text>
  <text x="${textX}" y="392" font-family="Inter, Liberation Sans, sans-serif" font-size="20" fill="${t.muted}">Platform · SRE · Data</text>
  <text x="${textX}" y="432" font-family="Inter, Liberation Sans, sans-serif" font-size="20" font-weight="600" fill="${t.fg}">5,000+ commits · 2,100+ in 2026</text>
</svg>`;
}

async function portrait() {
  const size = 248;
  const face = await sharp("public/assets/headshot.webp")
    .resize(size, size, { fit: "cover", position: "attention" })
    .png()
    .toBuffer();
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`
  );
  return sharp(face).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
}

async function render(theme, width, height, face) {
  const safeLeft = Math.round((width - height) / 2);
  const ring = themes[theme].ring;
  const ringSvg = Buffer.from(
    `<svg width="264" height="264"><circle cx="132" cy="132" r="128" fill="none" stroke="${ring}" stroke-width="6"/></svg>`
  );
  return sharp(Buffer.from(background(theme, width, height)))
    .composite([
      { input: ringSvg, left: safeLeft + 18, top: 176 },
      { input: face, left: safeLeft + 26, top: 184 },
      { input: Buffer.from(copy(theme, width, height)), left: 0, top: 0 },
    ])
    .png()
    .toBuffer();
}

async function jpegUnder(png, limit = 300 * 1024) {
  for (const quality of [84, 76, 68, 60, 52]) {
    const buffer = await sharp(png).jpeg({ quality, mozjpeg: true }).toBuffer();
    if (buffer.length <= limit) return buffer;
  }
  return sharp(png).jpeg({ quality: 44, mozjpeg: true }).toBuffer();
}

await mkdir("public", { recursive: true });
const face = await portrait();
const jobs = [
  ["clean", "og", 1200, 630],
  ["clean", "og-clean", 1200, 630],
  ["cinematic", "og-cinematic", 1200, 630],
  ["console", "og-console", 1200, 630],
  ["clean", "og-linkedin", 1200, 627],
];

for (const [theme, name, width, height] of jobs) {
  const png = await render(theme, width, height, face);
  const jpg = await jpegUnder(png);
  await writeFile(`public/${name}.jpg`, jpg);
  if (name === "og") await writeFile("public/og.png", await sharp(png).png({ compressionLevel: 9 }).toBuffer());
  console.log(name, "jpg", jpg.length);
}
