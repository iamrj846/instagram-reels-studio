import React, { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { geoMercator, geoPath, type GeoPermissibleObjects } from "d3-geo";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { feature } from "topojson-client";
import countriesAtlas from "world-atlas/countries-110m.json";
import { COLORS, JAKARTA_FONT } from "../../theme";

/**
 * Full-bleed dark editorial AI visual backdrop with smooth Ken Burns camera drift
 * and directional obsidian vignettes keeping captions readable while keeping lower/mid frames luminous.
 */
export const Video7PhotoBackdrop: React.FC<{
  readonly assetPath: string;
  readonly opacity?: number;
  readonly startScale?: number;
  readonly endScale?: number;
  readonly durationFrames?: number;
  readonly panX?: number;
  readonly panY?: number;
  readonly tintOverlay?: string;
}> = ({
  assetPath,
  opacity = 0.6,
  startScale = 1.0,
  endScale = 1.08,
  durationFrames = 360,
  panX = 0,
  panY = 0,
  tintOverlay,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationFrames], [startScale, endScale], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pureBlack, overflow: "hidden" }}>
      <Img
        src={staticFile(assetPath)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity,
          transform: `translate(${panX.toFixed(1)}px, ${panY.toFixed(1)}px) scale(${scale.toFixed(4)})`,
          filter: "contrast(1.12) brightness(0.96)",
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
            "linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.92) 20%, rgba(0,0,0,0.22) 42%, rgba(0,0,0,0.22) 76%, rgba(0,0,0,0.88) 92%, #000000 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Subtle glowing particle atmosphere across the frame for continuous organic motion.
 */
export const Video7AmbientParticles: React.FC<{
  readonly color?: string;
  readonly count?: number;
}> = ({ color = "#F59E0B", count = 20 }) => {
  const frame = useCurrentFrame();
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: ((i * 397) % 1660) + 250,
        yBase: ((i * 613) % 2400) + 800,
        r: (i % 3) * 3 + 4,
        speed: ((i % 4) + 1) * 0.5,
        phase: i * 1.1,
      })),
    [count],
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <svg width={2160} height={3840} viewBox="0 0 2160 3840">
        {particles.map((p, idx) => {
          const y = p.yBase - ((frame * p.speed + idx * 80) % 2400);
          const wrappedY = y < 800 ? y + 2400 : y;
          const driftX = Math.sin(frame * 0.04 + p.phase) * 26;
          const alpha =
            0.24 + 0.36 * (0.5 + 0.5 * Math.sin(frame * 0.06 + p.phase));
          return (
            <circle
              key={idx}
              cx={p.x + driftX}
              cy={wrappedY}
              r={p.r}
              fill={color}
              opacity={alpha}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/**
 * High-craft metallic Three.js PBR Obsidian & Gold Credit Card (only non-toy metallic hero card).
 */
export const ThreeCreditCardDark3D: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly alarmFrame?: number;
  readonly tapFrame?: number;
}> = ({ width = 1120, height = 660, alarmFrame = 180, tapFrame = 45 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frame = useCurrentFrame();

  const state = useMemo(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 6.9);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.45));
    const key = new THREE.DirectionalLight(0xfbbf24, 4.0);
    key.position.set(4, 5, 6);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x38bdf8, 2.2);
    rim.position.set(-5, -2, 4);
    scene.add(rim);

    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(3.85, 2.4, 0.09),
      new THREE.MeshStandardMaterial({
        color: 0x0b0d14,
        metalness: 0.92,
        roughness: 0.18,
      }),
    );
    cardGroup.add(body);

    const rimMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.96,
      roughness: 0.14,
      emissive: 0xb45309,
      emissiveIntensity: 0.55,
    });
    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(3.94, 2.48, 0.055),
      rimMat,
    );
    cardGroup.add(bezel);

    const chipMat = new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      metalness: 0.96,
      roughness: 0.12,
      emissive: 0xd97706,
      emissiveIntensity: 0.4,
    });
    const chip = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.44, 0.11), chipMat);
    chip.position.set(-1.18, 0.28, 0.01);
    cardGroup.add(chip);

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 0.1), chipMat);
    topBar.position.set(1.05, 0.72, 0.01);
    cardGroup.add(topBar);

    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.1), chipMat);
      seg.position.set(-1.1 + i * 0.74, -0.72, 0.01);
      cardGroup.add(seg);
    }

    return { scene, camera, cardGroup, rimMat, key };
  }, [width, height]);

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
        renderer.toneMappingExposure = 1.38;
        const pmrem = new THREE.PMREMGenerator(renderer);
        state.scene.environment = pmrem.fromScene(
          new RoomEnvironment(),
          0.04,
        ).texture;
        pmrem.dispose();
        rendererRef.current = renderer;
      }

      const alarmT = interpolate(
        frame,
        [alarmFrame, alarmFrame + 8],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      );
      const dipTap =
        tapFrame < 900
          ? interpolate(
              frame,
              [tapFrame - 10, tapFrame, tapFrame + 14],
              [0.2, -0.32, 0.04],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            )
          : Math.sin(frame * 0.05) * 0.06;
      const dipAlarm = interpolate(
        frame,
        [alarmFrame, alarmFrame + 14],
        [0, -0.22],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      );
      const dip = dipTap + dipAlarm;
      const recoilShake =
        frame >= alarmFrame && frame <= alarmFrame + 12
          ? Math.sin(frame * 2.4) * 0.12
          : 0;

      state.cardGroup.position.set(0, dip, 0);
      state.cardGroup.rotation.set(
        0.24 - dip * 0.28 + Math.sin(frame * 0.045) * 0.05,
        Math.sin(frame * 0.04) * 0.25,
        recoilShake,
      );

      state.rimMat.color
        .copy(new THREE.Color(0xf59e0b))
        .lerp(new THREE.Color(0xff3b30), alarmT);
      state.rimMat.emissive
        .copy(new THREE.Color(0xb45309))
        .lerp(new THREE.Color(0xef4444), alarmT);
      state.key.color
        .copy(new THREE.Color(0xfbbf24))
        .lerp(new THREE.Color(0xff3b30), alarmT);

      rendererRef.current.render(state.scene, state.camera);
    } catch {
      // Safe headless fallback
    }
  }, [frame, state, width, height, alarmFrame, tapFrame]);

  useEffect(() => {
    return () => {
      rendererRef.current?.dispose();
      rendererRef.current?.forceContextLoss();
      rendererRef.current = null;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ width, height, display: "block" }}
    />
  );
};

