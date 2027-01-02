import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const themes = {
  clean: { bg: "#f7f4ee", fg: "#171717", muted: "#3f3f3f", accent: "#1f6b32", chip: "#e7e1d6" },
  cinematic: { bg: "#070b12", fg: "#f4f7fb", muted: "#c5d0dc", accent: "#7ee0d6", chip: "#15202c" },
  console: { bg: "#07110f", fg: "#e7fff8", muted: "#b7d4cc", accent: "#5eead4", chip: "#10211c" },
};

function card(theme, width, height) {
  const t = themes[theme];
  const fragments = Array.from({ length: 18 }, (_, i) => {
    const x = 40 + ((i * 97) % (width - 80));
    const y = 36 + ((i * 53) % (height - 72));
    const w = 18 + (i % 4) * 8;
    const h = 8 + (i % 3) * 5;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${t.accent}" opacity="0.28" transform="rotate(${(i * 17) % 40 - 20} ${x} ${y})"/>`;
  }).join("");
  return `<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="${t.bg}"/>
  ${fragments}
  <rect x="318" y="78" width="564" height="474" rx="28" fill="${t.bg}"/>
  <rect x="548" y="118" width="104" height="104" rx="24" fill="${t.chip}"/>
  <text x="600" y="188" text-anchor="middle" font-family="Inter, Liberation Sans, sans-serif" font-size="46" font-weight="700" fill="${t.fg}">SR</text>
  <text x="600" y="292" text-anchor="middle" font-family="Inter, Liberation Sans, sans-serif" font-size="64" font-weight="700" fill="${t.fg}">Seth Riley</text>
  <text x="600" y="352" text-anchor="middle" font-family="Inter, Liberation Sans, sans-serif" font-size="28" font-weight="600" fill="${t.accent}">Director of Data Engineering</text>
  <text x="600" y="392" text-anchor="middle" font-family="Inter, Liberation Sans, sans-serif" font-size="28" font-weight="600" fill="${t.accent}">&amp; AI Solutions</text>
  <text x="600" y="456" text-anchor="middle" font-family="Inter, Liberation Sans, sans-serif" font-size="22" fill="${t.muted}">SRE and platform infrastructure</text>
</svg>`;
}

async function jpegUnder(svg, limit = 300 * 1024) {
  for (const quality of [82, 74, 66, 58, 50]) {
    const buffer = await sharp(Buffer.from(svg)).jpeg({ quality, mozjpeg: true }).toBuffer();
    if (buffer.length <= limit) return buffer;
  }
  return sharp(Buffer.from(svg)).jpeg({ quality: 42, mozjpeg: true }).toBuffer();
}

await mkdir("public", { recursive: true });
const jobs = [
  ["clean", "og", 1200, 630],
  ["clean", "og-clean", 1200, 630],
  ["cinematic", "og-cinematic", 1200, 630],
  ["console", "og-console", 1200, 630],
  ["clean", "og-linkedin", 1200, 627],
];

for (const [theme, name, width, height] of jobs) {
  const svg = card(theme, width, height);
  const jpg = await jpegUnder(svg);
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  await writeFile(`public/${name}.jpg`, jpg);
  if (name === "og") await writeFile("public/og.png", png);
  console.log(name, "jpg", jpg.length, "png", png.length);
}
