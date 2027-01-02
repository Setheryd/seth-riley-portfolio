'use client';

import { useEffect, useRef } from 'react';
import { homelab } from '@/app/data';

const MODEL_SLOTS = [
  { url: '/assets/models/desktop-tower.glb', position: [0, 1.15, 0], scale: 1.05 },
  { url: '/assets/models/circuit-board.glb', position: [2.1, 0.55, 0.8], scale: 0.9 },
  { url: '/assets/models/desk_computer.glb', position: [-2.2, 0.15, 1.1], scale: 0.7 },
  { url: '/assets/models/satelliteDish.glb', position: [0.2, 2.05, -1.6], scale: 0.55 },
  { url: '/assets/models/craft_speederA.glb', position: [-0.9, 1.7, -1.2], scale: 0.45 },
];

function fitModel(THREE, root, target) {
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const longest = Math.max(size.x, size.y, size.z, 0.001);
  root.scale.setScalar(target / longest);
  const fitted = new THREE.Box3().setFromObject(root);
  const center = fitted.getCenter(new THREE.Vector3());
  root.position.sub(center);
}

function metal(THREE, color) {
  return new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.32 });
}

function makeRack(THREE) {
  const group = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.35, 0.48), metal(THREE, 0x1b2836));
  group.add(frame);
  for (let i = 0; i < 5; i += 1) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.4), metal(THREE, 0x31465c));
    shelf.position.y = 0.48 - i * 0.22;
    group.add(shelf);
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.025, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0x5eead4, emissive: 0x134e4a })
    );
    led.position.set(0.24, shelf.position.y, 0.22);
    group.add(led);
  }
  return group;
}

function makeGpu(THREE) {
  const group = new THREE.Group();
  const card = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.38), metal(THREE, 0x243140));
  group.add(card);
  [-0.18, 0.18].forEach((x) => {
    const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 16), metal(THREE, 0x5eead4));
    fan.rotation.x = Math.PI / 2;
    fan.position.set(x, 0.06, 0);
    group.add(fan);
  });
  return group;
}

function makeSwitch(THREE) {
  const group = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 0.36), metal(THREE, 0x203040));
  group.add(body);
  for (let i = 0; i < 8; i += 1) {
    const port = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.04), metal(THREE, 0x9ad7ff));
    port.position.set(-0.35 + i * 0.1, 0, 0.18);
    group.add(port);
  }
  return group;
}

function makeChip(THREE) {
  const group = new THREE.Group();
  const die = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.42), metal(THREE, 0x1d4d46));
  group.add(die);
  for (let i = 0; i < 6; i += 1) {
    const pin = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 0.08), metal(THREE, 0xd6c27a));
    const offset = -0.2 + i * 0.08;
    pin.position.set(offset, -0.02, 0.24);
    group.add(pin.clone());
    pin.position.z = -0.24;
    group.add(pin);
  }
  return group;
}

export default function HomelabCanvas({ reduced }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let disposed = false;
    let renderer;
    let frame = 0;
    let cleanup = () => {};

    Promise.all([
      import('three'),
      import('three/examples/jsm/loaders/GLTFLoader.js'),
      import('three/examples/jsm/libs/meshopt_decoder.module.js'),
    ]).then(([THREE, loaderModule, meshoptModule]) => {
      if (disposed || !mount) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
      camera.position.set(0, 1.4, 6.2);

      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl') || probe.getContext('experimental-webgl');
      if (!gl) {
        mount.textContent = '3D view unavailable. Topology list is below.';
        return;
      }

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, canvas: document.createElement('canvas') });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
      mount.appendChild(renderer.domElement);

      const resize = () => {
        const width = mount.clientWidth || 640;
        const height = mount.clientHeight || 360;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      };
      resize();

      scene.add(new THREE.AmbientLight(0x9ad7ff, 0.7));
      const key = new THREE.PointLight(0x5eead4, 22, 24);
      key.position.set(2, 3, 4);
      scene.add(key);

      const particles = new THREE.BufferGeometry();
      const count = 420;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      }
      particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const points = new THREE.Points(
        particles,
        new THREE.PointsMaterial({ color: 0x67d4ff, size: 0.035, transparent: true, opacity: 0.7 })
      );
      scene.add(points);

      const nodeMeshes = {};
      homelab.nodes.forEach((node) => {
        const mesh = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.16, 1),
          new THREE.MeshStandardMaterial({
            color: 0x5eead4,
            emissive: 0x134e4a,
            metalness: 0.35,
            roughness: 0.28,
          })
        );
        mesh.position.set(...node.position);
        scene.add(mesh);
        nodeMeshes[node.id] = mesh;
      });

      const rack = makeRack(THREE);
      rack.position.set(0, 0.15, 0);
      scene.add(rack);
      const gpu = makeGpu(THREE);
      gpu.position.set(-1.15, -0.85, 0.4);
      scene.add(gpu);
      const networkSwitch = makeSwitch(THREE);
      networkSwitch.position.set(1.15, -0.9, 0.2);
      scene.add(networkSwitch);
      const chip = makeChip(THREE);
      chip.position.set(0.15, -1.15, 1.15);
      scene.add(chip);

      homelab.links.forEach(([from, to]) => {
        const start = nodeMeshes[from].position;
        const end = nodeMeshes[to].position;
        const geometry = new THREE.BufferGeometry().setFromPoints([start, end]);
        scene.add(new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0x67d4ff, transparent: true, opacity: 0.7 })));
      });

      const loader = new loaderModule.GLTFLoader();
      loader.setMeshoptDecoder(meshoptModule.MeshoptDecoder);
      const loadModels = () => {
        MODEL_SLOTS.forEach((slot) => {
          loader.load(
            slot.url,
            (gltf) => {
              if (disposed) return;
              const root = gltf.scene;
              fitModel(THREE, root, slot.scale);
              const holder = new THREE.Group();
              holder.position.set(...slot.position);
              holder.add(root);
              scene.add(holder);
            },
            undefined,
            () => {
              // Procedural rack, GPU, switch, and chip stay in the scene if a GLB fails.
            }
          );
        });
      };

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            loadModels();
            observer.disconnect();
          }
        },
        { rootMargin: '200px' }
      );
      observer.observe(mount);

      const onScroll = () => {
        const rect = mount.getBoundingClientRect();
        const progress = Math.min(Math.max((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0), 1);
        camera.position.z = 6.4 - progress * 1.6;
        camera.position.y = 1.2 + progress * 0.5;
        camera.lookAt(0, 0.2, 0);
      };
      onScroll();

      const animate = (time) => {
        if (disposed) return;
        if (!reduced) {
          points.rotation.y = time * 0.00005;
          rack.rotation.y = time * 0.00015;
          onScroll();
          frame = window.requestAnimationFrame(animate);
        }
        renderer.render(scene, camera);
      };

      window.addEventListener('resize', resize);
      window.addEventListener('scroll', onScroll, { passive: true });
      if (reduced) renderer.render(scene, camera);
      else frame = window.requestAnimationFrame(animate);

      cleanup = () => {
        observer.disconnect();
        window.cancelAnimationFrame(frame);
        window.removeEventListener('resize', resize);
        window.removeEventListener('scroll', onScroll);
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [reduced]);

  return <div ref={mountRef} className="homelab-canvas" aria-hidden="true" />;
}