/**
 * Large Center-Zone Vector Map of India (`d3-geo` + `world-atlas`) with animated moving pulses along routes.
 */
export const IndiaFlightArcMap: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly progress?: number;
  readonly overload?: number;
}> = ({ width = 1660, height = 1480, progress = 1, overload = 0 }) => {
  const frame = useCurrentFrame();
  const { indiaPath, hubs, arcs } = useMemo(() => {
    const topo = countriesAtlas as unknown as Parameters<typeof feature>[0] & {
      objects: { countries: Parameters<typeof feature>[1] };
    };
    const geo = feature(topo, topo.objects.countries) as unknown as {
      features: Array<
        GeoPermissibleObjects & { id?: string; properties?: { name?: string } }
      >;
    };

    const indiaFeature =
      geo.features.find(
        (f) =>
          String(f.id) === "356" ||
          f.properties?.name?.toLowerCase() === "india",
      ) ?? geo.features[0];

    const projection = geoMercator().fitExtent(
      [
        [160, 40],
        [width - 160, height - 40],
      ],
      indiaFeature,
    );
    const pathGen = geoPath(projection);
    const d = pathGen(indiaFeature) ?? "";

    const rawHubs: ReadonlyArray<{
      readonly code: string;
      readonly coords: [number, number];
    }> = [
      { code: "DEL", coords: [77.1, 28.55] },
      { code: "BOM", coords: [72.87, 19.09] },
      { code: "BLR", coords: [77.71, 13.2] },
      { code: "HYD", coords: [78.43, 17.24] },
      { code: "CCU", coords: [88.45, 22.65] },
      { code: "MAA", coords: [80.18, 12.99] },
    ];

    const mappedHubs = rawHubs
      .map((h) => {
        const pt = projection(h.coords);
        return pt ? { code: h.code, x: pt[0], y: pt[1] } : null;
      })
      .filter((v): v is { code: string; x: number; y: number } => v !== null);

    const routePairs: ReadonlyArray<[number, number]> = [
      [0, 1],
      [0, 2],
      [1, 2],
      [0, 4],
      [1, 3],
      [3, 5],
      [4, 2],
      [0, 3],
    ];

    const mappedArcs = routePairs
      .map(([aIdx, bIdx]) => {
        const a = mappedHubs[aIdx];
        const b = mappedHubs[bIdx];
        if (!a || !b) return null;
        const midX = (a.x + b.x) / 2;
        const midY = (a.y + b.y) / 2 - 90;
        return {
          id: `${a.code}-${b.code}`,
          ax: a.x,
          ay: a.y,
          cx: midX,
          cy: midY,
          bx: b.x,
          by: b.y,
          d: `M ${a.x} ${a.y} Q ${midX} ${midY} ${b.x} ${b.y}`,
        };
      })
      .filter(
        (
          v,
        ): v is {
          id: string;
          ax: number;
          ay: number;
          cx: number;
          cy: number;
          bx: number;
          by: number;
          d: string;
        } => v !== null,
      );

    return { indiaPath: d, hubs: mappedHubs, arcs: mappedArcs };
  }, [width, height]);

  const arcColor = overload > 0.5 ? "#F59E0B" : "#06B6D4";
  const beaconPulse = 0.5 + 0.5 * Math.sin(frame * 0.14);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ overflow: "visible" }}
    >
      <defs>
        <radialGradient id="indiaGlow" cx="50%" cy="50%" r="55%">
          <stop
            offset="0%"
            stopColor={overload > 0.5 ? "#F59E0B" : "#06B6D4"}
            stopOpacity="0.34"
          />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={width / 2} cy={height / 2} r={height * 0.48} fill="url(#indiaGlow)" />

      <path
        d={indiaPath}
        fill="rgba(16, 24, 38, 0.84)"
        stroke={overload > 0.5 ? "#F59E0B" : "#38BDF8"}
        strokeWidth={4.5}
      />

      {arcs.map((arc, idx) => {
        const arcProgress = interpolate(
          progress,
          [idx * 0.05, idx * 0.05 + 0.35],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );
        // Moving packet dot traveling continuously along quadratic Bezier route
        const t = ((frame * 0.024 + idx * 0.17) % 1 + 1) % 1;
        const px =
          (1 - t) * (1 - t) * arc.ax +
          2 * (1 - t) * t * arc.cx +
          t * t * arc.bx;
        const py =
          (1 - t) * (1 - t) * arc.ay +
          2 * (1 - t) * t * arc.cy +
          t * t * arc.by;

        return (
          <g key={arc.id}>
            <path
              d={arc.d}
              fill="none"
              stroke={arcColor}
              strokeWidth={5 + overload * 2.5}
              strokeLinecap="round"
              strokeDasharray="1100"
              strokeDashoffset={1100 * (1 - arcProgress)}
              opacity={0.85}
            />
            {arcProgress > 0.5 ? (
              <circle cx={px} cy={py} r={10 + overload * 4} fill="#FFFFFF" opacity={0.95} />
            ) : null}
          </g>
        );
      })}

      {hubs.map((hub) => {
        const leftSide = hub.code === "BLR" || hub.code === "BOM";
        return (
          <g key={hub.code} transform={`translate(${hub.x}, ${hub.y})`}>
            <circle
              r={24 + beaconPulse * 14}
              fill="none"
              stroke={arcColor}
              strokeWidth={3.5}
              opacity={0.65 - beaconPulse * 0.35}
            />
            <circle r={12} fill="#FFFFFF" />
            <text
              x={leftSide ? -24 : 24}
              y={14}
              textAnchor={leftSide ? "end" : "start"}
              fill="#FFFFFF"
              fontFamily={JAKARTA_FONT}
              fontSize={44}
              fontWeight={800}
            >
              {hub.code}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
