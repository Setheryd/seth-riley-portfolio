'use client';

import { useEffect, useRef, useState } from 'react';
import AnamorphScene from './AnamorphScene';

export default function AnamorphReveal() {
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const [ready, setReady] = useState(false);
  const [fallback, setFallback] = useState(true);
  const [aligned, setAligned] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 760;
    const lowPower = (navigator.hardwareConcurrency || 8) <= 4 && small;
    let webgl = false;
    try {
      const canvas = document.createElement('canvas');
      webgl = Boolean(canvas.getContext('webgl'));
    } catch {
      webgl = false;
    }
    setFallback(reduce || small || lowPower || !webgl);

    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setReady(true);
      },
      { rootMargin: '280px' }
    );
    observer.observe(section);

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const span = Math.max(section.offsetHeight - window.innerHeight, 1);
      const next = Math.min(1, Math.max(0, -rect.top / span));
      progressRef.current = next;
      setProgress(next);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} id="reveal" className="anamorph" aria-labelledby="reveal-heading">
      <div className="anamorph-sticky">
        <div className="section-head">
          <div>
            <p className="kicker mono">Perspective study</p>
            <h2 id="reveal-heading">One angle resolves the noise</h2>
          </div>
        </div>
        <p className="section-lead">
          Server, chip, and network fragments sit in fixed positions. Scroll to orbit the camera.
          At one angle they line up as SETH RILEY. The alignment is perspective, not a morph.
        </p>
        <div className="anamorph-stage card">
          {fallback || !ready ? (
            <div className="anamorph-fallback">
              <p className="mono">Static view</p>
              <strong>SETH RILEY</strong>
              <p>The orbiting alignment runs on larger screens when motion is allowed.</p>
            </div>
          ) : (
            <AnamorphScene progressRef={progressRef} onAlign={setAligned} />
          )}
          {fallback || !ready ? null : (
            <div className="anamorph-hud">
              <span className="mono">{aligned ? 'Aligned' : 'Orbiting'}</span>
              <span className="mono">{Math.round(progress * 100)}%</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
