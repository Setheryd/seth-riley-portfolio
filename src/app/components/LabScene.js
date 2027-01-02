"use client";

import { useEffect, useRef } from "react";
import { claimScene, releaseScene } from "@/app/lib/fx";

const POSITIONS = {
  sentinel: [-1.7, 0.15, 0.1],
  pilot: [0.15, -0.85, 1.35],
  accelingpc: [1.85, 0.35, -0.15],
  droplet: [0.05, 1.35, -1.45],
};

function accent() {
  const look = document.documentElement.dataset.look || "clean";
  if (look === "cinematic") return 0x7ee0d6;
  if (look === "console") return 0x5eead4;
  return 0x297a3a;
}

export default function LabScene({ nodes, activeId, onSelect }) {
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

    import("three").then(async (THREE) => {
      if (disposed || !mount) return;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
      camera.position.set(0, 0.4, 6.2);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      mount.appendChild(renderer.domElement);
      renderer.domElement.style.touchAction = "pan-y";
      const onLost = (event) => event.preventDefault();
      renderer.domElement.addEventListener("webglcontextlost", onLost);
      claimScene("lab", () => {
        disposed = true;
        cancelAnimationFrame(raf);
        renderer.dispose();
      });
      scene.add(new THREE.AmbientLight(0xffffff, 0.9));
      const key = new THREE.DirectionalLight(0xffffff, 1.2);
      key.position.set(2, 4, 3);
      scene.add(key);

      const meshes = new Map();
      nodes.forEach((node) => {
        const group = new THREE.Group();
        group.position.set(...(POSITIONS[node.id] || [0, 0, 0]));
        group.userData.id = node.id;
        const core = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.32, 1),
          new THREE.MeshStandardMaterial({ color: accent(), metalness: 0.3, roughness: 0.35 })
        );
        group.add(core);
        scene.add(group);
        meshes.set(node.id, group);
      });

      try {
        const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
        const { MeshoptDecoder } = await import("three/examples/jsm/libs/meshopt_decoder.module.js");
        const loader = new GLTFLoader();
        loader.setMeshoptDecoder(MeshoptDecoder);
        await Promise.all(
          nodes.map(
            (node) =>
              new Promise((resolve) => {
                loader.load(
                  node.asset,
                  (gltf) => {
                    const group = meshes.get(node.id);
                    if (!group || disposed) {
                      resolve();
                      return;
                    }
                    const model = gltf.scene;
                    const box = new THREE.Box3().setFromObject(model);
                    const size = box.getSize(new THREE.Vector3());
                    model.scale.setScalar(0.95 / Math.max(size.x, size.y, size.z, 0.001));
                    model.position.sub(new THREE.Box3().setFromObject(model).getCenter(new THREE.Vector3()));
                    group.add(model);
                    group.children[0].visible = false;
                    resolve();
                  },
                  undefined,
                  () => resolve()
                );
              })
          )
        );
      } catch {
        /* procedural cores remain */
      }

      const resize = () => {
        const width = mount.clientWidth || 640;
        const height = mount.clientHeight || 420;
        camera.aspect = width / Math.max(height, 1);
        camera.position.z = camera.aspect < 0.85 ? 9.4 : 6.2;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };
      resize();
      window.addEventListener("resize", resize);

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const onPointer = (event) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects([...meshes.values()], true);
        let object = hits[0]?.object;
        while (object && !object.userData.id) object = object.parent;
        if (object?.userData.id) selectRef.current?.(object.userData.id);
      };
      renderer.domElement.addEventListener("pointerdown", onPointer);

      const tick = () => {
        if (disposed) return;
        meshes.forEach((group, id) => {
          group.scale.setScalar(id === activeRef.current ? 1.08 : 1);
        });
        camera.lookAt(0, 0.1, 0);
        if (document.visibilityState === "visible") renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      tick();
      mount._cleanup = () => {
        window.removeEventListener("resize", resize);
        renderer.domElement.removeEventListener("pointerdown", onPointer);
        renderer.domElement.removeEventListener("webglcontextlost", onLost);
        releaseScene("lab");
      };
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      mount._cleanup?.();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [nodes]);

  return <div ref={mountRef} className="scene-canvas lab-canvas" />;
}
