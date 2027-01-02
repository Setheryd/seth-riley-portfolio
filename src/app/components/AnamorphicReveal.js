'use client';

import { useEffect, useRef, useState } from 'react';

const CAMERA_Z = 7.4;

function sampleName() {
  const canvas = document.createElement('canvas');
  canvas.width = 980;
  canvas.height = 240;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  ctx.font = '700 148px IBM Plex Sans, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SETH RILEY', 490, 124);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const points = [];
  for (let y = 4; y < canvas.height; y += 4) {
    for (let x = 4; x < canvas.width; x += 4) {
      if (pixels[(y * canvas.width + x) * 4 + 3] > 140) points.push([x, y]);
    }
  }
  const cap = 560;
  if (points.length <= cap) return points;
  const stride = Math.ceil(points.length / cap);
  return points.filter((_, index) => index % stride === 0);
}

function snapAngle(progress) {
  const raw = (progress - 0.5) * 3.15;
  const hold = 0.18;
  if (Math.abs(raw) >= hold) return raw;
  const t = Math.abs(raw) / hold;
  return raw * t * t;
}

export default function AnamorphicReveal() {
  const sectionRef = useRef(null);
  const mountRef = useRef(null);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    const section = sectionRef.current?.closest('.anamorphic');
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
      const gl = probe.getContext('webgl') || probe.getContext('experimental-webgl');
      if (!gl) {
        mount.textContent = '3D view unavailable. The name is SETH RILEY.';
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
      mount.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xb9e7ff, 0.62));
      const key = new THREE.DirectionalLight(0x5eead4, 1.5);
      key.position.set(2, 3, 4);
      scene.add(key);

      const resize = () => {
        const width = mount.clientWidth || window.innerWidth;
        const height = mount.clientHeight || window.innerHeight;
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      };
      resize();

      const points = sampleName();
      const reveal = new THREE.Vector3(0, 0.05, CAMERA_Z);
      const visibleHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * CAMERA_Z;
      const nameWidth = visibleHeight * camera.aspect * 0.78;
      const nameHeight = nameWidth * (240 / 980);

      const placements = points.map(([x, y], index) => {
        const target = new THREE.Vector3((x / 980 - 0.5) * nameWidth, (0.5 - y / 240) * nameHeight, 0);
        const direction = target.clone().sub(reveal).normalize();
        const depth = 1.15 + ((index * 53) % 100) / 100 * 5.35;
        const position = reveal.clone().add(direction.multiplyScalar(depth));
        return { position, depth, kind: index % 4 };
      });

      const geometries = [
        new THREE.BoxGeometry(1, 0.16, 0.62),
        new THREE.CylinderGeometry(0.07, 0.07, 1.05, 6),
        new THREE.BoxGeometry(0.12, 0.12, 0.42),
        new THREE.TetrahedronGeometry(0.48, 0),
      ];
      const materials = [
        new THREE.MeshStandardMaterial({ color: 0x1f7a45, metalness: 0.25, roughness: 0.42, emissive: 0x062414 }),
        new THREE.MeshStandardMaterial({ color: 0xb87333, metalness: 0.85, roughness: 0.28, emissive: 0x2a1408 }),
        new THREE.MeshStandardMaterial({ color: 0xe0b84a, metalness: 0.95, roughness: 0.18, emissive: 0x2a2208 }),
        new THREE.MeshPhysicalMaterial({
          color: 0xd7f3ff,
          metalness: 0.05,
          roughness: 0.08,
          transmission: 0.35,
          thickness: 0.2,
          iridescence: 1,
          iridescenceIOR: 1.3,
          transparent: true,
          opacity: 0.82,
        }),
      ];

      const dummy = new THREE.Object3D();
      geometries.forEach((geometry, kind) => {
        const items = placements.filter((item) => item.kind === kind);
        const mesh = new THREE.InstancedMesh(geometry, materials[kind], items.length);
        items.forEach((item, index) => {
          dummy.position.copy(item.position);
          dummy.lookAt(reveal);
          dummy.rotateZ(((index * 17) % 10) * 0.04);
          const scale = item.depth * 0.017;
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
        [-5.2, 2.6, -2.8],
        [5.4, 2.4, -3.0],
        [-5.0, -2.8, -3.1],
        [5.1, -2.6, -2.7],
      ];
      const cloud = new THREE.Vector3();
      placements.forEach((item) => cloud.add(item.position));
      cloud.multiplyScalar(1 / Math.max(placements.length, 1));

      const scatter = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.16, 0.05, 0.1),
        new THREE.MeshStandardMaterial({ color: 0x1b6b3a, metalness: 0.3, roughness: 0.4 }),
        140
      );
      for (let i = 0; i < 140; i += 1) {
        dummy.position.set(((i * 17) % 100) / 100 * 9 - 4.5, ((i * 29) % 100) / 100 * 5 - 2.5, ((i * 13) % 100) / 100 * 6 - 2.4);
        dummy.rotation.set(i * 0.2, i * 0.13, i * 0.07);
        dummy.scale.setScalar(0.7 + (i % 5) * 0.18);
        dummy.updateMatrix();
        scatter.setMatrixAt(i, dummy.matrix);
      }
      scatter.instanceMatrix.needsUpdate = true;
      scene.add(scatter);

      modelUrls.forEach((url, index) => {
        loader.load(url, (gltf) => {
          if (disposed) return;
          const root = gltf.scene;
          const box = new THREE.Box3().setFromObject(root);
          const size = box.getSize(new THREE.Vector3());
          const longest = Math.max(size.x, size.y, size.z, 0.001);
          root.scale.setScalar(0.7 / longest);
          root.position.set(...debris[index]);
          scene.add(root);
        });
      });

      const readProgress = () => {
        const rect = section.getBoundingClientRect();
        const span = Math.max(section.offsetHeight - window.innerHeight, 1);
        return Math.min(Math.max(-rect.top / span, 0), 1);
      };

      const observer = new IntersectionObserver(
        (entries) => {
          visible = entries.some((entry) => entry.isIntersecting);
        },
        { rootMargin: '80px' }
      );
      observer.observe(section);

      let lastLocked = false;
      const render = () => {
        if (disposed) return;
        frame = window.requestAnimationFrame(render);
        if (!visible) return;
        resize();
        const angle = snapAngle(readProgress());
        const radius = CAMERA_Z;
        camera.position.set(Math.sin(angle) * radius, 0.05 + Math.sin(angle) * 0.55, Math.cos(angle) * radius);
        camera.lookAt(cloud);
        const aligned = Math.abs(angle) < 0.045;
        if (aligned !== lastLocked) {
          lastLocked = aligned;
          setLocked(aligned);
          materials.forEach((material) => {
            material.emissiveIntensity = aligned ? 1.8 : 0.4;
          });
        }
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
    <div ref={sectionRef} className={locked ? 'anamorphic-stage is-locked' : 'anamorphic-stage'} data-reveal-state={locked ? 'Aligned' : 'Scattered'}>
      <div ref={mountRef} className="anamorphic-canvas" aria-hidden="true" />
      <p className={locked ? 'anamorphic-caption is-visible' : 'anamorphic-caption'} aria-live="polite">
        {locked ? 'SETH RILEY' : ''}
      </p>
    </div>
  );
}
