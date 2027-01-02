'use client';

import { useEffect, useRef } from 'react';

export default function Spotlight() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduce || coarse) return undefined;

    const onMove = (event) => {
      node.style.setProperty('--sx', `${event.clientX}px`);
      node.style.setProperty('--sy', `${event.clientY}px`);
      node.classList.add('is-on');
    };
    const onLeave = () => node.classList.remove('is-on');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <div ref={ref} className="spotlight" aria-hidden="true" />;
}
