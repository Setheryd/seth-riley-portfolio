'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function makeNodeMesh(color) {
  const group = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.38, 1),
    new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.55,
      metalness: 0.35,
      roughness: 0.28,
    })
  );
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(0.58, 24, 24),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
    })
  );
  group.add(core, halo);
  return group;
}

export default function StackTopology({ nodes, links, selectedId, scrollProgress, onSelect, availableModels = {} }) {
  const mountRef = useRef(null);
  const labelRefs = useRef({});
  const stateRef = useRef({ selectedId, scrollProgress, onSelect });
  stateRef.current = { selectedId, scrollProgress, onSelect };

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reduced = prefersReducedMotion();
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 1.4, 7.2);

    const probe = document.createElement('canvas');
    if (!probe.getContext('webgl') && !probe.getContext('experimental-webgl')) {
      mount.textContent = '3D topology needs WebGL. The node list beside this panel still works.';
      return undefined;
    }
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (error) {
      mount.textContent = '3D topology needs WebGL. The node list beside this panel still works.';
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0x9ad7d2, 0.55));
    const key = new THREE.PointLight(0x7ee0d6, 18, 20);
    key.position.set(2, 3, 4);
    scene.add(key);
    const fill = new THREE.PointLight(0x6d7cff, 10, 18);
    fill.position.set(-3, -1, 2);
    scene.add(fill);

    const starGeo = new THREE.BufferGeometry();
    const starCount = 420;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      starPos[i * 3] = (Math.random() - 0.5) * 18;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xb7fff6, size: 0.035, transparent: true, opacity: 0.7 })
    );
    scene.add(stars);

    const nodeGroups = new Map();
    const palette = {
      sentinel: 0x7ee0d6,
      pilot: 0xf0c36a,
      'acceling-pc': 0x8ea2ff,
      droplet: 0x7ad0ff,
    };

    nodes.forEach((node) => {
      const group = makeNodeMesh(palette[node.id] || 0x7ee0d6);
      group.position.set(...node.position);
      group.userData.id = node.id;
      scene.add(group);
      nodeGroups.set(node.id, group);
    });

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    nodes.forEach((node) => {
      if (!node.model || !availableModels[node.id]) return;
      loader.load(node.model, (gltf) => {
        const group = nodeGroups.get(node.id);
        if (!group) return;
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const scale = 1.15 / Math.max(size.x, size.y, size.z, 0.001);
        model.scale.setScalar(scale);
        const center = box.getCenter(new THREE.Vector3()).multiplyScalar(scale);
        model.position.sub(center);
        group.clear();
        group.add(model);
      });
    });

    const linkMeshes = links.map(([from, to]) => {
      const start = new THREE.Vector3(...nodes.find((node) => node.id === from).position);
      const end = new THREE.Vector3(...nodes.find((node) => node.id === to).position);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      mid.y += 0.45;
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const geometry = new THREE.TubeGeometry(curve, 32, 0.018, 8, false);
      const material = new THREE.MeshBasicMaterial({
        color: 0x7ee0d6,
        transparent: true,
        opacity: 0.45,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.userData = { from, to, curve };
      scene.add(mesh);
      return mesh;
    });

    const pulse = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xf4fffd })
    );
    scene.add(pulse);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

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

    const onPointer = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects([...nodeGroups.values()], true);
      const hit = hits.find((item) => {
        let current = item.object;
        while (current) {
          if (current.userData?.id) return true;
          current = current.parent;
        }
        return false;
      });
      if (!hit) return;
      let current = hit.object;
      while (current && !current.userData?.id) current = current.parent;
      if (current?.userData?.id) stateRef.current.onSelect?.(current.userData.id);
    };
    renderer.domElement.addEventListener('pointerdown', onPointer);

    let raf = 0;
    const started = performance.now();
    const renderFrame = () => {
      const t = (performance.now() - started) / 1000;
      const progress = stateRef.current.scrollProgress || 0;
      const selected = stateRef.current.selectedId;
      const angle = reduced ? 0.35 : 0.35 + progress * 1.4 + t * 0.05;
      const radius = 7.1 - progress * 1.3;
      camera.position.x = Math.sin(angle) * radius;
      camera.position.z = Math.cos(angle) * radius;
      camera.position.y = 1.15 + progress * 0.8;
      camera.lookAt(0, 0.2, 0);

      nodeGroups.forEach((group, id) => {
        const active = id === selected;
        group.scale.setScalar(active ? 1.18 : 1);
        if (!reduced) group.rotation.y = t * 0.25;
        const label = labelRefs.current[id];
        if (label) {
          const projected = group.position.clone().project(camera);
          const x = (projected.x * 0.5 + 0.5) * mount.clientWidth;
          const y = (-projected.y * 0.5 + 0.5) * mount.clientHeight;
          label.style.transform = `translate(${x}px, ${y}px)`;
          label.classList.toggle('is-active', active);
        }
      });

      linkMeshes.forEach((mesh) => {
        const hot = mesh.userData.from === selected || mesh.userData.to === selected;
        mesh.material.opacity = hot ? 0.95 : 0.38;
      });

      if (!reduced && linkMeshes.length) {
        const link = linkMeshes[Math.floor(t * 0.35) % linkMeshes.length];
        const point = link.userData.curve.getPoint((t * 0.25) % 1);
        pulse.position.copy(point);
        pulse.visible = true;
      } else {
        pulse.visible = false;
      }

      if (!reduced) stars.rotation.y = t * 0.02;
      renderer.render(scene, camera);
      if (!reduced) raf = requestAnimationFrame(renderFrame);
    };
    renderFrame();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointer);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
    };
  }, [nodes, links, availableModels]);

  return (
    <div className="stack-canvas-wrap">
      <div ref={mountRef} className="stack-canvas" aria-hidden="true" />
      {nodes.map((node) => (
        <span
          key={node.id}
          ref={(element) => {
            labelRefs.current[node.id] = element;
          }}
          className="stack-node-label"
        >
          {node.label}
        </span>
      ))}
    </div>
  );
}
