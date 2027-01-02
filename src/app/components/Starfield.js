'use client';

import { useEffect, useRef } from 'react';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= u_res.x / u_res.y;
  vec2 m = u_mouse * 2.0 - 1.0;
  m.x *= u_res.x / u_res.y;
  float t = u_time * 0.12;
  float n = sin(p.x * 2.4 + t) * cos(p.y * 1.8 - t * 0.7);
  float glow = 0.18 / (0.25 + length(p - m * 0.35));
  vec3 col = vec3(0.02, 0.03, 0.06);
  col += vec3(0.08, 0.28, 0.30) * smoothstep(0.1, 0.9, n + 0.4);
  col += vec3(0.18, 0.22, 0.55) * smoothstep(0.2, 1.0, -n + 0.3);
  col += vec3(0.35, 0.85, 0.80) * glow * 0.18;
  gl_FragColor = vec4(col, 0.55);
}
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

export default function Starfield() {
  const canvasRef = useRef(null);
  const glRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const glCanvas = glRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let stars = [];
    let raf = 0;
    let running = true;
    const reduced = prefersReducedMotion();
    const mouse = { x: 0.5, y: 0.35 };

    let gl = null;
    let program = null;
    let timeLoc = null;
    let resLoc = null;
    let mouseLoc = null;

    if (glCanvas && !reduced) {
      gl = glCanvas.getContext('webgl', { alpha: true, antialias: false });
      if (gl) {
        program = gl.createProgram();
        gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERT));
        gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAG));
        gl.linkProgram(program);
        gl.useProgram(program);
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(program, 'a_pos');
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        timeLoc = gl.getUniformLocation(program, 'u_time');
        resLoc = gl.getUniformLocation(program, 'u_res');
        mouseLoc = gl.getUniformLocation(program, 'u_mouse');
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (gl && glCanvas) {
        glCanvas.width = Math.floor(window.innerWidth * dpr);
        glCanvas.height = Math.floor(window.innerHeight * dpr);
        glCanvas.style.width = `${window.innerWidth}px`;
        glCanvas.style.height = `${window.innerHeight}px`;
        gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      }

      const count = Math.round((window.innerWidth * window.innerHeight) / 9000);
      stars = Array.from({ length: Math.min(Math.max(count, 70), 180) }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.15 + 0.2,
        a: Math.random() * 0.55 + 0.2,
        tw: Math.random() * Math.PI * 2,
        sp: 0.008 + Math.random() * 0.02,
        vx: (Math.random() - 0.5) * 0.04,
        vy: 0.02 + Math.random() * 0.05,
      }));
    };

    const draw = (time) => {
      if (!running) return;
      if (gl) {
        gl.uniform1f(timeLoc, time * 0.001);
        gl.uniform2f(resLoc, glCanvas.width, glCanvas.height);
        gl.uniform2f(mouseLoc, mouse.x, 1 - mouse.y);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const star of stars) {
        if (!reduced) {
          star.tw += star.sp;
          star.x += star.vx;
          star.y += star.vy;
          if (star.y > window.innerHeight) star.y = 0;
          if (star.x > window.innerWidth) star.x = 0;
          if (star.x < 0) star.x = window.innerWidth;
        }
        const alpha = reduced ? star.a : star.a * (0.55 + 0.45 * Math.sin(star.tw + time * 0.0004));
        ctx.beginPath();
        ctx.fillStyle = `rgba(214, 232, 255, ${alpha})`;
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const onMove = (event) => {
      mouse.x = event.clientX / window.innerWidth;
      mouse.y = event.clientY / window.innerHeight;
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else {
        running = true;
        if (!reduced) raf = requestAnimationFrame(draw);
        else draw(0);
      }
    };

    resize();
    draw(0);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div className="space-backdrop" aria-hidden="true">
      <canvas ref={glRef} className="nebula-canvas" />
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
      <div className="aurora aurora-c" />
      <canvas ref={canvasRef} className="starfield-canvas" />
      <div className="space-vignette" />
      <div className="space-grid" />
    </div>
  );
}
