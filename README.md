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

This cinematic dark redesign adapts patterns from the following sources. Implementations in this repo are original CSS/React written for the portfolio, not vendored copies of paid kits.

- [React Bits](https://reactbits.dev) — Aurora background and Split Text kinetic hero lettering (MIT + Commons Clause). Used in `Starfield` and the hero name reveal.
- [Aceternity UI](https://ui.aceternity.com) — Spotlight / Tracing Beam ideas. Used as the portrait HUD frame, sticky mission nav, and experience timeline beam.
- [beUI](https://beui.dev) — Magnetic / tactile button motion. Used on primary and ghost CTAs.
- [shadcn/ui](https://ui.shadcn.com) and [coss ui](https://coss.com/ui) — Card, badge, meter, and nav patterns. Used on project cards, private/public badges, and the demo meters.
- [Recordmee](https://recordmee.com) and [Refero Styles](https://styles.refero.design) — Cinematic dark product references (Raycast-like midnight command center, hardware-gallery framing). Used for palette, telemetry labels, and section rhythm.
- [CTA.gallery](https://www.cta.gallery) — Full-bleed closing CTA. Used in the contact panel.
- [affectUI](https://www.affectui.com) — Agent observability / vitals cards. Used in the labeled sample-data ops console.
- [Evil Charts](https://evilcharts.com) — Glowing line / latency area charts. Used for the demo latency trace (sample data only).

## Credits

- NVIDIA SimReady Assets (CC BY 4.0): `computer_desktop_tower_a01`, used as the Pilot workstation model. Source: https://huggingface.co/datasets/nvidia/simready-assets
- Mint, CC0 1.0: Data Center Server Rack, Graphics Card, and CPU Processor Chip. Used because SimReady had no server rack, GPU, network switch, or chip. Poly Pizza was unreachable from this environment.
- Network switch: no suitable free model was available, so the droplet node keeps a procedural fallback when a model is absent. The current droplet slot uses the CC0 graphics card.

## Asset slots

Optional files can be dropped into `public/assets`. If a file is missing, the site keeps the procedural fallback.

| Slot | Path | Size / format |
| --- | --- | --- |
| Headshot | `public/assets/headshot.webp` | 1200×1200, WebP or PNG |
| Hero render | `public/assets/hero-render.webp` | 2400×1600, WebP |
| Hero loop | `public/assets/hero-loop.mp4` | 1920×1080, H.264, muted, under 8s |
| Topology loop | `public/assets/topology-loop.mp4` | 1920×1080, H.264, muted |
| Open Graph card | `public/assets/og-card.png` | 1200×630, PNG |
| Sentinel model | `public/assets/models/sentinel.glb` | GLB, under 2 MB |
| Pilot model | `public/assets/models/pilot.glb` | GLB, under 2 MB |
| AccelingPC model | `public/assets/models/acceling-pc.glb` | GLB, under 2 MB |
| Droplet model | `public/assets/models/droplet.glb` | GLB, under 2 MB |

Mission and about copy lives in `src/app/data.js` so later LinkedIn notes can replace it without touching layout code.

## Acceling platform case studies

The Acceling section is a public, sanitized write-up of director-led team delivery. Seth is team lead for the platform repositories, with 3,500+ of his own commits and oversight of implementations teammates committed. Studies use led, directed, owned, and architected. Where a teammate committed the base, the study says he directed the team that built it. Vendor names, internal paths, hostnames, PHI, and unverified savings figures are omitted.

## Round 2 component map

- React Bits Aurora / Split Text: `Starfield` nebula + hero letter reveal
- Aceternity Spotlight / Tracing Beam: `CursorFX` spotlight, portrait orbit, experience beam
- beUI magnetic/tactile buttons: CTA hover lift and glow
- shadcn / coss ui: cards, badges, meters, nav
- Recordmee / Refero: cinematic command-center palette
- CTA.gallery: contact panel
- affectUI observability cards: ops demo and Acceling architecture focus panel
- Evil Charts: demo latency trace and illustrative commit heatmap styling
- Custom WebGL nebula shader in `Starfield` (original, not a vendored kit)
