import React, { useLayoutEffect, useMemo, useRef } from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Full-bleed dark editorial photo backdrop with smooth Ken Burns camera motion
 * and pitch-black top subtitle & bottom Instagram Reels safe-zone vignettes.
 */
export const Video5PhotoBackdrop: React.FC<{
  readonly assetPath: string;
  readonly opacity?: number;
  readonly startScale?: number;
  readonly endScale?: number;
  readonly durationFrames?: number;
  readonly panX?: number;
  readonly focusPosition?: string;
  readonly tintOverlay?: string;
}> = ({
  assetPath,
  opacity = 0.62,
  startScale = 1.0,
  endScale = 1.08,
  durationFrames = 300,
  panX = 0,
  focusPosition = "center center",
  tintOverlay,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationFrames], [startScale, endScale], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      <Img
        src={staticFile(assetPath)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: focusPosition,
          opacity,
          transform: `translateX(${panX.toFixed(1)}px) scale(${scale.toFixed(4)})`,
          filter: "contrast(1.12) brightness(0.9)",
        }}
      />
      {tintOverlay ? (
        <AbsoluteFill
          style={{
            backgroundColor: tintOverlay,
            pointerEvents: "none",
          }}
        />
      ) : null}
      {/* Guaranteed pure-black upper sky for subtitles + bottom Reels UI fade */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.94) 24%, rgba(0,0,0,0.44) 48%, rgba(0,0,0,0.38) 74%, rgba(0,0,0,0.92) 89%, #000000 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Deterministic Three.js 3D Glowing AI Core & Orbital Productivity Nodes
 * for Scene 4 ("1 Senior + AI = 3x Output from Day 1").
 */
export const ThreeAICore3D: React.FC<{
  readonly width?: number;
  readonly height?: number;
}> = ({ width = 560, height = 560 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frame = useCurrentFrame();

  const resources = useMemo(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 6.2);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const key = new THREE.DirectionalLight(0x67e8f9, 3.0);
    key.position.set(4, 6, 5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x8b5cf6, 2.2);
    rim.position.set(-5, -2, 3);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    // Central luminous AI octo-core
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 1),
      new THREE.MeshStandardMaterial({
        color: 0x06b6d4,
        metalness: 0.9,
        roughness: 0.15,
        emissive: 0x0891b2,
        emissiveIntensity: 0.65,
      }),
    );
    group.add(core);

    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.28, 1),
      new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      }),
    );
    group.add(wire);

    // Three emerald orbital multiplier nodes (representing 3x output)
    const orbits = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.04, 16, 80),
      new THREE.MeshBasicMaterial({
        color: 0x10b981,
        transparent: true,
        opacity: 0.72,
      }),
    );
    ring.rotation.x = Math.PI * 0.42;
    orbits.add(ring);

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2;
      const sat = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 24, 24),
        new THREE.MeshStandardMaterial({
          color: 0x10b981,
          emissive: 0x059669,
          emissiveIntensity: 0.85,
          metalness: 0.7,
          roughness: 0.18,
        }),
      );
      sat.position.set(
        Math.cos(ang) * 2.05,
        Math.sin(ang) * 0.42,
        Math.sin(ang) * 1.98,
      );
      orbits.add(sat);
    }
    group.add(orbits);

    return { scene, camera, core, wire, orbits };
  }, [width, height]);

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
        renderer.toneMappingExposure = 1.3;
        const pmrem = new THREE.PMREMGenerator(renderer);
        resources.scene.environment = pmrem.fromScene(
          new RoomEnvironment(),
          0.04,
        ).texture;
        rendererRef.current = renderer;
      }

      const { scene, camera, core, wire, orbits } = resources;
      core.rotation.y = frame * 0.02;
      core.rotation.x = frame * 0.01;
      wire.rotation.y = -frame * 0.015;
      orbits.rotation.y = frame * 0.032;
      orbits.rotation.z = Math.sin(frame * 0.02) * 0.15;

      rendererRef.current.render(scene, camera);
    } catch {
      // Safe fallback if WebGL unavailable
    }
  }, [frame, width, height, resources]);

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
