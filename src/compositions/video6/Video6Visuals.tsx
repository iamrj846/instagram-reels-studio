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
 * Full-bleed dark editorial photo / ambient backdrop with Ken Burns camera motion
 * and pitch-black top subtitle & bottom Instagram Reels safe-zone vignettes.
 */
export const Video6PhotoBackdrop: React.FC<{
  readonly assetPath: string;
  readonly opacity?: number;
  readonly startScale?: number;
  readonly endScale?: number;
  readonly durationFrames?: number;
  readonly panX?: number;
  readonly tintOverlay?: string;
}> = ({
  assetPath,
  opacity = 0.45,
  startScale = 1.0,
  endScale = 1.08,
  durationFrames = 400,
  panX = 0,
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
          opacity,
          transform: `translateX(${panX.toFixed(1)}px) scale(${scale.toFixed(4)})`,
          filter: "contrast(1.14) brightness(0.88)",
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
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.94) 24%, rgba(0,0,0,0.42) 48%, rgba(0,0,0,0.38) 74%, rgba(0,0,0,0.92) 89%, #000000 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Live Three.js PBR 3D Metallic Credit Card ("Lifetime Free" Gold -> "Debt Trap" Crimson).
 * Renders deterministically per frame with RoomEnvironment metallic highlights.
 */
export const ThreeCreditCard3D: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly trapStartFrame?: number;
}> = ({ width = 1640, height = 860, trapStartFrame = 128 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frame = useCurrentFrame();

  const resources = useMemo(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 6.4);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.4));

    const key = new THREE.DirectionalLight(0xfbbf24, 3.8);
    key.position.set(4, 5, 6);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x10b981, 2.2);
    rim.position.set(-5, -3, 4);
    scene.add(rim);

    const accentPoint = new THREE.PointLight(0xf59e0b, 14, 15);
    accentPoint.position.set(0, 1.4, 3.2);
    scene.add(accentPoint);

    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    // Matte black metallic card core
    const cardBody = new THREE.Mesh(
      new THREE.BoxGeometry(3.75, 2.34, 0.08),
      new THREE.MeshStandardMaterial({
        color: 0x0f1117,
        metalness: 0.92,
        roughness: 0.2,
      }),
    );
    cardGroup.add(cardBody);

    // Metallic glowing frame edge (interpolates Gold -> Crimson)
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.95,
      roughness: 0.14,
      emissive: 0xb45309,
      emissiveIntensity: 0.55,
    });
    const edgeRim = new THREE.Mesh(
      new THREE.BoxGeometry(3.81, 2.4, 0.045),
      rimMat,
    );
    cardGroup.add(edgeRim);

    // Raised brushed 3D EMV Gold Chip
    const chipMat = new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      metalness: 0.96,
      roughness: 0.12,
      emissive: 0xd97706,
      emissiveIntensity: 0.35,
    });
    const chip = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.42, 0.095), chipMat);
    chip.position.set(-1.12, 0.24, 0.01);
    cardGroup.add(chip);

    // Glowing horizontal card stripe
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(2.9, 0.12, 0.092),
      stripeMat,
    );
    stripe.position.set(-0.08, -0.44, 0.01);
    cardGroup.add(stripe);

    // Subtle 4 embossed digit clusters
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(
        new THREE.BoxGeometry(0.54, 0.1, 0.092),
        chipMat,
      );
      seg.position.set(-1.08 + i * 0.72, -0.78, 0.01);
      cardGroup.add(seg);
    }

    // Floating crimson alarm ring appears around card once trap triggers
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff3b30,
      wireframe: true,
      transparent: true,
      opacity: 0,
    });
    const alarmRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.45, 0.04, 8, 48),
      ringMat,
    );
    cardGroup.add(alarmRing);

    return {
      scene,
      camera,
      cardGroup,
      key,
      rim,
      accentPoint,
      rimMat,
      stripeMat,
      ringMat,
      alarmRing,
    };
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
        renderer.toneMappingExposure = 1.32;
        const pmrem = new THREE.PMREMGenerator(renderer);
        resources.scene.environment = pmrem.fromScene(
          new RoomEnvironment(),
          0.04,
        ).texture;
        rendererRef.current = renderer;
      }

      const {
        scene,
        camera,
        cardGroup,
        key,
        rim,
        accentPoint,
        rimMat,
        stripeMat,
        ringMat,
        alarmRing,
      } = resources;

      const trapT = interpolate(
        frame,
        [trapStartFrame, trapStartFrame + 16],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      );

      // Smooth energetic floating rotation + sharp shudder on trap flip
      const shakeZ =
        frame >= trapStartFrame && frame <= trapStartFrame + 16
          ? Math.sin(frame * 2.1) * 0.09
          : 0;
      cardGroup.rotation.set(
        0.16 + Math.sin(frame * 0.03) * 0.1,
        Math.sin(frame * 0.025) * 0.36,
        shakeZ - 0.06,
      );

      const gold = new THREE.Color(0xfbbf24);
      const emerald = new THREE.Color(0x10b981);
      const crimson = new THREE.Color(0xff3b30);

      key.color.copy(gold).lerp(crimson, trapT);
      rim.color.copy(emerald).lerp(crimson, trapT);
      accentPoint.color.copy(gold).lerp(crimson, trapT);
      rimMat.color.copy(gold).lerp(crimson, trapT);
      rimMat.emissive.setHex(0xb45309).lerp(crimson, trapT);
      stripeMat.color.copy(gold).lerp(crimson, trapT);

      ringMat.opacity = trapT * 0.48;
      alarmRing.rotation.x = frame * 0.02;
      alarmRing.rotation.y = frame * 0.015;

      rendererRef.current.render(scene, camera);
    } catch {
      // Safe fallback when WebGL context unavailable
    }
  }, [frame, trapStartFrame, width, height, resources]);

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
