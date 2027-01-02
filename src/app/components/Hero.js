'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import headshot from '@/app/assets/headshot.png';
import { assetSlots, site } from '@/app/data';
import CommitStats from './CommitStats';
import { OptionalImage } from './OptionalAsset';

const LINES = [
  'Linux · containers · scheduled jobs',
  'Data platforms · APIs · observability',
  'On-prem workers · cloud services',
];

export default function Hero({ assets = {} }) {
  const [line, setLine] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const id = setInterval(() => setLine((value) => (value + 1) % LINES.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero-copy-col">
        <p className="kicker mono">Platform · Site reliability</p>
        <h1 id="hero-name" className="hero-name">
          {site.name}
        </h1>
        <p className="hero-title">{site.title}</p>
        <p className="hero-ticker mono" aria-live="polite">
          {LINES[line]}
        </p>
        <p className="seeking mono">{site.seeking}</p>
        <div className="badge-row">
          <span className="badge">Director of Data Engineering & AI Solutions</span>
        </div>
        <p className="hero-copy">
          I build and operate reliable platform infrastructure — Linux, containers, scheduled jobs,
          and cloud services — with a data and AI background that helps me keep production systems
          observable, recoverable, and useful to the business.
        </p>
        <CommitStats />
        <div className="hero-actions">
          <a href="#stack" className="btn btn-primary">
            The stack
          </a>
          <a href="#projects" className="btn btn-outline">
            View work
          </a>
          <a href={site.resumePath} className="btn btn-outline">
            Download résumé
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-stage">
        <div className="hero-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <OptionalImage
          src={assetSlots.heroRender}
          available={assets.heroRender}
          alt=""
          width={1600}
          height={2000}
          className="hero-render"
          fallback={null}
        />
        <figure className="portrait">
          <OptionalImage
            src={assetSlots.headshot}
            available={assets.headshot}
            alt="Headshot of Seth Riley, Data and Platform Engineer focused on site reliability"
            width={560}
            height={560}
            fallback={
              <Image
                src={headshot}
                alt="Headshot of Seth Riley, Data and Platform Engineer focused on site reliability"
                width={560}
                height={560}
                priority
              />
            }
          />
          <figcaption className="portrait-meta">
            <span>seth-riley.com</span>
            <span>SRE / platform</span>
          </figcaption>
        </figure>
        <aside className="hero-rail card" aria-label="Focus areas">
          <p className="mono">Now</p>
          <strong>Director of Data Engineering & AI Solutions</strong>
          <p>Data engineering · software engineering · data design · AI solutions</p>
        </aside>
      </div>
    </section>
  );
}
