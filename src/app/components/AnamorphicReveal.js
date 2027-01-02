'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const AnamorphicScene = dynamic(() => import('./AnamorphicScene'), {
  ssr: false,
  loading: () => <div className="anamorphic-fallback">Preparing the reveal…</div>,
});

function useRevealMode() {
  const [mode, setMode] = useState('pending');
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowEnd =
      window.innerWidth < 700 && (navigator.deviceMemory || 8) <= 2;
    setMode(reduced || lowEnd ? 'static' : 'live');
  }, []);
  return mode;
}

export default function AnamorphicReveal() {
  const sectionRef = useRef(null);
  const [near, setNear] = useState(false);
  const [progress, setProgress] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const mode = useRevealMode();
  const aligned = Math.abs(progress - 0.5) < 0.045;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: '240px' }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || mode !== 'live') return undefined;
    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const span = Math.max(1, section.offsetHeight - window.innerHeight);
      const raw = -rect.top / span;
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mode]);

  return (
    <section id="reveal" className="section anamorphic-section" aria-labelledby="reveal-heading" ref={sectionRef}>
      <div className="anamorphic-sticky">
        <p className="kicker">Perspective</p>
        <h2 id="reveal-heading" className="section-title">
          The fragments only agree from one angle
        </h2>
        <p className="section-lede">
          Server parts, chips, and cables sit in fixed positions. Scroll to orbit the camera. At one
          viewpoint they line up as SETH RILEY. Past that angle they return to chaos. Nothing morphs.
        </p>
        <div className="anamorphic-stage">
          {mode === 'static' || !near || webglFailed ? (
            <div className="anamorphic-fallback" role="img" aria-label="SETH RILEY formed from aligned hardware fragments">
              <strong>SETH RILEY</strong>
              <span>Static view for reduced motion and low-power devices.</span>
            </div>
          ) : (
            <AnamorphicScene progress={progress} reducedMotion={false} onUnavailable={() => setWebglFailed(true)} />
          )}
          <p className="anamorphic-status" aria-live="polite">
            {mode === 'live' ? (aligned ? 'Aligned' : 'Orbiting') : 'Static'}
          </p>
        </div>
      </div>
    </section>
  );
}
