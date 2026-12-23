import React, { useLayoutEffect, useMemo, useRef } from "react";
import { geoMercator, geoNaturalEarth1, geoPath } from "d3-geo";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import worldAtlas from "world-atlas/countries-110m.json";
import { SPRING_SNAPPY } from "../../components";
import { INTER_FONT, MONO_FONT } from "../../theme";

type CountryProps = { readonly name?: string };

/**
 * Full-bleed dark editorial photo layer with slow Ken Burns drift and
 * guaranteed pitch-black subtitle & Reels UI safe-zone vignettes.
 */
export const SceneBackdropPhoto: React.FC<{
  readonly assetPath: string;
  readonly opacity?: number;
  readonly startScale?: number;
  readonly endScale?: number;
  readonly durationFrames?: number;
  readonly focusPosition?: string;
}> = ({
  assetPath,
  opacity = 0.56,
  startScale = 1.0,
  endScale = 1.06,
  durationFrames = 300,
  focusPosition = "center center",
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
          transform: `scale(${scale.toFixed(4)})`,
          filter: "contrast(1.1) brightness(0.92)",
        }}
      />
      {/* Top pitch-black subtitle vignette + bottom Reels UI fade */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.94) 24%, rgba(0,0,0,0.48) 46%, rgba(0,0,0,0.42) 72%, rgba(0,0,0,0.92) 89%, #000000 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export type IndiaMetroCity = {
  readonly id: string;
  readonly name: string;
  readonly lon: number;
  readonly lat: number;
  readonly badge: string;
  readonly color: string;
  readonly enterFrame: number;
  readonly labelOffset?: readonly [number, number];
};

/**
 * Crisp 4K India & Surrounding Borders Vector Map (world-atlas 110m + d3-geo Mercator).
 */
