"use client";

import { useEffect, useRef, useState } from "react";
import { claimScene, onScrollFrame, releaseScene, sectionProgress } from "@/app/lib/fx";

const PARTS = [
  { id: "compute", label: "Compute", node: "Sentinel", assembled: [0, 0.55, 0], slide: [0, 0.55, 1.35], topology: [0, 0.2, 0] },
  { id: "storage", label: "Storage", node: "Pilot", assembled: [0, -0.05, 0], slide: [0.15, -0.05, 1.7], topology: [-2.15, -0.45, 0.4] },
  { id: "network", label: "Network", node: "AccelingPC", assembled: [0, 1.15, 0], slide: [0, 1.15, 1.15], topology: [2.1, -0.2, 0.3] },
  { id: "power", label: "Power", node: "Droplet", assembled: [0.92, 0.1, 0.15], slide: [1.7, 0.1, 0.9], topology: [0.1, 1.35, -0.6] },
];

function lerp(a, b, t) { return a + (b - a) * t; }
function mix(from, to, t) { return from.map((value, index) => lerp(value, to[index], t)); }

function metal(THREE, color, extras = {}) {
  return new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.32, ...extras });
}

function addChassis(THREE, group, height, bays) {
  group.add(new THREE.Mesh(new THREE.BoxGeometry(1.28, height, 0.92), metal(THREE, 0x243140)));
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.3, height * 0.92, 0.04), metal(THREE, 0x3a5164));
  bezel.position.z = 0.47;
  group.add(bezel);
  for (let i = 0; i < bays; i += 1) {
    const bay = new THREE.Mesh(new THREE.BoxGeometry(0.16, height * 0.55, 0.03), metal(THREE, 0x0d141c));
    bay.position.set(-0.48 + i * 0.2, 0, 0.5);
    group.add(bay);
  }
  for (let i = 0; i < 6; i += 1) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.015, 0.02), metal(THREE, 0x8aa0b4));
    vent.position.set(0.38, -height * 0.28 + i * 0.035, 0.5);
    group.add(vent);
  }
  const leds = [];
  [0x5eead4, 0xfbbf24, 0x7dd3fc].forEach((color, index) => {
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.2 }));
    led.position.set(0.52, height * 0.22 - index * 0.08, 0.5);
    group.add(led);
    leds.push(led);
  });
  return leds;
}

function addSwitch(THREE, group) {
  group.add(new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.22, 0.7), metal(THREE, 0x1d2c3a)));
  const leds = [];
  for (let i = 0; i < 12; i += 1) {
    const port = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.04), metal(THREE, 0x0b1218));
    port.position.set(-0.52 + i * 0.09, -0.02, 0.37);
    group.add(port);
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 6), new THREE.MeshStandardMaterial({ color: 0x5eead4, emissive: 0x5eead4, emissiveIntensity: 1 }));
    led.position.set(-0.52 + i * 0.09, 0.06, 0.37);
    group.add(led);
    leds.push(led);
  }
  for (let i = 0; i < 4; i += 1) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.4 + i * 0.22, 0.02, 0.38),
      new THREE.Vector3(-0.3 + i * 0.22, -0.28, 0.62),
      new THREE.Vector3(-0.15 + i * 0.18, -0.55, 0.4),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.012, 5, false), metal(THREE, 0xc4a574, { metalness: 0.2 })));
  }
  return leds;
}

function addPdu(THREE, group) {
  group.add(new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.8, 0.12), metal(THREE, 0x2c3c4c)));
  const leds = [];
  for (let i = 0; i < 8; i += 1) {
    const outlet = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.03), metal(THREE, 0x0c1218));
    outlet.position.set(0, 0.7 - i * 0.2, 0.07);
    group.add(outlet);
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 6), new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xfbbf24, emissiveIntensity: 0.8 }));
    led.position.set(0.05, 0.7 - i * 0.2, 0.08);
    group.add(led);
    leds.push(led);
  }
  return leds;
}

function addRackFrame(THREE) {
  const rack = new THREE.Group();
  const postMat = metal(THREE, 0x4d6478);
  [-0.78, 0.78].forEach((x) => {
    [-0.48, 0.48].forEach((z) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.1, 0.06), postMat);
      post.position.set(x, 0.15, z);
      rack.add(post);
    });
  });
  for (let i = 0; i < 12; i += 1) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.02, 0.9), postMat);
    rail.position.set(0, -1.35 + i * 0.28, 0);
    rack.add(rail);
  }
  return rack;
}

