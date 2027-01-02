'use client';

import { useEffect, useRef, useState } from 'react';

const REVEAL_CAMERA = { x: 0, y: 0.15, z: 7.2 };

function sampleName() {
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 180;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  ctx.font = '700 108px IBM Plex Sans, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SETH RILEY', 360, 96);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const points = [];
  for (let y = 8; y < canvas.height; y += 7) {
    for (let x = 8; x < canvas.width; x += 7) {
      if (pixels[(y * canvas.width + x) * 4 + 3] > 140) points.push([x, y]);
    }
  }
  return points;
}

export default function AnamorphicReveal() {
  const sectionRef = useRef(null);
  const mountRef = useRef(null);
  const [caption, setCaption] = useState('Scattered');

  useEffect(() => {
    const mount = mountRef.current;
    const section = sectionRef.current?.closest('.anamorphic');
    if (!mount || !section) return undefined;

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

      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl') || probe.getContext('experimental-webgl');
      if (!gl) {
        mount.textContent = '3D view unavailable. The name is SETH RILEY.';
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      mount.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xb9e7ff, 0.7));
      const key = new THREE.DirectionalLight(0x5eead4, 1.4);
      key.position.set(2, 3, 4);
      scene.add(key);

      const resize = () => {
        const width = mount.clientWidth || 640;
        const height = mount.clientHeight || 420;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      };
      resize();

      const points = sampleName();
      const reveal = new THREE.Vector3(REVEAL_CAMERA.x, REVEAL_CAMERA.y, REVEAL_CAMERA.z);
      const placements = points.map(([x, y], index) => {
        const target = new THREE.Vector3((x / 720 - 0.5) * 6.1, (0.5 - y / 180) * 1.55, 0);
        const direction = target.clone().sub(reveal).normalize();
        const depth = 1.5 + ((index * 47) % 100) / 100 * 4.6;
        const position = reveal.clone().add(direction.multiplyScalar(depth));
        return { position, depth, kind: index % 4 };
      });

      const geometries = [
        new THREE.BoxGeometry(1, 0.28, 0.7),
        new THREE.TetrahedronGeometry(0.55, 0),
        new THREE.CylinderGeometry(0.12, 0.12, 1.1, 6),
        new THREE.BoxGeometry(0.7, 0.7, 0.08),
      ];
      const materials = [
        new THREE.MeshStandardMaterial({ color: 0x7dd3fc, metalness: 0.45, roughness: 0.35 }),
        new THREE.MeshStandardMaterial({ color: 0x5eead4, metalness: 0.2, roughness: 0.4 }),
        new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.3, roughness: 0.45 }),
        new THREE.MeshStandardMaterial({ color: 0x93c5fd, metalness: 0.5, roughness: 0.3 }),
      ];

      const dummy = new THREE.Object3D();
      geometries.forEach((geometry, kind) => {
        const items = placements.filter((item) => item.kind === kind);
        const mesh = new THREE.InstancedMesh(geometry, materials[kind], items.length);
        items.forEach((item, index) => {
          dummy.position.copy(item.position);
          dummy.lookAt(reveal);
          const scale = item.depth * 0.016;
          dummy.scale.setScalar(scale);
          dummy.updateMatrix();
          mesh.setMatrixAt(index, dummy.matrix);
        });
        mesh.instanceMatrix.needsUpdate = true;
        scene.add(mesh);
      });

      const loader = new loaderModule.GLTFLoader();
      loader.setMeshoptDecoder(meshoptModule.MeshoptDecoder);
      const modelUrls = [
        '/assets/models/desktop-tower.glb',
        '/assets/models/circuit-board.glb',
        '/assets/models/desk_computer.glb',
        '/assets/models/satelliteDish.glb',
      ];
      const debris = [
        [-2.4, 1.3, 1.4],
        [2.5, -1.2, 0.6],
        [-2.1, -1.4, -0.8],
        [2.2, 1.4, -1.1],
      ];
      modelUrls.forEach((url, index) => {
        loader.load(url, (gltf) => {
          if (disposed) return;
          const root = gltf.scene;
          const box = new THREE.Box3().setFromObject(root);
          const size = box.getSize(new THREE.Vector3());
          const longest = Math.max(size.x, size.y, size.z, 0.001);
          root.scale.setScalar(0.55 / longest);
          root.position.set(...debris[index]);
          scene.add(root);
        });
      });

      const setCamera = (angle) => {
        const radius = 7.2;
        camera.position.set(Math.sin(angle) * radius, 0.15 + Math.sin(angle * 0.5) * 0.25, Math.cos(angle) * radius);
        camera.lookAt(0, 0, 0);
        const aligned = Math.abs(angle) < 0.07;
        setCaption(aligned ? 'Aligned' : 'Scattered');
      };

      const readProgress = () => {
        const rect = section.getBoundingClientRect();
        const span = Math.max(section.offsetHeight - window.innerHeight, 1);
        return Math.min(Math.max(-rect.top / span, 0), 1);
      };

      const render = () => {
        if (disposed) return;
        const progress = readProgress();
        resize();
        const angle = (progress - 0.5) * 2.8;
        setCamera(angle);
        renderer.render(scene, camera);
        frame = window.requestAnimationFrame(render);
      };

      window.addEventListener('resize', resize);
      render();

      cleanup = () => {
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
    <div ref={sectionRef} className="anamorphic-stage" data-reveal-state={caption}>
      <div ref={mountRef} className="anamorphic-canvas" aria-hidden="true" />
      <p className="anamorphic-caption" aria-live="polite">
        {caption}
      </p>
    </div>
  );
}
