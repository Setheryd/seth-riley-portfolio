"use client";

import { useEffect, useRef } from "react";

const TARGET_Y = 0.12;
const TARGET_Z = 7.4;
const FOV = 36;

function sampleGlyphs(limit) {
  const canvas = document.createElement("canvas");
  canvas.width = 1400;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#fff";
  ctx.font = "700 168px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("SETH RILEY", canvas.width / 2, canvas.height / 2);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const hits = [];
  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < canvas.width; x += 2) {
      if (pixels[(y * canvas.width + x) * 4] > 150) hits.push([x, y]);
    }
  }
  const step = Math.max(1, Math.ceil(hits.length / limit));
  const picked = hits.filter((_, index) => index % step === 0).slice(0, limit);
  const xs = picked.map((point) => point[0]);
  const ys = picked.map((point) => point[1]);
  return {
    points: picked,
    minX: Math.min(...xs),
    maxX: Math.max(...xs),
    minY: Math.min(...ys),
    maxY: Math.max(...ys),
  };
}

function easeOrbit(progress) {
  const delta = progress - 0.5;
  const sign = Math.sign(delta) || 1;
  const unit = Math.min(Math.abs(delta) / 0.5, 1);
  // Slow the last approach so the name locks cleanly at the midpoint.
  const eased = unit < 0.22 ? (unit / 0.22) ** 2 * 0.22 : unit;
  return sign * eased;
}

function palette() {
  const look = document.documentElement.dataset.look || "clean";
  if (look === "cinematic") return { a: 0x7ee0d6, b: 0xf0b429, c: 0xf3efe6, bg: 0x03040a };
  if (look === "console") return { a: 0x1f7a45, b: 0xb87333, c: 0xe0b84a, bg: 0x07090d };
  return { a: 0x171717, b: 0x297a3a, c: 0x4d4d4d, bg: 0xfafafa };
}

export default function AnamorphScene({ progressRef, onAlign }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    let disposed = false;
    let raf = 0;
    let renderer;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      if (disposed || !mount) return;

      const width = mount.clientWidth || 960;
      const height = mount.clientHeight || 560;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(FOV, width / height, 0.1, 40);
      const targetPos = new THREE.Vector3(0, TARGET_Y, TARGET_Z);
      const lookAt = new THREE.Vector3(0, 0, 0);
      camera.position.copy(targetPos);
      camera.lookAt(lookAt);
      camera.updateMatrixWorld(true);
      camera.updateProjectionMatrix();

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 0.85));
      const key = new THREE.DirectionalLight(0xffffff, 1.2);
      key.position.set(2, 3, 5);
      scene.add(key);

      const resize = () => {
        if (!mount || !renderer) return;
        const nextW = mount.clientWidth || 960;
        const nextH = mount.clientHeight || 560;
        camera.aspect = nextW / Math.max(nextH, 1);
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH);
      };
      resize();

      const sampled = sampleGlyphs(window.innerWidth < 1100 ? 900 : 1400);
      const samples = sampled.points;
      // Ink bounds, not the canvas, occupy about 70% of the stage width at the target pose.
      const visibleHeight = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * TARGET_Z;
      const nameWidth = visibleHeight * camera.aspect * 0.7;
      const inkW = Math.max(sampled.maxX - sampled.minX, 1);
      const inkH = Math.max(sampled.maxY - sampled.minY, 1);
      const nameHeight = nameWidth * (inkH / inkW);

      const geometry = new THREE.CircleGeometry(1, 10);
      const colors = palette();
      const material = new THREE.MeshBasicMaterial({ color: colors.a });
      const mesh = new THREE.InstancedMesh(geometry, material, samples.length);
      const dummy = new THREE.Object3D();
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();

      samples.forEach((sample, index) => {
        const x = ((sample[0] - sampled.minX) / inkW - 0.5) * nameWidth;
        const y = (0.5 - (sample[1] - sampled.minY) / inkH) * nameHeight;
        // Project the glyph point from the target camera, then walk back along that ray.
        const worldOnPlane = new THREE.Vector3(x, y, 0);
        const projected = worldOnPlane.clone().project(camera);
        ndc.set(projected.x, projected.y);
        raycaster.setFromCamera(ndc, camera);
        const depth = 2.4 + ((index * 47) % 100) / 100 * 4.2;
        const position = raycaster.ray.origin.clone().add(raycaster.ray.direction.clone().multiplyScalar(depth));
        dummy.position.copy(position);
        dummy.lookAt(targetPos);
        const pixel = nameWidth / Math.max(samples.length ** 0.5, 1);
        dummy.scale.setScalar(Math.max(pixel * 0.26, 0.008) * (depth / TARGET_Z));
        dummy.updateMatrix();
        mesh.setMatrixAt(index, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      scene.add(mesh);

      let lastLook = document.documentElement.dataset.look;
      window.addEventListener("resize", resize);

      let lastAligned = null;
      const tick = () => {
        if (disposed) return;
        const look = document.documentElement.dataset.look;
        if (look !== lastLook) {
          lastLook = look;
          const next = palette();
          material.color.setHex(next.a);
        }
        const orbit = easeOrbit(progressRef.current);
        const yaw = orbit * 1.55;
        const pitch = Math.sin(orbit * Math.PI) * 0.16;
        camera.position.set(Math.sin(yaw) * TARGET_Z, TARGET_Y + pitch, Math.cos(yaw) * TARGET_Z);
        camera.lookAt(lookAt);
        const aligned = Math.abs(progressRef.current - 0.5) <= 0.02;
        if (aligned !== lastAligned) {
          lastAligned = aligned;
          onAlign?.(aligned);
        }
        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      tick();
      cleanup = () => window.removeEventListener("resize", resize);
    };

    start();
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanup();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [onAlign, progressRef]);

  return <div ref={mountRef} className="scene-canvas" aria-hidden="true" />;
}
