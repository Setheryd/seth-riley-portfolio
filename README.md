# Seth Riley Portfolio

Public portfolio for [seth-riley.com](https://seth-riley.com). One content layer, three switchable aesthetics: Clean, Cinematic, and Console.

## Stack

- Next.js 15 App Router, React 19, Three.js
- Vercel Web Analytics and Speed Insights
- Static share images in `public/og.jpg` and the per-theme `og-*.jpg` files

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
npm start
```

`npm run build` regenerates the icon set and the Open Graph images, then builds the site.

Open [http://localhost:3000](http://localhost:3000). Share a look with `?theme=clean`, `?theme=cinematic`, or `?theme=console`.

## Content

Copy lives in `src/app/data.js` and `src/app/cases.js`. Keep it public: no secrets, internal hostnames, PHI, vendor names, or unverified savings figures.

## Résumé

The download button serves `/resume.pdf` as `Seth-Riley-Resume.pdf`. Replace `public/resume.pdf` with the current résumé and keep that filename.

## Search Console

Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to the token from Google Search Console. The verification meta tag is rendered only when that variable is set. Redeploy after adding it.

## Domains

Canonical URLs use `https://seth-riley.com`. Vercel currently redirects the apex to `www.seth-riley.com`. Do not add an app redirect from `www` back to the apex while that Vercel redirect is in place, or the two redirects loop. To make the apex primary, change the Vercel domain setting first, then add the app redirect.

## 3D credits

NVIDIA SimReady Assets, CC BY 4.0: desktop tower, office monitor, keyboard, mouse, electrical cable, and portable power strip. Converted from USD to GLB.

Also credited in the footer: vinish.dev server rack (CC BY 4.0), Mint graphics card and CPU (CC0), Poly Haven circuit board by Benny Weimer (CC0). The exploding rack frame is procedural. The SimReady catalog has no server-rack asset.
