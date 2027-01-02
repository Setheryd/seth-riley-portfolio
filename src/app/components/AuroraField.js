'use client';

import { useEffect, useRef } from 'react';
import usePrefersReducedMotion from '@/app/hooks/usePrefersReducedMotion';

export default function AuroraField() {
  const canvasRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    let frame = 0;
    let raf = 0;
    let running = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time) => {
      if (!running) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const blobs = [
        { x: 0.18, y: 0.12, r: 280, c: 'rgba(94,234,212,0.16)' },
        { x: 0.82, y: 0.08, r: 260, c: 'rgba(103,212,255,0.14)' },
        { x: 0.55, y: 0.72, r: 320, c: 'rgba(94,234,212,0.08)' },
      ];

      blobs.forEach((blob, index) => {
        const drift = reduced ? 0 : Math.sin(time / 1800 + index) * 40;
        const x = blob.x * w + drift;
        const y = blob.y * h + (reduced ? 0 : Math.cos(time / 2200 + index) * 28);
        const gradient = ctx.createRadialGradient(x, y, 20, x, y, blob.r);
        gradient.addColorStop(0, blob.c);
        gradient.addColorStop(1, 'rgba(7,9,13,0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, blob.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduced) {
        frame += 1;
        raf = window.requestAnimationFrame(draw);
      }
    };

    const onVisibility = () => {
      running = document.visibilityState === 'visible';
      if (running && !reduced) raf = window.requestAnimationFrame(draw);
    };

    resize();
    draw(0);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="aurora-field" aria-hidden="true" />;
}
