'use client';

import { useEffect, useRef, useState } from 'react';

const PARTS = [
  { id: 'compute', label: 'Compute', assembled: [0, 0.55, 0], slide: [0, 0.55, 1.35], topology: [0, 0.2, 0], node: 'Sentinel' },
  { id: 'storage', label: 'Storage', assembled: [0, -0.05, 0], slide: [0.15, -0.05, 1.7], topology: [-2.15, -0.45, 0.4], node: 'Pilot' },
  { id: 'network', label: 'Network', assembled: [0, 1.15, 0], slide: [0, 1.15, 1.15], topology: [2.1, -0.2, 0.3], node: 'AccelingPC' },
  { id: 'power', label: 'Power', assembled: [0.92, 0.1, 0.15], slide: [1.7, 0.1, 0.9], topology: [0.1, 1.35, -0.6], node: 'Droplet' },
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mix(from, to, t) {
  return from.map((value, index) => lerp(value, to[index], t));
}

function metal(THREE, color, extras = {}) {
  return new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.32, ...extras });
}

function addChassis(THREE, group, height, bays) {
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.28, height, 0.92), metal(THREE, 0x1c2834));
  group.add(body);
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.3, height * 0.92, 0.04), metal(THREE, 0x2a3b4c));
  bezel.position.z = 0.47;
  group.add(bezel);
  for (let i = 0; i < bays; i += 1) {
    const bay = new THREE.Mesh(new THREE.BoxGeometry(0.16, height * 0.55, 0.03), metal(THREE, 0x0d141c));
    bay.position.set(-0.48 + i * 0.2, 0, 0.5);
    group.add(bay);
  }
  for (let i = 0; i < 6; i += 1) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.015, 0.02), metal(THREE, 0x6d8294));
    vent.position.set(0.38, -height * 0.28 + i * 0.035, 0.5);
    group.add(vent);
  }
  const leds = [];
  [0x5eead4, 0xfbbf24, 0x7dd3fc].forEach((color, index) => {
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.025, 8, 8),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.2 })
    );
    led.position.set(0.52, height * 0.22 - index * 0.08, 0.5);
    group.add(led);
    leds.push(led);
  });
  return leds;
}

function addSwitch(THREE, group) {
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.22, 0.7), metal(THREE, 0x17232e));
  group.add(body);
  const leds = [];
  for (let i = 0; i < 12; i += 1) {
    const port = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.04), metal(THREE, 0x0b1218));
    port.position.set(-0.52 + i * 0.09, -0.02, 0.37);
    group.add(port);
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.012, 6, 6),
      new THREE.MeshStandardMaterial({ color: 0x5eead4, emissive: 0x5eead4, emissiveIntensity: 1 })
    );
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
    const cable = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.012, 5, false), metal(THREE, 0xc4a574, { metalness: 0.2 }));
    group.add(cable);
  }
  return leds;
}

function addPdu(THREE, group) {
  const strip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.8, 0.12), metal(THREE, 0x243140));
  group.add(strip);
  const leds = [];
  for (let i = 0; i < 8; i += 1) {
    const outlet = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.03), metal(THREE, 0x0c1218));
    outlet.position.set(0, 0.7 - i * 0.2, 0.07);
    group.add(outlet);
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.012, 6, 6),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xfbbf24, emissiveIntensity: 0.8 })
    );
    led.position.set(0.05, 0.7 - i * 0.2, 0.08);
    group.add(led);
    leds.push(led);
  }
  return leds;
}

function addRackFrame(THREE) {
  const rack = new THREE.Group();
  const postMat = metal(THREE, 0x314456);
  [[-0.78, 0], [0.78, 0]].forEach(([x]) => {
    [-0.48, 0.48].forEach((z) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.1, 0.06), postMat);
      post.position.set(x, 0.15, z);
      rack.add(post);
    });
  });
  for (let i = 0; i < 8; i += 1) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.025, 0.9), postMat);
    rail.position.set(0, -1.25 + i * 0.4, 0);
    rack.add(rail);
  }
  return rack;
}

