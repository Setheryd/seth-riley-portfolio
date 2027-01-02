'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import usePrefersReducedMotion from '@/app/hooks/usePrefersReducedMotion';

const AnamorphicReveal = dynamic(() => import('./AnamorphicReveal'), {
  ssr: false,
  loading: () => <div className="anamorphic-stage anamorphic-fallback">Preparing the reveal…</div>,
});

export default function AnamorphicSection() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const [near, setNear] = useState(false);
  const [mode, setMode] = useState('pending');

  useEffect(() => {
    const update = () => {
      const coarse = window.matchMedia('(max-width: 720px)').matches;
      const weak = (navigator.hardwareConcurrency || 8) <= 4;
      setMode(reduced || (coarse && weak) ? 'fallback' : 'live');
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [reduced]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || mode !== 'live') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [mode]);

  const fallback = mode !== 'live';

  return (
    <section
      id="reveal"
      ref={sectionRef}
      className={fallback ? 'anamorphic anamorphic-static' : 'anamorphic'}
      aria-labelledby="reveal-heading"
    >
      <div className="anamorphic-sticky">
        <div className="section-head">
          <div>
            <p className="kicker">One angle</p>
            <h2 id="reveal-heading">The pieces only agree once</h2>
          </div>
          <p className="section-copy">
            Server parts, chips, cable, and wafer shards sit in apparent disorder. Scroll to orbit. From one camera angle they line up as SETH RILEY. Past that angle they separate again. The positions never change.
          </p>
        </div>
        {fallback ? (
          <div className="anamorphic-stage anamorphic-fallback">
            <p className="anamorphic-name">SETH RILEY</p>
            <p>Static view for reduced motion or a low-power screen. The scroll orbit is the full version.</p>
          </div>
        ) : near ? (
          <AnamorphicReveal />
        ) : (
          <div className="anamorphic-stage anamorphic-fallback">Scroll closer to load the reveal.</div>
        )}
      </div>
    </section>
  );
}
