'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const MODEL_URLS = [
  '/assets/models/server-rack.glb',
  '/assets/models/graphics-card.glb',
  '/assets/models/cpu.glb',
  '/assets/models/desktop-tower.glb',
];

const REVEAL_POSITION = new THREE.Vector3(0, 0.15, 7.4);

function sampleName(fit = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 118px Syne, sans-serif';
  ctx.fillText('SETH', 480, 108);
  ctx.fillText('RILEY', 480, 228);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const points = [];
  for (let y = 0; y < canvas.height; y += 8) {
    for (let x = 0; x < canvas.width; x += 8) {
      if (pixels[(y * canvas.width + x) * 4 + 3] > 140) {
        points.push(new THREE.Vector3(((x - 480) / 78) * fit, (((160 - y) / 78) - 0.55) * fit, 0));
      }
    }
  }
  return points;
}

function fragmentGeometry(kind) {
  if (kind === 0) return new THREE.BoxGeometry(0.055, 0.07, 0.03);
  if (kind === 1) return new THREE.BoxGeometry(0.07, 0.04, 0.045);
  if (kind === 2) return new THREE.CylinderGeometry(0.012, 0.012, 0.09, 6);
  return new THREE.OctahedronGeometry(0.032, 0);
}

function placeOnRay(target) {
  const direction = target.clone().sub(REVEAL_POSITION).normalize();
  const distance = 2.6 + Math.random() * 5.8;
  return REVEAL_POSITION.clone().add(direction.multiplyScalar(distance));
}

export default function AnamorphicScene({ progress, reducedMotion, onUnavailable }) {
  const mountRef = useRef(null);
  const progressRef = useRef(progress);
  const unavailableRef = useRef(onUnavailable);
  progressRef.current = progress;
  unavailableRef.current = onUnavailable;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
    const probe = document.createElement('canvas');
    const probeContext = probe.getContext('webgl') || probe.getContext('experimental-webgl');
    if (!probeContext) {
      unavailableRef.current?.();
      return undefined;
    }
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true,
      });
    } catch (error) {
      unavailableRef.current?.();
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xb7fff6, 0.7));
    const key = new THREE.PointLight(0x7ee0d6, 16, 24);
    key.position.set(2, 3, 6);
    scene.add(key);

    const aspect = (mount.clientWidth || 1) / (mount.clientHeight || 1);
    const fit = Math.min(1, Math.max(0.42, aspect / 1.85));
    const points = sampleName(fit);
    const dummy = new THREE.Object3D();
    const groups = [0, 1, 2, 3].map((kind) => {
      const chosen = points.filter((_, index) => index % 4 === kind);
      const mesh = new THREE.InstancedMesh(
        fragmentGeometry(kind),
        new THREE.MeshStandardMaterial({
          color: kind === 2 ? 0xf0c36a : 0x7ee0d6,
          emissive: kind === 2 ? 0x6a4a12 : 0x145550,
          metalness: 0.4,
          roughness: 0.35,
        }),
        Math.max(chosen.length, 1)
      );
      chosen.forEach((target, index) => {
        const position = placeOnRay(target);
        dummy.position.copy(position);
        dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
        dummy.scale.setScalar(0.85 + Math.random() * 0.3);
        dummy.updateMatrix();
        mesh.setMatrixAt(index, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.count = chosen.length;
      scene.add(mesh);
      return mesh;
    });

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const loaded = [];
    MODEL_URLS.forEach((url, modelIndex) => {
      loader.load(url, (gltf) => {
        const source = gltf.scene;
        const box = new THREE.Box3().setFromObject(source);
        const size = box.getSize(new THREE.Vector3());
        const scale = 0.09 / Math.max(size.x, size.y, size.z, 0.001);
        source.scale.setScalar(scale);
        const extras = points.filter((_, index) => index % 11 === modelIndex).slice(0, 8);
        extras.forEach((target) => {
          const clone = source.clone(true);
          clone.position.copy(placeOnRay(target));
          clone.rotation.set(Math.random(), Math.random(), Math.random());
          scene.add(clone);
          loaded.push(clone);
        });
      });
    });

    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    let raf = 0;
    let visible = true;
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    visibility.observe(mount);

    const renderFrame = () => {
      const t = reducedMotion ? 0.5 : progressRef.current;
      const angle = (t - 0.5) * 1.35;
      camera.position.set(
        Math.sin(angle) * 7.4,
        0.15 + Math.sin((t - 0.5) * Math.PI) * 0.42,
        Math.cos(angle) * 7.4
      );
      camera.lookAt(0, 0, 0);
      if (visible) renderer.render(scene, camera);
      if (!reducedMotion) raf = requestAnimationFrame(renderFrame);
    };
    renderFrame();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      visibility.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      groups.forEach((mesh) => {
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
      loaded.forEach((object) => {
        object.traverse((child) => {
          if (child.geometry) child.geometry.dispose();
        });
      });
    };
  }, [reducedMotion]);

  return <div ref={mountRef} className="anamorphic-canvas" aria-hidden="true" />;
}
