'use client';

import { useEffect, useMemo, useState } from 'react';
import { site } from '@/app/data';
import usePrefersReducedMotion from '@/app/hooks/usePrefersReducedMotion';
import Sparkline from './Sparkline';
import CommitStats from './CommitStats';

const LINES = [
  { prompt: true, text: 'whoami' },
  { prompt: false, text: 'seth-riley' },
  { prompt: true, text: 'cat role.txt' },
  { prompt: false, text: 'Data & Platform Engineer / Site Reliability' },
  { prompt: true, text: 'echo $RELOCATION' },
  { prompt: false, text: 'Open to relocation: Austin, TX' },
];

const SAMPLE = {
  latency: [18, 22, 19, 27, 24, 21, 29, 26, 23, 31, 25, 22],
  uptime: [42, 44, 43, 45, 46, 44, 47, 46, 48, 47, 49, 48],
  throughput: [12, 16, 14, 19, 18, 22, 20, 24, 21, 26, 23, 27],
};

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const [visibleCount, setVisibleCount] = useState(reduced ? LINES.length : 0);
  const fullText = useMemo(
    () => LINES.map((line) => `${line.prompt ? 'seth@ops:~$ ' : ''}${line.text}`).join('\n'),
    []
  );

  useEffect(() => {
    if (reduced) {
      setVisibleCount(LINES.length);
      return undefined;
    }
    setVisibleCount(0);
    const timer = window.setInterval(() => {
      setVisibleCount((count) => {
        if (count >= LINES.length) {
          window.clearInterval(timer);
          return count;
        }
        return count + 1;
      });
    }, 280);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <section id="overview" className="hero-grid" aria-labelledby="hero-name">
      <div className="panel hero-copy">
        <p className="kicker">Operator session</p>
        <h1 id="hero-name" className={reduced ? undefined : 'kinetic-name'}>
          {site.name}
        </h1>
        <p className="hero-role">{site.title}</p>
        <p className="badge">{site.seeking}</p>
        <p className="section-copy">{site.summary}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#contact">
            Contact / résumé
          </a>
          <a className="btn" href="#sre">
            SRE in practice
          </a>
          <a className="btn" href="#homelab">
            Home lab
          </a>
          <a className="btn" href={site.resumePath} download>
            Download résumé
          </a>
          <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-side" style={{ display: 'grid', gap: '1rem' }}>
        <div className="panel operator-card">
          <picture>
            <source srcSet="/assets/headshot.avif" type="image/avif" />
            <img
              src="/assets/headshot.webp"
              alt="Seth Riley"
              width={88}
              height={88}
            />
          </picture>
          <div>
            <p className="kicker">On call identity</p>
            <p>{site.name}</p>
            <p className="muted">Platform · reliability · data systems</p>
          </div>
        </div>

        <div className="panel terminal">
          <div className="terminal-bar">
            <span>tty1 — optional intro</span>
            <span>read-only</span>
          </div>
          <pre aria-live="polite">{visibleCount === LINES.length ? fullText : LINES.slice(0, visibleCount).map((line) => `${line.prompt ? 'seth@ops:~$ ' : ''}${line.text}`).join('\n')}</pre>
          {visibleCount < LINES.length ? (
            <button type="button" className="terminal-skip" onClick={() => setVisibleCount(LINES.length)}>
              Skip intro
            </button>
          ) : null}
        </div>
      </div>

      <div style={{ gridColumn: '1 / -1' }}>
        <CommitStats />
      </div>

      <div className="mini-metrics" style={{ gridColumn: '1 / -1' }}>
        <article className="panel metric-card">
          <header>
            <p className="metric-title">Latency</p>
            <span className="demo-tag">Sample data</span>
          </header>
          <Sparkline values={SAMPLE.latency} label="Sample latency chart, not production metrics" />
        </article>
        <article className="panel metric-card">
          <header>
            <p className="metric-title">Uptime trend</p>
            <span className="demo-tag">Sample data</span>
          </header>
          <Sparkline values={SAMPLE.uptime} label="Sample uptime chart, not production metrics" />
        </article>
        <article className="panel metric-card">
          <header>
            <p className="metric-title">Throughput</p>
            <span className="demo-tag">Sample data</span>
          </header>
          <Sparkline values={SAMPLE.throughput} label="Sample throughput chart, not production metrics" />
        </article>
      </div>
    </section>
  );
}
