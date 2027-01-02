'use client';

import { useEffect, useState } from 'react';
import { site } from '@/app/data';
import usePrefersReducedMotion from '@/app/hooks/usePrefersReducedMotion';

function useCountUp(target, enabled) {
  const [value, setValue] = useState(enabled ? 0 : target);

  useEffect(() => {
    if (!enabled) {
      setValue(target);
      return undefined;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const progress = Math.min((now - start) / 1100, 1);
      setValue(Math.round(target * progress));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [enabled, target]);

  return value;
}

function Heatmap() {
  const cells = Array.from({ length: 7 * 18 }, (_, index) => {
    const wave = (Math.sin(index * 0.55) + 1) / 2;
    const level = wave > 0.78 ? 3 : wave > 0.55 ? 2 : wave > 0.32 ? 1 : 0;
    return level;
  });

  return (
    <div className="heatmap" role="img" aria-label="Illustrative contribution heatmap, not real daily GitHub activity">
      {cells.map((level, index) => (
        <span key={index} className={`heat heat-${level}`} />
      ))}
    </div>
  );
}

export default function CommitStats() {
  const reduced = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);
  const animate = mounted && !reduced;
  const year = useCountUp(site.commits.yearValue, animate);
  const allTime = useCountUp(site.commits.allTimeValue, animate);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="commit-stats">
      <article className="panel metric-card commit-card">
        <p className="kicker">GitHub activity</p>
        <p className="commit-number">{animate ? `${year.toLocaleString()}+` : site.commits.yearLabel}</p>
        <p>{site.commits.yearCaption}</p>
      </article>
      <article className="panel metric-card commit-card">
        <p className="kicker">GitHub activity</p>
        <p className="commit-number">{animate ? `${allTime.toLocaleString()}+` : site.commits.allTimeLabel}</p>
        <p>{site.commits.allTimeCaption}</p>
      </article>
      <article className="panel metric-card heatmap-card">
        <header>
          <p className="metric-title">Contribution pattern</p>
          <span className="demo-tag">Illustrative</span>
        </header>
        <Heatmap />
        <p className="footnote">{site.commits.footnote}. Heatmap is illustrative, not a daily commit log.</p>
      </article>
    </div>
  );
}
