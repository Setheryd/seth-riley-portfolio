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
