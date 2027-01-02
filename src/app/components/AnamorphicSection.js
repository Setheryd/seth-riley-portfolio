'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import usePrefersReducedMotion from '@/app/hooks/usePrefersReducedMotion';

const AnamorphicReveal = dynamic(() => import('./AnamorphicReveal'), {
  ssr: false,
  loading: () => <div className="anamorphic-stage anamorphic-fallback">Preparing the reveal…</div>,
});

const ExplodedServer = dynamic(() => import('./ExplodedServer'), {
  ssr: false,
  loading: () => <div className="explode-stage anamorphic-fallback">Preparing the rack…</div>,
});

function useLiveMode(reduced) {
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
  return mode;
}

function useNear(ref, enabled) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || !enabled) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '280px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, enabled]);
  return near;
}

export default function AnamorphicSection() {
  const reduced = usePrefersReducedMotion();
  const mode = useLiveMode(reduced);
  const revealRef = useRef(null);
  const explodeRef = useRef(null);
  const revealNear = useNear(revealRef, mode === 'live');
  const explodeNear = useNear(explodeRef, mode === 'live');
  const fallback = mode !== 'live';

  return (
    <>
      <section
        id="reveal"
        ref={revealRef}
        className={fallback ? 'anamorphic anamorphic-static' : 'anamorphic'}
        aria-labelledby="reveal-heading"
      >
        <div className="anamorphic-sticky">
          <div className="anamorphic-copy">
            <p className="kicker">One angle</p>
            <h2 id="reveal-heading">The pieces only agree once</h2>
          </div>
          {fallback ? (
            <div className="anamorphic-stage anamorphic-fallback">
              <p className="anamorphic-name">SETH RILEY</p>
              <p>Static view for reduced motion or a low-power screen.</p>
            </div>
          ) : revealNear ? (
            <AnamorphicReveal />
          ) : (
            <div className="anamorphic-stage anamorphic-fallback">Scroll closer to load the reveal.</div>
          )}
        </div>
      </section>

      <section
        id="explode"
        ref={explodeRef}
        className={fallback ? 'explode anamorphic-static' : 'explode'}
        aria-labelledby="explode-heading"
      >
        <div className="anamorphic-sticky">
          <div className="anamorphic-copy">
            <p className="kicker">Second beat</p>
            <h2 id="explode-heading">The rack comes apart, then becomes the lab</h2>
          </div>
          {fallback ? (
            <div className="explode-stage anamorphic-fallback">
              <p className="anamorphic-name">Compute · Storage · Network · Power</p>
              <p>Sentinel, Pilot, AccelingPC, and the droplet.</p>
            </div>
          ) : explodeNear ? (
            <ExplodedServer />
          ) : (
            <div className="explode-stage anamorphic-fallback">Scroll closer to load the rack.</div>
          )}
        </div>
      </section>
    </>
  );
}
