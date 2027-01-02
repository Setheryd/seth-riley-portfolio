const listeners = new Set();
let activeScene = null;

export function fxOverride() {
  if (typeof window === "undefined") return null;
  const value = new URLSearchParams(window.location.search).get("fx");
  return value === "full" || value === "lite" ? value : null;
}

export function probeWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return { ok: false, renderer: "" };
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "") : "";
    const lose = gl.getExtension("WEBGL_lose_context");
    lose?.loseContext();
    return { ok: true, renderer };
  } catch {
    return { ok: false, renderer: "" };
  }
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)] || 0;
}

export function benchmarkFrames(durationMs = 300) {
  return new Promise((resolve) => {
    const samples = [];
    let last = performance.now();
    const start = last;
    const tick = (now) => {
      samples.push(now - last);
      last = now;
      if (now - start < durationMs) requestAnimationFrame(tick);
      else resolve(median(samples.slice(2)));
    };
    requestAnimationFrame(tick);
  });
}

let cachedFx = null;

export async function decideFx() {
  if (cachedFx) return cachedFx;
  const override = fxOverride();
  if (override) {
    cachedFx = override;
    return cachedFx;
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cachedFx = "lite";
    return cachedFx;
  }
  if (!probeWebGL().ok) {
    cachedFx = "lite";
    return cachedFx;
  }
  const frameMs = await benchmarkFrames(300);
  // A capable phone stays well under this. Only a stalled frame loop falls back.
  cachedFx = frameMs > 48 ? "lite" : "full";
  return cachedFx;
}

export function viewportHeight() {
  return window.visualViewport?.height || window.innerHeight;
}

export function sectionProgress(section) {
  const rect = section.getBoundingClientRect();
  const span = Math.max(section.offsetHeight - viewportHeight(), 1);
  return Math.min(1, Math.max(0, -rect.top / span));
}

export function onScrollFrame(callback) {
  const run = () => callback();
  window.addEventListener("scroll", run, { passive: true });
  window.visualViewport?.addEventListener("resize", run);
  window.visualViewport?.addEventListener("scroll", run);
  window.addEventListener("resize", run);
  run();
  return () => {
    window.removeEventListener("scroll", run);
    window.visualViewport?.removeEventListener("resize", run);
    window.visualViewport?.removeEventListener("scroll", run);
    window.removeEventListener("resize", run);
  };
}

export function claimScene(id, dispose) {
  if (activeScene && activeScene.id !== id) activeScene.dispose();
  activeScene = { id, dispose };
  listeners.forEach((listener) => listener(id));
}

export function releaseScene(id) {
  if (activeScene?.id === id) activeScene = null;
}

export function isCoarsePointer() {
  return window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 760;
}
