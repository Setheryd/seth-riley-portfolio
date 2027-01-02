'use client';

import { useEffect, useRef } from 'react';

export default function AmbientField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    let frame = 0;
    let raf = 0;
    const pointer = { x: 0.5, y: 0.3 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (event) => {
      pointer.x = event.clientX / window.innerWidth;
      pointer.y = event.clientY / window.innerHeight;
    };

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dark = document.documentElement.dataset.theme === 'dark';
      ctx.clearRect(0, 0, w, h);

      const gx = pointer.x * w;
      const gy = pointer.y * h;
      const glow = ctx.createRadialGradient(gx, gy, 20, gx, gy, Math.max(w, h) * 0.45);
      glow.addColorStop(0, dark ? 'rgba(39,166,68,0.10)' : 'rgba(41,122,58,0.08)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.045)' : 'rgba(23,23,23,0.05)';
      ctx.lineWidth = 1;
      const step = 48;
      const drift = reduce ? 0 : (frame * 0.15) % step;
      for (let x = -step; x < w + step; x += step) {
        ctx.beginPath();
        ctx.moveTo(x + drift, 0);
        ctx.lineTo(x + drift, h);
        ctx.stroke();
      }
      for (let y = -step; y < h + step; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y + drift * 0.4);
        ctx.lineTo(w, y + drift * 0.4);
        ctx.stroke();
      }

      if (!reduce) {
        frame += 1;
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    if (!reduce) window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-field" aria-hidden="true" />;
}
