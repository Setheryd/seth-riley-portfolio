'use client';

import { useEffect, useRef, useState } from 'react';

const PARTS = [
  { id: 'compute', label: 'Compute', assembled: [0, 0.72, 0], exploded: [-1.8, 1.5, 0.6], topology: [0, 0.35, 0], node: 'Sentinel' },
  { id: 'storage', label: 'Storage', assembled: [0, 0.18, 0], exploded: [1.9, 0.7, -0.4], topology: [-2.1, -0.35, 0.8], node: 'Pilot' },
  { id: 'network', label: 'Network', assembled: [0, -0.32, 0], exploded: [-1.7, -1.1, -0.5], topology: [2.05, -0.15, 0.6], node: 'AccelingPC' },
  { id: 'power', label: 'Power', assembled: [0, -0.86, 0], exploded: [1.6, -1.45, 0.7], topology: [0.15, 1.35, -1.1], node: 'Droplet' },
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mix(from, to, t) {
  return from.map((value, index) => lerp(value, to[index], t));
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

    import('three').then((THREE) => {
      if (disposed || !mount) return;
      const probe = document.createElement('canvas');
      if (!probe.getContext('webgl')) {
        mount.textContent = '3D view unavailable.';
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
      camera.position.set(0, 0.4, 6.4);
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
      mount.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xb9e7ff, 0.7));
      const key = new THREE.DirectionalLight(0x5eead4, 1.3);
      key.position.set(2, 3, 4);
      scene.add(key);

      const rack = new THREE.Group();
      const shell = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 2.3, 0.9),
        new THREE.MeshStandardMaterial({ color: 0x1b2836, metalness: 0.5, roughness: 0.35, transparent: true, opacity: 0.35 })
      );
      rack.add(shell);
      scene.add(rack);

      const groups = PARTS.map((part, index) => {
        const group = new THREE.Group();
        const color = [0x7dd3fc, 0x5eead4, 0xfbbf24, 0x93c5fd][index];
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(1.15, 0.38, 0.7),
          new THREE.MeshStandardMaterial({ color, metalness: 0.4, roughness: 0.32 })
        );
        group.add(mesh);
        group.position.set(...part.assembled);
        scene.add(group);
        return group;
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
      const render = () => {
        if (disposed) return;
        frame = window.requestAnimationFrame(render);
        if (!visible) return;
        resize();
        const progress = readProgress();
        const explode = Math.min(progress / 0.42, 1);
        const reform = Math.min(Math.max((progress - 0.48) / 0.42, 0), 1);
        PARTS.forEach((part, index) => {
          const exploded = mix(part.assembled, part.exploded, explode);
          const next = mix(exploded, part.topology, reform);
          groups[index].position.set(...next);
        });
        shell.material.opacity = 0.35 * (1 - explode);
        rack.visible = reform < 0.85;
        lines.clear();
        if (reform > 0.7) {
          const pairs = [
            [0, 1],
            [0, 2],
            [0, 3],
            [1, 2],
            [2, 3],
          ];
          pairs.forEach(([a, b]) => {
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
      render();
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
