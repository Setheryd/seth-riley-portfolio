"use client";

import { useEffect, useRef } from "react";
import { claimScene, isCoarsePointer, releaseScene } from "@/app/lib/fx";

const TARGET_Y = 0.12;
const TARGET_Z = 7.4;
const FOV = 36;

function sampleText(text, limit, width) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#fff";
  ctx.font = "700 168px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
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
  return {
    text,
    points,
    minX: Math.min(...xs),
    maxX: Math.max(...xs),
    minY: Math.min(...ys),
    maxY: Math.max(...ys),
  };
}

function sampleGlyphs(limit, stacked) {
  if (!stacked) return [sampleText("SETH RILEY", limit, 1400)];
  const sethLimit = Math.round(limit * (4 / 9));
  return [sampleText("SETH", sethLimit, 900), sampleText("RILEY", limit - sethLimit, 900)];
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
        const nextW = mount.clientWidth;
        const nextH = mount.clientHeight;
        if (nextW < 2 || nextH < 2) return false;
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH, false);
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        return true;
      };
      if (!resize()) {
        await new Promise((resolve) => {
          const wait = () => {
            if (disposed || resize()) resolve();
            else requestAnimationFrame(wait);
          };
          wait();
        });
      }
      if (disposed) return;

      let stacked = camera.aspect < 1;
      let lines = [];
      let groups = [];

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

      const dummy = new THREE.Object3D();
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const placeFragments = () => {
        camera.position.copy(targetPos);
        camera.lookAt(lookAt);
        camera.updateMatrixWorld(true);
        const visibleHeight = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * TARGET_Z;
        const viewWidth = visibleHeight * camera.aspect;
        const fill = stacked ? 0.85 : 0.7;
        const metrics = lines.map((line) => {
          const inkW = Math.max(line.maxX - line.minX, 1);
          const inkH = Math.max(line.maxY - line.minY, 1);
          const width = viewWidth * fill;
          const height = width * (inkH / inkW);
          return { inkW, inkH, width, height };
        });
        const gap = stacked ? Math.max(metrics[0].height, metrics[1].height) * 0.28 : 0;
        const stackHeight = stacked ? metrics[0].height + metrics[1].height + gap : metrics[0].height;
        groups.forEach((group) => {
          group.chosen.forEach((item, index) => {
            const lineIndex = lines.indexOf(item.line);
            const metric = metrics[lineIndex];
            const x = ((item.sample[0] - item.line.minX) / metric.inkW - 0.5) * metric.width;
            const localY = (0.5 - (item.sample[1] - item.line.minY) / metric.inkH) * metric.height;
            const y = stacked
              ? (lineIndex === 0 ? stackHeight / 2 - metric.height / 2 : -stackHeight / 2 + metric.height / 2) + localY
              : localY;
            const projected = new THREE.Vector3(x, y, 0).project(camera);
            ndc.set(projected.x, projected.y);
            raycaster.setFromCamera(ndc, camera);
            const depth = 2.3 + ((item.index * 47 + group.kind * 13) % 100) / 100 * 4.4;
            const position = raycaster.ray.origin.clone().add(raycaster.ray.direction.clone().multiplyScalar(depth));
            dummy.position.copy(position);
            dummy.lookAt(targetPos);
            dummy.rotateZ(((item.index * 17) % 8) * 0.03);
            const pixel = metric.width / Math.max(item.line.points.length ** 0.5, 1);
            dummy.scale.setScalar(Math.max(pixel * (stacked ? 0.78 : 0.48), 0.012) * (depth / TARGET_Z));
            dummy.updateMatrix();
            group.mesh.setMatrixAt(index, dummy.matrix);
          });
          group.mesh.instanceMatrix.needsUpdate = true;
        });
      };
      const buildName = () => {
        groups.forEach((group) => {
          scene.remove(group.mesh);
          group.mesh.dispose();
        });
        stacked = camera.aspect < 1;
        const fragmentLimit = stacked
          ? (isCoarsePointer() ? 1800 : 1600)
          : (isCoarsePointer() ? 640 : window.innerWidth < 1100 ? 1100 : 1500);
        lines = sampleGlyphs(fragmentLimit, stacked);
        const placed = [];
        lines.forEach((line) => {
          line.points.forEach((sample, index) => {
            placed.push({ sample, line, index });
          });
        });
        groups = geometries.map((geometry, kind) => {
          const chosen = placed.filter((_, index) => index % 5 === kind);
          const mesh = new THREE.InstancedMesh(geometry, materials[kind], Math.max(chosen.length, 1));
          mesh.count = chosen.length;
          scene.add(mesh);
          return { mesh, chosen, kind };
        });
        placeFragments();
      };
      buildName();

      let lastLook = document.documentElement.dataset.look;
      const onResize = () => {
        if (!resize()) return;
        if ((camera.aspect < 1) !== stacked) buildName();
        else placeFragments();
      };
      window.addEventListener("resize", onResize);
      const stageObserver = new ResizeObserver(onResize);
      stageObserver.observe(mount);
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
        window.removeEventListener("resize", onResize);
        stageObserver.disconnect();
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
