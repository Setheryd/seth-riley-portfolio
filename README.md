# Seth Riley Portfolio

Public portfolio for [seth-riley.com](https://www.seth-riley.com), built with Next.js and deployed on Vercel.

This branch is **Redesign C: interactive ops console**. The site is presented as a live-feeling SRE/observability console: command palette, optional terminal intro, project cards as services, sample telemetry charts, a hybrid architecture map, and featured Acceling / RIG case studies.

GitHub commit counts shown in the hero are floors from default-branch search: **2,100+ commits in 2026** and **5,000+ commits all-time**. Footnote: GitHub, default branches, as of Jan 2027. The contribution heatmap is illustrative, not a daily commit log.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
```

## Content

Site copy lives in `src/app/data.js`. Keep descriptions high-level: this is a public repository, so do not add secrets, internal hostnames or IPs, customer data, account numbers, or unverified metrics.

Telemetry charts, the error-budget burn-down, the incident timeline, and the “DEMO UI” pill are **sample/demo visuals**. They are not production metrics.

The site does not list a public email. Contact CTAs use the résumé and LinkedIn.

About/mission copy lives in `src/app/data.js` (`mission`) so it can be edited without touching layout.

Optional media can be dropped into `public/assets/`. Missing files fall back to the procedural 3D scene and the existing headshot. Do not commit secrets or private host details with those assets.

The headshot is Seth’s LinkedIn photo, exported to `public/assets/headshot.webp` and `public/assets/headshot.avif` at the source size of 800×800.

## Credits

3D assets used in the home-lab scene:

- `computer_desktop_tower_a01` from [NVIDIA SimReady Assets](https://huggingface.co/datasets/nvidia/simready-assets), CC BY 4.0. Only that asset folder was downloaded. Converted from USD with Blender, decimated, and compressed to about 304 KB.
- Circuit Board by Benny Weimer, [Poly Haven](https://polyhaven.com/a/circuit_board), CC0 1.0. Optimized to about 307 KB with 512 px textures and meshopt.
- Desk computer, satellite dish, and craft speeder by Kenney, [Space Kit](https://kenney.nl/assets/space-kit), CC0 1.0. Each optimized GLB is under 10 KB.
- Server rack, generic GPU, network switch, and CPU chip are procedural Three.js models. SimReady was checked first: it has warehouse racks, a branded workstation cart, and a branded electrical cabinet, but no server rack, GPU, network switch, or chip. Poly Pizza returned a Cloudflare challenge from this environment.

CC0 does not require attribution. The credits are listed here and in the site footer anyway. The SimReady tower is CC BY 4.0 and is credited as NVIDIA SimReady Assets (CC BY 4.0), asset `computer_desktop_tower_a01`.

## Signature reveal

The section after the hero is a full-viewport anamorphic scroll scene. Hundreds of instanced chips, board pieces, and cable segments stay fixed in space. Scrolling orbits the camera, and the name SETH RILEY lines up only near the middle of that scroll, filling about 70% of the stage. A short glint marks the lock, and the caption appears only while aligned. The next scroll beat slides compute, storage, a top-of-rack switch, and a PDU out of a rack frame, then reassembles those parts as Sentinel, Pilot, AccelingPC, and the droplet. The pinned stage stays to the right of the sidebar. Reduced motion and low-power small screens get a static fallback. Each canvas loads only when its section is near the viewport.

## Résumé placeholder

The site links to `/resume.pdf`.

**TODO (Seth):** replace `public/resume.pdf` with the current résumé PDF. The file in the repo is a placeholder until that drop-in happens.

## SEO

- Canonical host: `https://www.seth-riley.com`
- Open Graph image: `public/og-card.png`
- Sitemap: `/sitemap.xml`
- Robots: `/robots.txt`

## Design references

Adapted patterns, not pixel copies. Licenses belong to the original authors.

- [shadcn/ui Command](https://ui.shadcn.com/docs/components/command) — command palette dialog, grouping, keyboard selection (MIT). Implemented here without the cmdk package, following the same composition: input, grouped list, empty state, ⌘K.
- [Evil Charts](https://evilcharts.com) — latency/area chart language: compact panel headers, percentile-style labels, animated stroke/fill. Charts here are original SVG and labeled sample data.
- [Grafana dashboard practice](https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/best-practices/) and [Refero Styles](https://styles.refero.design) — dark observability layout: sticky chrome, panel grid, status pills, dense labels.
- [Aceternity UI Background Beams](https://ui.aceternity.com/components/background-beams) — faint structural beams/grid atmosphere behind the console.
- [React Bits](https://reactbits.dev) — Aurora-style canvas field behind the console, kinetic hero type, and `prefers-reduced-motion` fallbacks.
- [Aceternity UI Spotlight](https://ui.aceternity.com/components/spotlight) — pointer-follow spotlight on fine pointers.
- [Aceternity UI Tracing / background beams](https://ui.aceternity.com/components/background-beams) — grid beams plus scroll-reveal storytelling.
- [affectUI](https://www.affectui.com) — observability cards, health-style status, operator/session framing. No proprietary affectUI source is included.
- [beUI](https://beui.dev) — ⌘K search affordance in the top bar.
- [coss ui](https://coss.com/ui) — compact badges, buttons, and accessible control sizing.
- [CTA.gallery](https://www.cta.gallery) — primary/secondary CTA grouping in the hero and contact runbook.
- [Recordmee](https://recordmee.com) — section rhythm and screenshot-surface presentation for the website gallery.
