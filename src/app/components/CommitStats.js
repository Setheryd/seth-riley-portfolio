'use client';

import { useEffect, useState } from 'react';
import { commitStats } from '@/app/data';

function useCountUp(target) {
  const [value, setValue] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      setDone(true);
      return undefined;
    }
    const start = performance.now();
    const duration = 1400;
    let raf = 0;
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = 1 - (1 - t) ** 3;
      setValue(Math.max(0, Math.round(target * eased)));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDone(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return { value, done };
}

function IllustrativeHeatmap() {
  const cells = Array.from({ length: 7 * 26 }, (_, index) => {
    const wave = Math.sin(index * 0.37) + Math.cos(index * 0.11);
    const level = wave > 1.1 ? 3 : wave > 0.4 ? 2 : wave > -0.2 ? 1 : 0;
    return level;
  });

  return (
    <div className="commit-heatmap" aria-hidden="true">
      {cells.map((level, index) => (
        <span key={index} className={`heat heat-${level}`} />
      ))}
    </div>
  );
}

export default function CommitStats() {
  const year = useCountUp(commitStats.yearTarget);
  const allTime = useCountUp(commitStats.allTimeTarget);

  return (
    <div className="commit-stats">
      <div className="commit-stat">
        <strong>
          <span className="sr-only">{commitStats.yearLabel} {commitStats.yearCaption}</span>
          <span aria-hidden="true">{year.value.toLocaleString()}+</span>
        </strong>
        <span>{commitStats.yearCaption}</span>
      </div>
      <div className="commit-stat">
        <strong>
          <span className="sr-only">{commitStats.allTimeLabel} {commitStats.allTimeCaption}</span>
          <span aria-hidden="true">{allTime.value.toLocaleString()}+</span>
        </strong>
        <span>{commitStats.allTimeCaption}</span>
      </div>
      <div className="commit-heat-wrap">
        <IllustrativeHeatmap />
        <p>Illustrative activity grid — not a daily commit chart</p>
      </div>
      <p className="commit-footnote">{commitStats.footnote}</p>
    </div>
  );
}
