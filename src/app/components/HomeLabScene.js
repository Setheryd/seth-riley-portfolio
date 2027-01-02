'use client';

import { useEffect, useRef } from 'react';

const POSITIONS = {
  sentinel: [-1.7, 0.15, 0.1],
  pilot: [0.15, -0.85, 1.35],
  accelingpc: [1.85, 0.35, -0.15],
  droplet: [0.05, 1.35, -1.45],
};

function linkPairs(ids) {
  const pairs = [];
  for (let i = 0; i < ids.length; i += 1) {
    for (let j = i + 1; j < ids.length; j += 1) {
      pairs.push([ids[i], ids[j]]);
    }
  }
  return pairs;
}

export default function HomeLabScene({ nodes, activeId, onSelect, reducedMotion }) {
  const mountRef = useRef(null);
  const activeRef = useRef(activeId);
  const selectRef = useRef(onSelect);
  activeRef.current = activeId;
  selectRef.current = onSelect;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let disposed = false;
    let raf = 0;
    let renderer;
    let scene;
    let camera;
    const meshes = new Map();
    const particles = [];

    const start = async () => {
      const THREE = await import('three');
      if (disposed || !mount) return;

      const width = mount.clientWidth || 640;
      const height = mount.clientHeight || 420;
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 40);
      camera.position.set(0, 0.4, 6.2);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);

      const dark = () => document.documentElement.dataset.theme === 'dark';
      const ok = () => (dark() ? 0x27a644 : 0x297a3a);

      const grid = new THREE.GridHelper(10, 20, ok(), dark() ? 0x23252a : 0xd4d4d4);
      grid.position.y = -1.7;
      scene.add(grid);

      const ambient = new THREE.AmbientLight(0xffffff, dark() ? 0.7 : 1.05);
      const hemi = new THREE.HemisphereLight(0xffffff, dark() ? 0x1a1c1e : 0xd9d9d9, 0.85);
      const key = new THREE.DirectionalLight(0xffffff, 1.35);
      key.position.set(2.8, 4.2, 3.6);
      const fill = new THREE.PointLight(ok(), 10, 18);
      fill.position.set(-2.2, 1.6, 2.4);
      scene.add(ambient, hemi, key, fill);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      const particleCount = window.innerWidth < 760 ? 180 : 420;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 9;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 5;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: ok(),
        size: 0.035,
        transparent: true,
        opacity: 0.55,
      });
      const cloud = new THREE.Points(particleGeo, particleMat);
      scene.add(cloud);

      const ids = nodes.map((node) => node.id);
      ids.forEach((id) => {
        const [x, y, z] = POSITIONS[id] || [0, 0, 0];
        const group = new THREE.Group();
        group.position.set(x, y, z);
        group.userData.id = id;

        const core = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.28, 1),
          new THREE.MeshStandardMaterial({
            color: dark() ? 0xf7f8f8 : 0x171717,
            metalness: 0.35,
            roughness: 0.28,
            emissive: ok(),
            emissiveIntensity: 0.18,
          })
        );
        const halo = new THREE.Mesh(
          new THREE.SphereGeometry(0.42, 20, 20),
          new THREE.MeshBasicMaterial({
            color: ok(),
            transparent: true,
            opacity: 0.12,
          })
        );
        group.add(core, halo);
        scene.add(group);
        meshes.set(id, { group, core, halo });
      });

      const pairs = linkPairs(ids);
      pairs.forEach(([a, b]) => {
        const startPos = new THREE.Vector3(...POSITIONS[a]);
        const endPos = new THREE.Vector3(...POSITIONS[b]);
        const curve = new THREE.QuadraticBezierCurve3(
          startPos,
          startPos.clone().lerp(endPos, 0.5).add(new THREE.Vector3(0, 0.35, 0)),
          endPos
        );
        const points = curve.getPoints(32);
        const line = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(points),
          new THREE.LineBasicMaterial({
            color: ok(),
            transparent: true,
            opacity: 0.45,
          })
        );
        scene.add(line);

        const bead = new THREE.Mesh(
          new THREE.SphereGeometry(0.045, 10, 10),
          new THREE.MeshBasicMaterial({ color: ok() })
        );
        scene.add(bead);
        particles.push({ bead, curve, offset: Math.random() });
      });

      const tryModels = async () => {
        try {
          const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
          const { MeshoptDecoder } = await import('three/examples/jsm/libs/meshopt_decoder.module.js');
          const loader = new GLTFLoader();
          loader.setMeshoptDecoder(MeshoptDecoder);
          await Promise.all(
            nodes.map(
              (node) =>
                new Promise((resolve) => {
                  if (!node.asset) {
                    resolve();
                    return;
                  }
                  if (!node.assetReady) {
                    resolve();
                    return;
                  }
                  loader.load(
                    node.asset,
                    (gltf) => {
                      const entry = meshes.get(node.id);
                      if (!entry || disposed) {
                        resolve();
                        return;
                      }
                      const model = gltf.scene;
                      const box = new THREE.Box3().setFromObject(model);
                      const size = box.getSize(new THREE.Vector3());
                      const longest = Math.max(size.x, size.y, size.z, 0.001);
                      model.scale.setScalar(0.95 / longest);
                      const fitted = new THREE.Box3().setFromObject(model);
                      const center = fitted.getCenter(new THREE.Vector3());
                      model.position.sub(center);
                      entry.group.add(model);
                      entry.core.visible = false;
                      entry.halo.visible = false;
                      resolve();
                    },
                    undefined,
                    () => resolve()
                  );
                })
            )
          );
        } catch {
          // Procedural meshes remain if a model is missing or fails to load.
        }
      };
      tryModels();

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const onPointer = (event) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(
          [...meshes.values()].map((entry) => entry.group),
          true
        );
        const hit = hits.find((item) => item.object.parent?.userData?.id || item.object.userData?.id);
        const id = hit?.object.parent?.userData?.id || hit?.object.userData?.id;
        if (id) selectRef.current?.(id);
      };
      renderer.domElement.addEventListener('pointerdown', onPointer);

      const onResize = () => {
        if (!mount || !renderer || !camera) return;
        const nextW = mount.clientWidth || 640;
        const nextH = mount.clientHeight || 420;
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      const tick = () => {
        if (disposed) return;
        const t = clock.getElapsedTime();
        const section = mount.closest('#stack');
        let progress = 0;
        if (section) {
          const rect = section.getBoundingClientRect();
          const span = Math.max(rect.height - window.innerHeight * 0.35, 1);
          progress = Math.min(1, Math.max(0, (window.innerHeight * 0.35 - rect.top) / span));
        }

        if (!reducedMotion) {
          camera.position.x = Math.sin(progress * Math.PI * 0.9) * 1.8;
          camera.position.y = 0.35 + progress * 0.55;
          camera.position.z = 6.2 - progress * 1.1;
          cloud.rotation.y = t * 0.03;
          particles.forEach((item) => {
            const u = (t * 0.18 + item.offset) % 1;
            item.bead.position.copy(item.curve.getPoint(u));
          });
        }
        camera.lookAt(0, 0.1, 0);

        meshes.forEach((entry, id) => {
          const active = id === activeRef.current;
          entry.halo.material.opacity = active ? 0.28 : 0.1;
          entry.group.scale.setScalar(active ? 1.12 : 1);
          if (!reducedMotion) entry.group.rotation.y = t * (active ? 0.45 : 0.18);
        });

        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      tick();

      mount._cleanupScene = () => {
        renderer.domElement.removeEventListener('pointerdown', onPointer);
        window.removeEventListener('resize', onResize);
      };
    };

    start();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      mount._cleanupScene?.();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [nodes, reducedMotion]);

  return <div ref={mountRef} className="lab-canvas" aria-hidden="true" />;
}
