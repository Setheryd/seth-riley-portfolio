'use client';

import { useEffect, useMemo, useState } from 'react';
import { commitStats } from '@/app/data';

function useCount(target) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setValue(target);
      return undefined;
    }
    const start = performance.now();
    const duration = 1100;
    let raf = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return value;
}

export default function CommitStats() {
  const year = useCount(commitStats.yearValue);
  const allTime = useCount(commitStats.allTimeValue);
  const cells = useMemo(
    () =>
      Array.from({ length: 7 * 26 }, (_, index) => {
        const wave = (index * 17 + (index % 7) * 9) % 11;
        return wave > 7 ? 3 : wave > 4 ? 2 : wave > 2 ? 1 : 0;
      }),
    []
  );

  return (
    <div className="commit-stats card">
      <div className="commit-numbers">
        <div>
          <p className="commit-value">{year.toLocaleString()}+</p>
          <p className="mono">commits in 2026</p>
        </div>
        <div>
          <p className="commit-value">{allTime.toLocaleString()}+</p>
          <p className="mono">commits all-time</p>
        </div>
      </div>
      <div className="heatmap" aria-hidden="true">
        {cells.map((level, index) => (
          <span key={index} data-level={level} />
        ))}
      </div>
      <p className="commit-footnote">
        Illustrative activity pattern. {commitStats.footnote}. Counts are floors from indexed default
        branches.
      </p>
    </div>
  );
}