export default function RackScene() {
  const mountRef = useRef(null);
  const labelRefs = useRef({});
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
      camera.position.set(1.8, 0.8, 6.4);
      camera.lookAt(0, 0.1, 0);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      mount.appendChild(renderer.domElement);
      renderer.domElement.style.touchAction = "pan-y";
      renderer.domElement.style.pointerEvents = "none";
      const onLost = (event) => event.preventDefault();
      renderer.domElement.addEventListener("webglcontextlost", onLost);
      claimScene("rack", () => {
        disposed = true;
        cancelAnimationFrame(frame);
        renderer.dispose();
      });
      scene.add(new THREE.AmbientLight(0xd7e6f2, 0.75));
      const key = new THREE.DirectionalLight(0xffffff, 1.25);
      key.position.set(2, 3, 4);
      scene.add(key);

      const rack = addRackFrame(THREE);
      scene.add(rack);
      const leds = [];
      const groups = PARTS.map((part) => {
        const group = new THREE.Group();
        if (part.id === "compute") leds.push(...addChassis(THREE, group, 0.42, 4));
        else if (part.id === "storage") leds.push(...addChassis(THREE, group, 0.5, 6));
        else if (part.id === "network") leds.push(...addSwitch(THREE, group));
        else leds.push(...addPdu(THREE, group));
        group.position.set(...part.assembled);
        scene.add(group);
        return group;
      });

      const lines = new THREE.Group();
      scene.add(lines);
      const resize = () => {
        const width = mount.clientWidth || 800;
        const height = mount.clientHeight || 480;
        camera.aspect = width / Math.max(height, 1);
        camera.position.set(camera.aspect < 0.85 ? 0 : 1.8, 0.8, camera.aspect < 0.85 ? 9.6 : 6.4);
        camera.lookAt(0, 0.2, 0);
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      };
      resize();

      const placeLabels = () => {
        PARTS.forEach((part, index) => {
          const label = labelRefs.current[part.id];
          if (!label) return;
          const projected = groups[index].position.clone().project(camera);
          label.style.transform = `translate(${(projected.x * 0.5 + 0.5) * mount.clientWidth}px, ${(-projected.y * 0.5 + 0.5) * mount.clientHeight}px)`;
        });
      };

      let last = "";
      const render = (time) => {
        if (disposed) return;
        frame = requestAnimationFrame(render);
        if (document.visibilityState !== "visible") return;
        const progress = sectionProgress(section);
        const explode = Math.min(progress / 0.42, 1);
        const reform = Math.min(Math.max((progress - 0.48) / 0.42, 0), 1);
        PARTS.forEach((part, index) => {
          groups[index].position.set(...mix(mix(part.assembled, part.slide, explode), part.topology, reform));
        });
        rack.visible = reform < 0.85;
        leds.forEach((led, index) => {
          led.material.emissiveIntensity = 0.4 + Math.abs(Math.sin(time * 0.004 + index)) * 1.1;
        });
        while (lines.children.length) {
          const child = lines.children.pop();
          child.geometry?.dispose();
          child.material?.dispose();
        }
        if (reform > 0.7) {
          [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3]].forEach(([a, b]) => {
            const geometry = new THREE.BufferGeometry().setFromPoints([groups[a].position, groups[b].position]);
            lines.add(new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0x67d4ff, transparent: true, opacity: reform })));
          });
        }
        const next = reform > 0.7 ? "Home-lab topology" : explode > 0.2 ? "Exploded" : "Assembled";
        if (next !== last) {
          last = next;
          setPhase(next);
        }
        placeLabels();
        renderer.render(scene, camera);
      };
      render(0);
      window.addEventListener("resize", resize);
      cleanup = () => {
        window.removeEventListener("resize", resize);
        renderer.domElement.removeEventListener("webglcontextlost", onLost);
        releaseScene("rack");
      };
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
      {PARTS.map((part) => (
        <span key={part.id} className="rack-float-label" ref={(node) => { labelRefs.current[part.id] = node; }}>
          {phase === "Home-lab topology" ? part.node : part.label}
        </span>
      ))}
      <p className="scene-hud">{phase}</p>
    </div>
  );
}
