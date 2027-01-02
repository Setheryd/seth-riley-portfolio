# Seth Riley Portfolio

Public portfolio for [seth-riley.com](https://www.seth-riley.com), built with Next.js and deployed on Vercel.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

Site copy lives in `src/app/data.js`. Keep descriptions high-level: this is a public repository, so do not add secrets, internal hostnames or IPs, customer data, account numbers, or unverified metrics.

## Résumé placeholder

The site links to `/resume.pdf`.

**TODO (Seth):** replace `public/resume.pdf` with the current résumé PDF. The file in the repo is a placeholder until that drop-in happens.

## SEO

- Canonical host: `https://www.seth-riley.com`
- Open Graph image: `public/og-card.png`
- Sitemap: `/sitemap.xml`
- Robots: `/robots.txt`

## Design references

This redesign is a clean engineering-minimal UI, pushed further in round 2. Patterns were adapted from:

- [Refero Styles — Vercel](https://styles.refero.design/style/f24daf3a-d43f-4dec-85a9-8ac1d5148a03): light paper canvas, Geist / Geist Mono, hairline borders
- [Refero Styles — Linear](https://styles.refero.design/style/90ce5883-bb24-4466-93f7-801cd617b0d1): dark-mode surfaces, compact density, mono metadata
- [Refero Styles — Stripe](https://styles.refero.design/style/48e5de76-05d5-4c4e-a269-c7c245b291ec): quiet contact band
- [shadcn/ui](https://ui.shadcn.com): button, badge, and card composition (MIT)
- [coss ui](https://coss.com/ui): badge, kbd-like mono labels, segmented demo tabs
- [Aceternity UI Bento Grid](https://ui.aceternity.com/components/bento-grid): uneven project grid
- [Aceternity UI Spotlight](https://ui.aceternity.com): pointer-follow spotlight wash
- [Evil Charts](https://evilcharts.com): compact bar visualization for listed skill counts
- [CTA.gallery](https://www.cta.gallery): contact call-to-action band
- [React Bits](https://reactbits.dev): animated grid / letter-shine hero treatment, adapted as a canvas field
- [beUI](https://beui.dev): magnetic-style button lift and restrained motion
- [Recordmee](https://recordmee.com): scroll-progress storytelling cue
- [affectUI](https://www.affectui.com): ops/status rail language in the hero and architecture map

Interactive demos on the page use sample data and are labeled as demos. Acceling Software case-study copy is high-level only; private repository code is not included.

The page is tailored toward Site Reliability Engineer, Platform Infrastructure work in Austin/Bastrop, TX. It names that target role in text and does not claim affiliation with any employer. Kubernetes and Terraform are marked as actively building; the k3s + Terraform + Prometheus/Grafana demo does not have a public link yet. The contact email is the address already published on the résumé in this repository.

Riley Investment Group is presented as a side venture. The public storefront is not a featured project. The home-lab section uses friendly node names only: Sentinel, Pilot, AccelingPC, and Droplet.

## Optional assets

Procedural 3D is the fallback. Drop-in files and sizes are listed in `public/assets/README.md`. Missing files fall back automatically. About and mission copy lives in `src/app/data.js`.

## Credits

3D models used in the stack section:

- “Server Rack” by vinish.dev, [source](https://vinish.dev/free-3d-models/server-room), CC BY 4.0. Used for Sentinel. Optimized with meshopt and WebP textures.
- “Graphics Card” by Mint, [source](https://mint.gg/free-3d-models/graphics-card), CC0 1.0. Used for Pilot. Optimized with meshopt and WebP textures.
- “CPU Processor Chip” by Mint, [source](https://mint.gg/free-3d-models/cpu-processor-chip), CC0 1.0. Used for AccelingPC. Optimized with meshopt and WebP textures.
- “Network Switch” by vinish.dev, [source](https://vinish.dev/free-3d-models/server-room), CC BY 4.0. Used for Droplet. Optimized with meshopt and WebP textures.
- `computer_desktop_tower_a01` from NVIDIA SimReady Assets, [source](https://huggingface.co/datasets/nvidia/simready-assets), CC BY 4.0. Used for Pilot and the anamorphic reveal. Converted from OpenUSD to GLB, decimated, and compressed.

SimReady was checked first across all 3,285 asset folders. It has no server rack, GPU, CPU/chip, or network switch. Those four motifs use the earlier free sources. Warehouse racks in SimReady are pallet racks, not server cabinets.

No suitable free silicon-wafer model was used; the CPU model covers the chip motif. No space or launch model was added, to avoid trademarked hardware. If a GLB fails to load, the scene keeps the procedural node.
