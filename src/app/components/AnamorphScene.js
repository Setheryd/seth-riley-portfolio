'use client';

import { useEffect, useRef } from 'react';

const MODEL_URLS = [
  '/assets/models/sentinel.glb',
  '/assets/models/pilot.glb',
  '/assets/models/accelingpc.glb',
  '/assets/models/droplet.glb',
  '/assets/models/tower.glb',
];

function sampleText(text, limit) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 280;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  ctx.font = '700 148px Geist, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const hits = [];
  for (let y = 0; y < canvas.height; y += 3) {
    for (let x = 0; x < canvas.width; x += 3) {
      if (pixels[(y * canvas.width + x) * 4] > 140) hits.push([x, y]);
    }
  }
  const step = Math.max(1, Math.floor(hits.length / limit));
  return hits.filter((_, index) => index % step === 0).slice(0, limit);
}

function fitModel(THREE, root, size) {
  const box = new THREE.Box3().setFromObject(root);
  const dims = box.getSize(new THREE.Vector3());
  const longest = Math.max(dims.x, dims.y, dims.z, 0.001);
  root.scale.setScalar(size / longest);
  const fitted = new THREE.Box3().setFromObject(root);
  root.position.sub(fitted.getCenter(new THREE.Vector3()));
}

export default function AnamorphScene({ progressRef, onAlign }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let disposed = false;
    let raf = 0;
    let renderer;

    const start = async () => {
      const THREE = await import('three');
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
      const { MeshoptDecoder } = await import('three/examples/jsm/libs/meshopt_decoder.module.js');
      if (disposed || !mount) return;

      const width = mount.clientWidth || 960;
      const height = mount.clientHeight || 560;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
      const revealPos = new THREE.Vector3(0, 0.15, 7.2);
      camera.position.copy(revealPos);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 0.95));
      scene.add(new THREE.HemisphereLight(0xffffff, 0xbfc4c8, 0.7));
      const key = new THREE.DirectionalLight(0xffffff, 1.4);
      key.position.set(3, 4, 5);
      scene.add(key);

      const loader = new GLTFLoader();
      loader.setMeshoptDecoder(MeshoptDecoder);
      const prototypes = [];
      await Promise.all(
        MODEL_URLS.map(
          (url) =>
            new Promise((resolve) => {
              loader.load(
                url,
                (gltf) => {
                  prototypes.push(gltf.scene);
                  resolve();
                },
                undefined,
                () => resolve()
              );
            })
        )
      );
      if (disposed) return;

      const samples = sampleText('SETH RILEY', window.innerWidth < 900 ? 420 : 720);
      const fragments = [];
      samples.forEach((sample, index) => {
        const group = new THREE.Group();
        const plate = new THREE.Mesh(
          new THREE.BoxGeometry(0.072, 0.072, 0.014),
          new THREE.MeshBasicMaterial({ color: 0x171717 })
        );
        group.add(plate);
        const proto = prototypes[index % Math.max(prototypes.length, 1)];
        if (proto && index % 10 === 0) {
          const clone = proto.clone(true);
          fitModel(THREE, clone, 0.12);
          group.add(clone);
        } else if (!proto) {
          group.add(
            new THREE.Mesh(
              new THREE.BoxGeometry(0.12, 0.05, 0.08),
              new THREE.MeshStandardMaterial({ color: 0x297a3a, metalness: 0.3, roughness: 0.4 })
            )
          );
        }

        const target = new THREE.Vector3((sample[0] / 1200 - 0.5) * 7.6, (0.5 - sample[1] / 280) * 2.15, 0);
        const direction = target.clone().sub(revealPos).normalize();
        const distance = revealPos.distanceTo(target) + ((index % 9) - 4) * 0.72;
        group.position.copy(revealPos).add(direction.multiplyScalar(distance));
        group.rotation.set(0, 0, 0);
        scene.add(group);
        fragments.push(group);
      });

      const onResize = () => {
        if (!mount || !renderer) return;
        const nextW = mount.clientWidth || 960;
        const nextH = mount.clientHeight || 560;
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH);
      };
      window.addEventListener('resize', onResize);

      const tick = () => {
        if (disposed) return;
        const progress = progressRef.current;
        const delta = progress - 0.5;
        const hold = 0.04;
        const orbit = Math.abs(delta) <= hold ? 0 : Math.sign(delta) * ((Math.abs(delta) - hold) / (0.5 - hold));
        const angle = orbit * Math.PI * 0.62;
        camera.position.set(Math.sin(angle) * 7.2, 0.15, Math.cos(angle) * 7.2);
        camera.lookAt(0, 0, 0);
        const aligned = Math.abs(delta) <= hold;
        if (aligned !== AnamorphScene.aligned) {
          AnamorphScene.aligned = aligned;
          onAlign?.(aligned);
        }
        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      tick();

      mount._cleanup = () => window.removeEventListener('resize', onResize);
    };

    start();

    return () => {
      disposed = true;
      AnamorphScene.aligned = false;
      cancelAnimationFrame(raf);
      mount._cleanup?.();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [onAlign, progressRef]);

  return <div ref={mountRef} className="anamorph-canvas" aria-hidden="true" />;
}
