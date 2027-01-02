"use client";

import { useEffect, useRef } from "react";
import { claimScene, isCoarsePointer, releaseScene } from "@/app/lib/fx";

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
  const points = hits.filter((_, index) => index % step === 0).slice(0, limit);
  const xs = points.map((point) => point[0]);
  const ys = points.map((point) => point[1]);
  return { points, minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
}

function easeOrbit(progress) {
  const delta = progress - 0.5;
  const sign = Math.sign(delta) || 1;
  const unit = Math.min(Math.abs(delta) / 0.5, 1);
  const eased = unit < 0.22 ? (unit / 0.22) ** 2 * 0.22 : unit;
  return sign * eased;
}

function palette() {
  const look = document.documentElement.dataset.look || "clean";
  if (look === "cinematic") {
    return [
      { color: 0x7ee0d6, emissive: 0x145550, metal: 0.45 },
      { color: 0x1b3a4a, emissive: 0x0a2228, metal: 0.2 },
      { color: 0xf0b429, emissive: 0x6a4a12, metal: 0.9 },
      { color: 0xc4a574, emissive: 0x2a2208, metal: 0.3 },
      { color: 0xd7f3ff, emissive: 0x1a3340, metal: 0.1 },
    ];
  }
  if (look === "console") {
    return [
      { color: 0x1f7a45, emissive: 0x062414, metal: 0.25 },
      { color: 0x146338, emissive: 0x04180c, metal: 0.2 },
      { color: 0xe0b84a, emissive: 0x2a2208, metal: 0.95 },
      { color: 0xb87333, emissive: 0x2a1408, metal: 0.85 },
      { color: 0xd7f3ff, emissive: 0x123040, metal: 0.05 },
    ];
  }
  return [
    { color: 0x2f2f2f, emissive: 0x111111, metal: 0.4 },
    { color: 0x1f6b32, emissive: 0x0c2414, metal: 0.2 },
    { color: 0xc0c4c8, emissive: 0x222222, metal: 0.85 },
    { color: 0x6b7280, emissive: 0x111111, metal: 0.3 },
    { color: 0xe8e8e8, emissive: 0x333333, metal: 0.15 },
  ];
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

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 40);
      const targetPos = new THREE.Vector3(0, TARGET_Y, TARGET_Z);
      const lookAt = new THREE.Vector3(0, 0, 0);
      camera.position.copy(targetPos);
      camera.lookAt(lookAt);
      camera.updateMatrixWorld(true);

      renderer = new THREE.WebGLRenderer({ antialias: !isCoarsePointer(), alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      const canvas = renderer.domElement;
      canvas.style.touchAction = "pan-y";
      canvas.style.pointerEvents = "none";
      const onLost = (event) => event.preventDefault();
      canvas.addEventListener("webglcontextlost", onLost);
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const key = new THREE.DirectionalLight(0xffffff, 1.35);
      key.position.set(2.4, 3.2, 5);
      scene.add(key);
      const rim = new THREE.PointLight(0x9ef0e6, 8, 18);
      rim.position.set(-2, 1.4, 4);
      scene.add(rim);

      const resize = () => {
        const nextW = mount.clientWidth || 960;
        const nextH = mount.clientHeight || 560;
        camera.aspect = nextW / Math.max(nextH, 1);
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH);
      };
      resize();

      const sampled = sampleGlyphs(isCoarsePointer() ? 640 : window.innerWidth < 1100 ? 1100 : 1500);
      const samples = sampled.points;
      const visibleHeight = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * TARGET_Z;
      const nameWidth = visibleHeight * camera.aspect * 0.7;
      const inkW = Math.max(sampled.maxX - sampled.minX, 1);
      const inkH = Math.max(sampled.maxY - sampled.minY, 1);
      const nameHeight = nameWidth * (inkH / inkW);

      const geometries = [
        new THREE.BoxGeometry(1, 0.28, 1),
        new THREE.BoxGeometry(1.15, 0.1, 0.78),
        new THREE.CylinderGeometry(0.12, 0.12, 0.72, 6),
        new THREE.CylinderGeometry(0.08, 0.08, 1.05, 6),
        new THREE.OctahedronGeometry(0.42, 0),
      ];
      const tones = palette();
      const materials = tones.map((tone, index) => {
        if (index === 4) {
          return new THREE.MeshPhysicalMaterial({
            color: tone.color,
            emissive: tone.emissive,
            metalness: tone.metal,
            roughness: 0.12,
            iridescence: 1,
            iridescenceIOR: 1.3,
            transparent: true,
            opacity: 0.88,
          });
        }
        return new THREE.MeshStandardMaterial({
          color: tone.color,
          emissive: tone.emissive,
          metalness: tone.metal,
          roughness: 0.32,
        });
      });

      const groups = geometries.map((geometry, kind) => {
        const chosen = samples.filter((_, index) => index % 5 === kind);
        const mesh = new THREE.InstancedMesh(geometry, materials[kind], Math.max(chosen.length, 1));
        mesh.count = chosen.length;
        return { mesh, chosen, kind };
      });

      const dummy = new THREE.Object3D();
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      groups.forEach((group) => {
        group.chosen.forEach((sample, index) => {
          const x = ((sample[0] - sampled.minX) / inkW - 0.5) * nameWidth;
          const y = (0.5 - (sample[1] - sampled.minY) / inkH) * nameHeight;
          const projected = new THREE.Vector3(x, y, 0).project(camera);
          ndc.set(projected.x, projected.y);
          raycaster.setFromCamera(ndc, camera);
          const depth = 2.3 + ((index * 47 + group.kind * 13) % 100) / 100 * 4.4;
          const position = raycaster.ray.origin.clone().add(raycaster.ray.direction.clone().multiplyScalar(depth));
          dummy.position.copy(position);
          dummy.lookAt(targetPos);
          dummy.rotateZ(((index * 17) % 8) * 0.03);
          const pixel = nameWidth / Math.max(samples.length ** 0.5, 1);
          dummy.scale.setScalar(Math.max(pixel * 0.48, 0.012) * (depth / TARGET_Z));
          dummy.updateMatrix();
          group.mesh.setMatrixAt(index, dummy.matrix);
        });
        group.mesh.instanceMatrix.needsUpdate = true;
        scene.add(group.mesh);
      });

      let lastLook = document.documentElement.dataset.look;
      window.addEventListener("resize", resize);
      let visible = true;
      const visibility = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      visibility.observe(mount);
      const onHide = () => {
        visible = document.visibilityState === "visible" && visible;
      };
      document.addEventListener("visibilitychange", onHide);
      claimScene("reveal", () => {
        disposed = true;
        cancelAnimationFrame(raf);
        renderer.dispose();
      });
      let lastAligned = null;
      const tick = () => {
        if (disposed) return;
        if (!visible || document.visibilityState !== "visible") {
          raf = requestAnimationFrame(tick);
          return;
        }
        const look = document.documentElement.dataset.look;
        if (look !== lastLook) {
          lastLook = look;
          palette().forEach((tone, index) => {
            materials[index].color.setHex(tone.color);
            materials[index].emissive.setHex(tone.emissive);
          });
        }
        const orbit = easeOrbit(progressRef.current);
        const yaw = orbit * 1.55;
        camera.position.set(Math.sin(yaw) * TARGET_Z, TARGET_Y + Math.sin(orbit * Math.PI) * 0.16, Math.cos(yaw) * TARGET_Z);
        camera.lookAt(lookAt);
        const aligned = Math.abs(progressRef.current - 0.5) <= 0.02;
        if (aligned !== lastAligned) {
          lastAligned = aligned;
          materials.forEach((material) => {
            material.emissiveIntensity = aligned ? 1.6 : 0.45;
          });
          rim.intensity = aligned ? 16 : 8;
          onAlign?.(aligned);
        }
        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      tick();
      cleanup = () => {
        window.removeEventListener("resize", resize);
        document.removeEventListener("visibilitychange", onHide);
        visibility.disconnect();
        canvas.removeEventListener("webglcontextlost", onLost);
        releaseScene("reveal");
      };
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
