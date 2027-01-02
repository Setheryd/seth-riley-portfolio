'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import usePrefersReducedMotion from '@/app/hooks/usePrefersReducedMotion';

function toPath(values, width, height, pad = 6) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = Math.max(max - min, 1);
  return values
    .map((value, index) => {
      const x = pad + (index * (width - pad * 2)) / (values.length - 1);
      const y = height - pad - ((value - min) / span) * (height - pad * 2);
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

export default function Sparkline({ values, label }) {
  const reduced = usePrefersReducedMotion();
  const gradientId = useId();
  const [progress, setProgress] = useState(reduced ? 1 : 0);
  const width = 320;
  const height = 84;

  const line = useMemo(() => toPath(values, width, height), [values]);
  const area = `${line} L${width - 6} ${height - 6} L6 ${height - 6} Z`;

  useEffect(() => {
    if (reduced) {
      setProgress(1);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const next = Math.min((now - start) / 900, 1);
      setProgress(next);
      if (next < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced, values]);

  return (
    <svg className="chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(94,234,212,0.35)" />
          <stop offset="100%" stopColor="rgba(94,234,212,0)" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradientId})`} opacity={progress} />
      <path
        className="line"
        d={line}
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={1 - progress}
      />
    </svg>
  );
}