export default function ExplodedServer() {
  const mountRef = useRef(null);
  const labelRefs = useRef({});
  const [phase, setPhase] = useState('Assembled');

  useEffect(() => {
    const mount = mountRef.current;
    const section = mount?.closest('.explode');
    if (!mount || !section) return undefined;

    let disposed = false;
    let renderer;
    let frame = 0;
    let visible = true;
    let cleanup = () => {};

    Promise.all([
      import('three'),
      import('three/examples/jsm/loaders/GLTFLoader.js'),
      import('three/examples/jsm/libs/meshopt_decoder.module.js'),
    ]).then(([THREE, loaderModule, meshoptModule]) => {
      if (disposed || !mount) return;
      const probe = document.createElement('canvas');
      if (!probe.getContext('webgl')) {
        mount.textContent = '3D view unavailable.';
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
      camera.position.set(1.6, 0.7, 6.2);
      camera.lookAt(0, 0.1, 0);
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
      mount.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xb9e7ff, 0.72));
      const key = new THREE.DirectionalLight(0x5eead4, 1.35);
      key.position.set(2, 3, 4);
      scene.add(key);

      const rack = addRackFrame(THREE);
      scene.add(rack);

      const leds = [];
      const groups = PARTS.map((part) => {
        const group = new THREE.Group();
        if (part.id === 'compute') leds.push(...addChassis(THREE, group, 0.42, 4));
        else if (part.id === 'storage') leds.push(...addChassis(THREE, group, 0.5, 6));
        else if (part.id === 'network') leds.push(...addSwitch(THREE, group));
        else leds.push(...addPdu(THREE, group));
        group.position.set(...part.assembled);
        scene.add(group);
        return group;
      });

      const loader = new loaderModule.GLTFLoader();
      loader.setMeshoptDecoder(meshoptModule.MeshoptDecoder);
      loader.load('/assets/models/circuit-board.glb', (gltf) => {
        if (disposed) return;
        const root = gltf.scene;
        root.scale.setScalar(0.55);
        root.position.set(0, 0.02, 0.1);
        groups[1].add(root);
      });
      loader.load('/assets/models/desktop-tower.glb', (gltf) => {
        if (disposed) return;
        const root = gltf.scene;
        const box = new THREE.Box3().setFromObject(root);
        const size = box.getSize(new THREE.Vector3());
        root.scale.setScalar(0.7 / Math.max(size.x, size.y, size.z, 0.001));
        root.position.set(-1.35, -0.7, 0.2);
        scene.add(root);
      });

      const lines = new THREE.Group();
      scene.add(lines);

      const resize = () => {
        const width = mount.clientWidth || window.innerWidth;
        const height = mount.clientHeight || window.innerHeight;
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      };
      resize();

      const readProgress = () => {
        const rect = section.getBoundingClientRect();
        const span = Math.max(section.offsetHeight - window.innerHeight, 1);
        return Math.min(Math.max(-rect.top / span, 0), 1);
      };

      const placeLabels = () => {
        PARTS.forEach((part, index) => {
          const label = labelRefs.current[part.id];
          if (!label) return;
          const projected = groups[index].position.clone().project(camera);
          const x = (projected.x * 0.5 + 0.5) * mount.clientWidth;
          const y = (-projected.y * 0.5 + 0.5) * mount.clientHeight;
          label.style.transform = `translate(${x}px, ${y}px)`;
        });
      };

      const observer = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
      });
      observer.observe(section);

      let lastPhase = '';
      const render = (time) => {
        if (disposed) return;
        frame = window.requestAnimationFrame(render);
        if (!visible) return;
        resize();
        const progress = readProgress();
        const explode = Math.min(progress / 0.42, 1);
        const reform = Math.min(Math.max((progress - 0.48) / 0.42, 0), 1);
        PARTS.forEach((part, index) => {
          const slid = mix(part.assembled, part.slide, explode);
          const next = mix(slid, part.topology, reform);
          groups[index].position.set(...next);
        });
        rack.visible = reform < 0.8;
        leds.forEach((led, index) => {
          led.material.emissiveIntensity = 0.35 + Math.abs(Math.sin(time * 0.004 + index)) * 1.1;
        });
        lines.clear();
        if (reform > 0.7) {
          [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3]].forEach(([a, b]) => {
            const geometry = new THREE.BufferGeometry().setFromPoints([groups[a].position, groups[b].position]);
            lines.add(new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0x67d4ff, transparent: true, opacity: reform })));
          });
        }
        const nextPhase = reform > 0.7 ? 'Home-lab topology' : explode > 0.2 ? 'Exploded' : 'Assembled';
        if (nextPhase !== lastPhase) {
          lastPhase = nextPhase;
          setPhase(nextPhase);
        }
        placeLabels();
        renderer.render(scene, camera);
      };

      window.addEventListener('resize', resize);
      render(0);
      cleanup = () => {
        observer.disconnect();
        window.cancelAnimationFrame(frame);
        window.removeEventListener('resize', resize);
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div className="explode-stage" data-explode-phase={phase}>
      <div ref={mountRef} className="explode-canvas" aria-hidden="true" />
      {PARTS.map((part) => (
        <span
          key={part.id}
          className="explode-label"
          ref={(node) => {
            labelRefs.current[part.id] = node;
          }}
        >
          {phase === 'Home-lab topology' ? part.node : part.label}
        </span>
      ))}
      <p className="explode-caption">{phase}</p>
    </div>
  );
}
