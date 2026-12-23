import React, { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useCurrentFrame } from "remotion";

export type ThreeAssetMode = "nvidia" | "anthropic" | "bubble" | "cash";

type ThreeAssetCanvasProps = {
  readonly mode: ThreeAssetMode;
  readonly width?: number;
  readonly height?: number;
};

/**
 * Deterministic Three.js PBR WebGL 3D render driven frame-by-frame by useCurrentFrame().
 * Renders crisply on pure #000000 black inside Remotion Studio & headless Chromium.
 */
export const ThreeAssetCanvas: React.FC<ThreeAssetCanvasProps> = ({
  mode,
  width = 860,
  height = 860,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frame = useCurrentFrame();

  const resources = useMemo(() => {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    scene.add(new THREE.AmbientLight(0xffffff, 0.42));

    const key = new THREE.DirectionalLight(0xffffff, 3.4);
    key.position.set(4, 6, 5);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0x60a5fa, 1.5);
    fill.position.set(-5, 2, 3);
    scene.add(fill);

    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    if (mode === "nvidia") {
      camera.position.set(0, 2.7, 5.5);
      camera.lookAt(0, 0, 0);

      const board = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.24, 3.2),
        new THREE.MeshStandardMaterial({
          color: 0x161c24,
          metalness: 0.85,
          roughness: 0.22,
        }),
      );
      heroGroup.add(board);

      const pinMat = new THREE.MeshStandardMaterial({
        color: 0xffc857,
        metalness: 0.95,
        roughness: 0.15,
      });
      for (let i = -5; i <= 5; i++) {
        const p1 = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.08, 0.34),
          pinMat,
        );
        p1.position.set(i * 0.26, -0.05, 1.72);
        heroGroup.add(p1);
        const p2 = p1.clone();
        p2.position.z = -1.72;
        heroGroup.add(p2);

        const p3 = new THREE.Mesh(
          new THREE.BoxGeometry(0.34, 0.08, 0.12),
          pinMat,
        );
        p3.position.set(1.72, -0.05, i * 0.26);
        heroGroup.add(p3);
        const p4 = p3.clone();
        p4.position.x = -1.72;
        heroGroup.add(p4);
      }

      const bezel = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 0.36, 2.2),
        new THREE.MeshStandardMaterial({
          color: 0x8b95a5,
          metalness: 0.92,
          roughness: 0.18,
        }),
      );
      bezel.position.y = 0.22;
      heroGroup.add(bezel);

      const core = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.44, 1.4),
        new THREE.MeshStandardMaterial({
          color: 0x10b981,
          metalness: 0.78,
          roughness: 0.14,
          emissive: 0x064e3b,
          emissiveIntensity: 0.9,
        }),
      );
      core.position.y = 0.28;
      heroGroup.add(core);

      const slash = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 0.1, 0.09),
        new THREE.MeshBasicMaterial({ color: 0xff3b30 }),
      );
      slash.position.set(0, 0.56, 0);
      slash.rotation.y = Math.PI / 4;
      heroGroup.add(slash);

      const gL = new THREE.PointLight(0x22c55e, 14, 14);
      gL.position.set(-2.2, 2.5, 2.4);
      scene.add(gL);
      const rL = new THREE.PointLight(0xff3b30, 14, 14);
      rL.position.set(2.4, 1.5, 2.6);
      scene.add(rL);
    } else if (mode === "anthropic") {
      camera.position.set(0, 0.35, 6.2);
      camera.lookAt(0, 0, 0);

      const prism = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.3, 0),
        new THREE.MeshStandardMaterial({
          color: 0xf5b942,
          metalness: 0.94,
          roughness: 0.14,
        }),
      );
      prism.scale.set(0.76, 1.38, 0.76);
      prism.position.y = 0.26;
      heroGroup.add(prism);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.68, 0.055, 24, 96),
        new THREE.MeshBasicMaterial({ color: 0xff3b30 }),
      );
      ring.rotation.x = Math.PI / 2 - 0.18;
      ring.position.y = -0.35;
      heroGroup.add(ring);

      const aL = new THREE.PointLight(0xfbbf24, 16, 16);
      aL.position.set(2.5, 2.6, 3.2);
      scene.add(aL);
    } else if (mode === "bubble") {
      camera.position.set(0, 0.1, 7.2);
      camera.lookAt(0, 0, 0);

      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.02, 48, 48),
        new THREE.MeshStandardMaterial({
          color: 0xd92d20,
          metalness: 0.52,
          roughness: 0.16,
          emissive: 0xb91c1c,
          emissiveIntensity: 1.15,
        }),
      );
      heroGroup.add(sphere);

      const gMat = new THREE.MeshStandardMaterial({
        color: 0xb0bac9,
        metalness: 0.95,
        roughness: 0.14,
      });
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.06, 24, 96), gMat);
      r1.rotation.set(0.55, 0.4, 0);
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.06, 24, 96), gMat);
      r2.rotation.set(-0.7, 0.8, 0.2);
      const r3 = new THREE.Mesh(
        new THREE.TorusGeometry(2.08, 0.045, 24, 96),
        new THREE.MeshBasicMaterial({ color: 0xff5a4f }),
      );
      r3.rotation.set(1.1, -0.3, 0);
      heroGroup.add(r1, r2, r3);

      const rL = new THREE.PointLight(0xff3b30, 15, 14);
      rL.position.set(0, 0, 3.4);
      scene.add(rL);
    } else {
      camera.position.set(0, 1.25, 6.2);
      camera.lookAt(0, 0, 0);

      const debtBox = new THREE.Mesh(
        new THREE.BoxGeometry(1.3, 1.3, 1.3),
        new THREE.MeshBasicMaterial({ color: 0xff453a, wireframe: true }),
      );
      debtBox.position.set(-1.38, -0.22, 0);
      debtBox.rotation.set(0.42, 0.55, 0.22);
      heroGroup.add(debtBox);

      const cashBox = new THREE.Mesh(
        new THREE.BoxGeometry(1.56, 2.18, 1.56),
        new THREE.MeshStandardMaterial({
          color: 0x34d399,
          metalness: 0.9,
          roughness: 0.14,
          emissive: 0x064e3b,
          emissiveIntensity: 0.65,
        }),
      );
      cashBox.position.set(1.22, 0.14, 0);
      cashBox.rotation.set(0, -0.52, 0);
      heroGroup.add(cashBox);

      const gL = new THREE.PointLight(0x34d399, 16, 16);
      gL.position.set(2.6, 2.3, 3.2);
      scene.add(gL);
    }

    return { scene, camera, heroGroup };
  }, [mode, width, height]);

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      if (!rendererRef.current) {
        const renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: true,
        });
        renderer.setSize(width, height, false);
        renderer.setClearColor(0x000000, 0);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.28;
        const pmrem = new THREE.PMREMGenerator(renderer);
        resources.scene.environment = pmrem.fromScene(
          new RoomEnvironment(),
          0.04,
        ).texture;
        rendererRef.current = renderer;
      }

      const { scene, camera, heroGroup } = resources;
      if (mode === "nvidia") {
        heroGroup.rotation.set(0.28, -0.55 + frame * 0.008, 0.06);
      } else if (mode === "anthropic") {
        heroGroup.rotation.set(0.06, frame * 0.012, Math.min(0.18, frame * 0.002));
      } else if (mode === "bubble") {
        heroGroup.rotation.set(frame * 0.006, frame * 0.012, 0);
      } else {
        heroGroup.rotation.set(0, Math.sin(frame * 0.018) * 0.12, 0);
      }
      rendererRef.current.render(scene, camera);
    } catch {
      // Fallback handled cleanly if WebGL is unavailable
    }
  }, [frame, mode, width, height, resources]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{
        width,
        height,
        display: "block",
      }}
    />
  );
};