export const IndiaMetroMap4K: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly accentColor?: string;
  readonly cities: readonly IndiaMetroCity[];
  readonly radarStartFrame?: number;
}> = ({
  width = 1780,
  height = 1120,
  accentColor = "#F59E0B",
  cities,
  radarStartFrame = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { indiaPath, neighborPaths, projection } = useMemo(() => {
    const topo = worldAtlas as unknown as Topology<{
      countries: GeometryCollection<CountryProps>;
    }>;
    const fc = feature(topo, topo.objects.countries);
    const proj = geoMercator()
      .center([79.2, 22.0])
      .scale(Math.min(width, height) * 1.56)
      .translate([width * 0.5, height * 0.52]);
    const pathGen = geoPath(proj);

    let indiaD = "";
    const neighbors: Array<{ id: string; d: string }> = [];
    for (const feat of fc.features) {
      const id = String(feat.id ?? "");
      const d = pathGen(feat) ?? "";
      if (!d) continue;
      if (id === "356") {
        indiaD = d;
      } else {
        neighbors.push({ id, d });
      }
    }
    return {
      indiaPath: indiaD,
      neighborPaths: neighbors,
      projection: proj,
    };
  }, [width, height]);

  // Subtle radar sweep ring centered around Bengaluru / Central India
  const radarT = Math.max(0, frame - radarStartFrame) % 75;
  const radarProgress = radarT / 75;
  const centerPt = projection([78.2, 21.0]) ?? [width * 0.5, height * 0.5];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
    >
      <defs>
        <radialGradient id="indiaGlow" cx="50%" cy="52%" r="52%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.22" />
          <stop offset="100%" stopColor="#08080C" stopOpacity="0.96" />
        </radialGradient>
        <clipPath id="mapClip4K">
          <rect x={0} y={0} width={width} height={height} rx={36} />
        </clipPath>
      </defs>

      <g clipPath="url(#mapClip4K)">
        <rect x={0} y={0} width={width} height={height} fill="#06070A" />

        {/* Subtle technical latitude/longitude grid */}
        {[0.2, 0.4, 0.6, 0.8].map((r) => (
          <React.Fragment key={r}>
            <line
              x1={0}
              y1={height * r}
              x2={width}
              y2={height * r}
              stroke="rgba(255,255,255,0.04)"
              strokeWidth={2}
            />
            <line
              x1={width * r}
              y1={0}
              x2={width * r}
              y2={height}
              stroke="rgba(255,255,255,0.04)"
              strokeWidth={2}
            />
          </React.Fragment>
        ))}

        {/* Dimmed neighboring landmasses for geographic grounding */}
        {neighborPaths.map((n) => (
          <path
            key={n.id}
            d={n.d}
            fill="#0B0C11"
            stroke="#1A1D28"
            strokeWidth={1.8}
          />
        ))}

        {/* India landmass highlighted */}
        {indiaPath ? (
          <path
            d={indiaPath}
            fill="url(#indiaGlow)"
            stroke={accentColor}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        ) : null}

        {/* Ambient radar pulse */}
        <circle
          cx={centerPt[0]}
          cy={centerPt[1]}
          r={40 + radarProgress * 520}
          stroke={accentColor}
          strokeOpacity={(1 - radarProgress) * 0.25}
          strokeWidth={3}
        />

        {/* Inter-metro data lines */}
        {cities.length >= 2
          ? cities.slice(1).map((city, idx) => {
              const prev = cities[idx];
              const p1 = projection([prev.lon, prev.lat]);
              const p2 = projection([city.lon, city.lat]);
              if (!p1 || !p2) return null;
              const lineT = interpolate(
                frame,
                [city.enterFrame - 10, city.enterFrame + 12],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );
              if (lineT <= 0.01) return null;
              return (
                <line
                  key={`link-${city.id}`}
                  x1={p1[0]}
                  y1={p1[1]}
                  x2={p2[0]}
                  y2={p2[1]}
                  stroke={accentColor}
                  strokeOpacity={0.38}
                  strokeWidth={3}
                  strokeDasharray="10 10"
                />
              );
            })
          : null}

        {/* Metro pins + crisp 4K data pills */}
        {cities.map((city) => {
          const pt = projection([city.lon, city.lat]);
          if (!pt) return null;
          const pop = spring({
            frame: frame - city.enterFrame,
            fps,
            config: SPRING_SNAPPY,
          });
          if (pop <= 0.02) return null;

          const pulse = ((Math.max(0, frame - city.enterFrame) % 50) / 50);
          const offX = city.labelOffset?.[0] ?? 32;
          const offY = city.labelOffset?.[1] ?? -42;

          return (
            <g key={city.id} opacity={Math.min(1, pop * 1.4)}>
              <circle
                cx={pt[0]}
                cy={pt[1]}
                r={14 + pulse * 52}
                stroke={city.color}
                strokeOpacity={(1 - pulse) * 0.6}
                strokeWidth={3}
              />
              <circle
                cx={pt[0]}
                cy={pt[1]}
                r={16 * pop}
                fill={city.color}
                stroke="#000000"
                strokeWidth={4}
              />

              {/* Straight connector line + pill callout */}
              <line
                x1={pt[0]}
                y1={pt[1]}
                x2={pt[0] + offX}
                y2={pt[1] + offY + 26}
                stroke={city.color}
                strokeWidth={2.5}
              />
              <g
                transform={`translate(${(pt[0] + offX).toFixed(1)}, ${(pt[1] + offY).toFixed(1)})`}
              >
                <rect
                  x={0}
                  y={-22}
                  width={390}
                  height={112}
                  rx={24}
                  fill="#0B0C11"
                  stroke={city.color}
                  strokeWidth={3.5}
                />
                <text
                  x={26}
                  y={24}
                  fill="#F8FAFC"
                  fontSize={36}
                  fontWeight={900}
                  fontFamily={INTER_FONT}
                >
                  {city.name}
                </text>
                <text
                  x={26}
                  y={68}
                  fill={city.color}
                  fontSize={35}
                  fontWeight={900}
                  fontFamily={MONO_FONT}
                >
                  {city.badge}
                </text>
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export type NriFlowSource = {
  readonly id: string;
  readonly city: string;
  readonly currencyTag: string;
  readonly fromLonLat: readonly [number, number];
  readonly toLonLat: readonly [number, number];
  readonly color: string;
  readonly startFrame: number;
  readonly labelOffset?: readonly [number, number];
};

/**
 * 4K Global NRI Capital Inflow Map built from world-atlas/countries-110m.json + d3-geo.
 */
export const GlobalNRIMap4K: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly flows: readonly NriFlowSource[];
}> = ({ width = 1840, height = 1040, flows }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { countryPaths, projection } = useMemo(() => {
    const topo = worldAtlas as unknown as Topology<{
      countries: GeometryCollection<CountryProps>;
    }>;
    const fc = feature(topo, topo.objects.countries);
    const proj = geoNaturalEarth1()
      .center([12, 22])
      .scale(width * 0.225)
      .translate([width * 0.5, height * 0.56]);
    const pathGen = geoPath(proj);
    return {
      projection: proj,
      countryPaths: fc.features.map((feat) => ({
        id: String(feat.id ?? ""),
        d: pathGen(feat) ?? "",
      })),
    };
  }, [width, height]);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
    >
      <defs>
        <clipPath id="nriWorldClip">
          <rect x={0} y={0} width={width} height={height} rx={36} />
        </clipPath>
      </defs>
      <g clipPath="url(#nriWorldClip)">
        <rect x={0} y={0} width={width} height={height} fill="#06070B" />

        {/* World landmasses, India highlighted in Emerald */}
        {countryPaths.map((c) => {
          const isIndia = c.id === "356";
          return (
            <path
              key={c.id}
              d={c.d}
              fill={isIndia ? "rgba(16, 185, 129, 0.34)" : "#10131B"}
              stroke={isIndia ? "#10B981" : "#222736"}
              strokeWidth={isIndia ? 3.5 : 1.5}
            />
          );
        })}

        {/* Curved inflow arcs + traveling capital beacon */}
        {flows.map((flow) => {
          const p1 = projection([flow.fromLonLat[0], flow.fromLonLat[1]]);
          const p2 = projection([flow.toLonLat[0], flow.toLonLat[1]]);
          if (!p1 || !p2) return null;

          const cx = (p1[0] + p2[0]) / 2;
          const cy = Math.min(p1[1], p2[1]) - 150;
          const d = `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
          const t = interpolate(
            frame,
            [flow.startFrame, flow.startFrame + 32],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          if (t <= 0.01) return null;

          // Bezier point for traveling glowing dot
          const mt = 1 - t;
          const dotX = mt * mt * p1[0] + 2 * mt * t * cx + t * t * p2[0];
          const dotY = mt * mt * p1[1] + 2 * mt * t * cy + t * t * p2[1];

          const pop = spring({
            frame: frame - flow.startFrame,
            fps,
            config: SPRING_SNAPPY,
          });
          const ox = flow.labelOffset?.[0] ?? -90;
          const oy = flow.labelOffset?.[1] ?? -68;

          return (
            <g key={flow.id} opacity={Math.min(1, pop * 1.4)}>
              <path
                d={d}
                stroke={flow.color}
                strokeWidth={5}
                strokeLinecap="round"
                strokeDasharray={1800}
                strokeDashoffset={1800 * (1 - t)}
                strokeOpacity={0.85}
              />
              <circle cx={p1[0]} cy={p1[1]} r={11} fill={flow.color} />
              {t < 0.99 ? (
                <circle
                  cx={dotX}
                  cy={dotY}
                  r={14}
                  fill="#FFFFFF"
                  stroke={flow.color}
                  strokeWidth={5}
                />
              ) : null}

              {/* Origin hub label */}
              <g
                transform={`translate(${(p1[0] + ox).toFixed(1)}, ${(p1[1] + oy).toFixed(1)})`}
              >
                <rect
                  x={0}
                  y={0}
                  width={296}
                  height={84}
                  rx={20}
                  fill="#0A0C12"
                  stroke={flow.color}
                  strokeWidth={3}
                />
                <text
                  x={20}
                  y={36}
                  fill="#F8FAFC"
                  fontSize={32}
                  fontWeight={900}
                  fontFamily={INTER_FONT}
                >
                  {flow.city}
                </text>
                <text
                  x={20}
                  y={69}
                  fill={flow.color}
                  fontSize={27}
                  fontWeight={800}
                  fontFamily={MONO_FONT}
                >
                  {flow.currencyTag}
                </text>
              </g>
            </g>
          );
        })}

        {/* Convergence glow over India target cities */}
        {[
          [72.88, 19.08, "MUMBAI"],
          [77.59, 12.97, "BENGALURU"],
          [77.21, 28.61, "DELHI-NCR"],
        ].map(([lon, lat, label]) => {
          const pt = projection([lon as number, lat as number]);
          if (!pt) return null;
          const pulse = (frame % 48) / 48;
          return (
            <g key={String(label)}>
              <circle
                cx={pt[0]}
                cy={pt[1]}
                r={10 + pulse * 38}
                stroke="#10B981"
                strokeOpacity={(1 - pulse) * 0.75}
                strokeWidth={3}
              />
              <circle
                cx={pt[0]}
                cy={pt[1]}
                r={11}
                fill="#10B981"
                stroke="#000000"
                strokeWidth={3}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/**
 * Deterministic Three.js 4-Tower Phased Release Diorama.
 * Tower 1 glows Champagne Gold; Tower 2 unlocks smoothly at `unlockTower2Frame`;
 * Towers 3 & 4 remain locked dark steel silhouettes ("Artificial Scarcity").
 */
export const ThreePhasedTowers: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly unlockTower2Frame?: number;
}> = ({ width = 1040, height = 780, unlockTower2Frame = 390 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frame = useCurrentFrame();

  const resources = useMemo(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 2.35, 9.2);
    camera.lookAt(0, 0.4, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.36));

    const key = new THREE.DirectionalLight(0xfff1d6, 3.2);
    key.position.set(4, 7, 5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x38bdf8, 1.4);
    rim.position.set(-6, 3, -4);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    // Podium base
    const podium = new THREE.Mesh(
      new THREE.BoxGeometry(7.8, 0.34, 2.4),
      new THREE.MeshStandardMaterial({
        color: 0x11131b,
        metalness: 0.85,
        roughness: 0.25,
      }),
    );
    podium.position.set(0, -1.65, 0);
    group.add(podium);

    const towerConfigs = [
      { x: -2.55, h: 3.1, phase: 1 },
      { x: -0.85, h: 3.45, phase: 2 },
      { x: 0.85, h: 3.7, phase: 3 },
      { x: 2.55, h: 3.95, phase: 4 },
    ];

    const tower2Mats: THREE.MeshStandardMaterial[] = [];
    let tower2Light: THREE.PointLight | null = null;

    for (const cfg of towerConfigs) {
      const yCenter = -1.48 + cfg.h / 2;

      if (cfg.phase === 1) {
        const body = new THREE.Mesh(
          new THREE.BoxGeometry(1.18, cfg.h, 1.18),
          new THREE.MeshStandardMaterial({
            color: 0xf59e0b,
            metalness: 0.88,
            roughness: 0.18,
            emissive: 0xd97706,
            emissiveIntensity: 0.55,
          }),
        );
        body.position.set(cfg.x, yCenter, 0);
        group.add(body);

        // Glowing floor bands
        for (let r = 0; r < 6; r++) {
          const strip = new THREE.Mesh(
            new THREE.BoxGeometry(1.22, 0.09, 1.22),
            new THREE.MeshBasicMaterial({ color: 0xfef3c7 }),
          );
          strip.position.set(cfg.x, -1.1 + r * 0.48, 0);
          group.add(strip);
        }

        const p1Light = new THREE.PointLight(0xf59e0b, 14, 10);
        p1Light.position.set(cfg.x, 1.6, 2.2);
        scene.add(p1Light);
      } else if (cfg.phase === 2) {
        const mat = new THREE.MeshStandardMaterial({
          color: 0x1a1e29,
          metalness: 0.78,
          roughness: 0.34,
          emissive: 0x000000,
          emissiveIntensity: 0,
        });
        tower2Mats.push(mat);

        const body = new THREE.Mesh(
          new THREE.BoxGeometry(1.18, cfg.h, 1.18),
          mat,
        );
        body.position.set(cfg.x, yCenter, 0);
        group.add(body);

        const wire = new THREE.Mesh(
          new THREE.BoxGeometry(1.21, cfg.h + 0.03, 1.21),
          new THREE.MeshBasicMaterial({
            color: 0xf59e0b,
            wireframe: true,
            transparent: true,
            opacity: 0.28,
          }),
        );
        wire.position.set(cfg.x, yCenter, 0);
        group.add(wire);

        tower2Light = new THREE.PointLight(0xf59e0b, 0, 10);
        tower2Light.position.set(cfg.x, 1.8, 2.2);
        scene.add(tower2Light);
      } else {
        // Locked silhouettes (Towers 3 & 4)
        const lockedBody = new THREE.Mesh(
          new THREE.BoxGeometry(1.18, cfg.h, 1.18),
          new THREE.MeshStandardMaterial({
            color: 0x0f1118,
            metalness: 0.55,
            roughness: 0.5,
          }),
        );
        lockedBody.position.set(cfg.x, yCenter, 0);
        group.add(lockedBody);

        const lockedWire = new THREE.Mesh(
          new THREE.BoxGeometry(1.21, cfg.h + 0.02, 1.21),
          new THREE.MeshBasicMaterial({
            color: 0x3b4254,
            wireframe: true,
            transparent: true,
            opacity: 0.5,
          }),
        );
        lockedWire.position.set(cfg.x, yCenter, 0);
        group.add(lockedWire);
      }
    }

    return { scene, camera, group, tower2Mats, tower2Light };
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
        renderer.toneMappingExposure = 1.25;
        const pmrem = new THREE.PMREMGenerator(renderer);
        resources.scene.environment = pmrem.fromScene(
          new RoomEnvironment(),
          0.04,
        ).texture;
        rendererRef.current = renderer;
      }

      const { scene, camera, group, tower2Mats, tower2Light } = resources;
      group.rotation.y = Math.sin(frame * 0.015) * 0.22;

      const unlockT = interpolate(
        frame,
        [unlockTower2Frame, unlockTower2Frame + 32],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      );

      for (const m of tower2Mats) {
        m.color.setHex(0x1a1e29).lerp(new THREE.Color(0xfbbf24), unlockT);
        m.emissive.setHex(0x000000).lerp(new THREE.Color(0xd97706), unlockT);
        m.emissiveIntensity = unlockT * 0.58;
      }
      if (tower2Light) {
        tower2Light.intensity = unlockT * 16;
      }

      rendererRef.current.render(scene, camera);
    } catch {
      // Safe fallback when WebGL context unavailable
    }
  }, [frame, unlockTower2Frame, width, height, resources]);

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
