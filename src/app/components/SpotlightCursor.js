'use client';

import { useEffect, useState } from 'react';
import usePrefersReducedMotion from '@/app/hooks/usePrefersReducedMotion';

export default function SpotlightCursor() {
  const reduced = usePrefersReducedMotion();
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    setEnabled(fine && !reduced);
    if (!fine || reduced) return undefined;

    const onMove = (event) => setPos({ x: event.clientX, y: event.clientY });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduced]);

  if (!enabled) return null;

  return (
    <div
      className="spotlight-cursor"
      aria-hidden="true"
      style={{ transform: `translate(${pos.x - 180}px, ${pos.y - 180}px)` }}
    />
  );
}
