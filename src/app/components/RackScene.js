"use client";

import { useEffect, useRef, useState } from "react";

const PARTS = [
  { id: "compute", label: "Compute", node: "Sentinel", assembled: [0, 0.55, 0], slide: [0, 0.55, 1.35], topology: [0, 0.2, 0] },
  { id: "storage", label: "Storage", node: "Pilot", assembled: [0, -0.05, 0], slide: [0.15, -0.05, 1.7], topology: [-2.15, -0.45, 0.4] },
  { id: "network", label: "Network", node: "AccelingPC", assembled: [0, 1.15, 0], slide: [0, 1.15, 1.15], topology: [2.1, -0.2, 0.3] },
  { id: "power", label: "Power", node: "Droplet", assembled: [0.92, 0.1, 0.15], slide: [1.7, 0.1, 0.9], topology: [0.1, 1.35, -0.6] },
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mix(from, to, t) {
  return from.map((value, index) => lerp(value, to[index], t));
}

function colors() {
  const look = document.documentElement.dataset.look || "clean";
  if (look === "cinematic") return { metal: 0x8aa0b8, accent: 0x7ee0d6, led: 0xf0b429 };
  if (look === "console") return { metal: 0x7f97ad, accent: 0x5eead4, led: 0xfbbf24 };
  return { metal: 0x3f3f46, accent: 0x297a3a, led: 0x297a3a };
}

export default function RackScene() {
  const mountRef = useRef(null);
  const [phase, setPhase] = useState("Assembled");

  useEffect(() => {
    const mount = mountRef.current;
    const section = mount?.closest(".rack-section");
    if (!mount || !section) return undefined;
    let disposed = false;
    let frame = 0;
    let renderer;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (disposed || !mount) return;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
      camera.position.set(1.6, 0.7, 6.2);
      camera.lookAt(0, 0.1, 0);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.4));
      mount.appendChild(renderer.domElement);
      scene.add(new THREE.AmbientLight(0xffffff, 0.8));
      const key = new THREE.DirectionalLight(0xffffff, 1.2);
      key.position.set(2, 3, 4);
      scene.add(key);

      const tone = colors();
      const metal = (color) => new THREE.MeshStandardMaterial({ color, metalness: 0.5, roughness: 0.35 });
      const rack = new THREE.Group();
      [[-0.78], [0.78]].forEach(([x]) => {
        [-0.48, 0.48].forEach((z) => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.1, 0.06), metal(tone.metal));
          post.position.set(x, 0.15, z);
          rack.add(post);
        });
      });
      scene.add(rack);

      const groups = PARTS.map((part) => {
        const group = new THREE.Group();
        const height = part.id === "network" ? 0.22 : part.id === "power" ? 1.6 : 0.42;
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(part.id === "power" ? 0.18 : 1.28, height, part.id === "power" ? 0.14 : 0.9),
          metal(tone.metal)
        );
        group.add(body);
        const led = new THREE.Mesh(
          new THREE.SphereGeometry(0.03, 8, 8),
          new THREE.MeshStandardMaterial({ color: tone.led, emissive: tone.led, emissiveIntensity: 1 })
        );
        led.position.set(0.4, 0.08, 0.48);
        group.add(led);
        group.position.set(...part.assembled);
        scene.add(group);
        return group;
      });

      const resize = () => {
        const width = mount.clientWidth || 800;
        const height = mount.clientHeight || 480;
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      };
      resize();

      let last = "";
      const render = () => {
        if (disposed) return;
        frame = requestAnimationFrame(render);
        const rect = section.getBoundingClientRect();
        const span = Math.max(section.offsetHeight - window.innerHeight, 1);
        const progress = Math.min(Math.max(-rect.top / span, 0), 1);
        const explode = Math.min(progress / 0.42, 1);
        const reform = Math.min(Math.max((progress - 0.48) / 0.42, 0), 1);
        PARTS.forEach((part, index) => {
          const slid = mix(part.assembled, part.slide, explode);
          groups[index].position.set(...mix(slid, part.topology, reform));
        });
        rack.visible = reform < 0.85;
        const next = reform > 0.7 ? "Home-lab topology" : explode > 0.2 ? "Exploded" : "Assembled";
        if (next !== last) {
          last = next;
          setPhase(next);
        }
        renderer.render(scene, camera);
      };
      render();
      window.addEventListener("resize", resize);
      cleanup = () => window.removeEventListener("resize", resize);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cleanup();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, []);

  return (
    <div className="scene-stage rack-stage" data-rack-phase={phase}>
      <div ref={mountRef} className="scene-canvas" aria-hidden="true" />
      <p className="scene-hud">{phase}</p>
      <ul className="rack-legend">
        {PARTS.map((part) => (
          <li key={part.id}>{phase === "Home-lab topology" ? part.node : part.label}</li>
        ))}
      </ul>
    </div>
  );
}
