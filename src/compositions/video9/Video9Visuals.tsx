import React, { useMemo } from "react";
import {
  geoGraticule10,
  geoInterpolate,
  geoMercator,
  geoOrthographic,
  geoPath,
} from "d3-geo";
import type { GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import countries50m from "world-atlas/countries-50m.json";
import { noise2D } from "@remotion/noise";
import { evolvePath } from "@remotion/paths";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { Caption } from "@remotion/captions";
import { Plane } from "lucide-react";
import { SPRING_BOUNCY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";

export const V9_RED = "#DC1424";
export const V9_RED_BRIGHT = "#FF2A3C";
export const V9_RED_DARK = "#7D0A14";
export const V9_BLACK = "#070709";
export const V9_PAPER = "#F5F3EE";

// ISO numeric codes in world-atlas countries-50m.json
export const ISO_USA = "840";
export const ISO_UKRAINE = "804";
export const ISO_EUROPE = new Set([
  "008", "020", "040", "056", "070", "100", "112", "191", "196", "203", "208",
  "233", "246", "250", "276", "300", "348", "352", "372", "380", "428", "440",
  "442", "498", "499", "528", "578", "616", "620", "642", "688", "703", "705",
  "724", "752", "756", "804", "807", "826",
]);
export const ISO_ASIA = new Set([
  "156", "392", "410", "408", "158", "764", "704", "608", "360", "458",
  "356", "586", "398", "860", "682", "784", "634", "414", "512", "368", "792",
]);
export const ISO_AFRICA = new Set([
  "012", "024", "120", "148", "180", "818", "231", "266", "288", "384",
  "404", "434", "466", "504", "516", "562", "566", "686", "706", "710",
  "729", "834", "788", "800", "894", "716",
]);

type GeoFeature = GeoPermissibleObjects & {
  id?: string;
  properties?: { name?: string };
};

let cachedCountries: GeoFeature[] | null = null;
function getWorldCountries(): GeoFeature[] {
  if (cachedCountries) return cachedCountries;
  const topo = countries50m as unknown as Parameters<typeof feature>[0] & {
    objects: { countries: Parameters<typeof feature>[1] };
  };
  const geo = feature(topo, topo.objects.countries) as unknown as {
    features: GeoFeature[];
  };
  cachedCountries = geo.features;
  return cachedCountries;
}

/**
 * Deterministic 5-6 frame camera shake helper driven by Perlin noise.
 */
export const useCameraShake = (
  triggerFrame: number,
  durationFrames = 7,
  amplitude = 18,
): { x: number; y: number; rot: number } => {
  const frame = useCurrentFrame();
  if (frame < triggerFrame || frame >= triggerFrame + durationFrames) {
    return { x: 0, y: 0, rot: 0 };
  }
  const decay = 1 - (frame - triggerFrame) / durationFrames;
  return {
    x: noise2D("shake-x", frame * 0.9, 0) * amplitude * decay,
    y: noise2D("shake-y", frame * 0.9, 2.3) * amplitude * decay,
    rot: noise2D("shake-r", frame * 0.8, 5.1) * 0.85 * decay,
  };
};

/**
 * Ambient film dust, faint tactical grid scanlines, and optional crimson alarm edge vignette.
 */
export const TacticalAtmosphere: React.FC<{
  readonly alarmPulse?: number;
}> = ({ alarmPulse = 0 }) => {
  const frame = useCurrentFrame();

  const specks = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        baseX: ((i * 397) % 1900) + 130,
        baseY: ((i * 613) % 3200) + 320,
        size: 4 + (i % 4) * 2.5,
        speed: 0.018 + (i % 5) * 0.006,
      })),
    [],
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      {/* Subtle Horizontal Scanline Texture */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 2px, transparent 2px, transparent 8px)",
          opacity: 0.45,
        }}
      />

      {/* Drifting Ambient Particles */}
      {specks.map((s) => {
        const dx = noise2D("dust-x", frame * s.speed, s.id) * 48;
        const dy = noise2D("dust-y", frame * s.speed, s.id + 31) * 48;
        const op = 0.2 + 0.3 * Math.sin(frame * 0.08 + s.id);
        return (
          <div
            key={s.id}
            style={{
              position: "absolute",
              left: s.baseX + dx,
              top: s.baseY + dy,
              width: s.size,
              height: s.size,
              borderRadius: 999,
              background: s.id % 3 === 0 ? V9_RED_BRIGHT : "#FFFFFF",
              opacity: op,
              boxShadow:
                s.id % 3 === 0 ? `0 0 12px ${V9_RED_BRIGHT}` : undefined,
            }}
          />
        );
      })}

      {/* Pulsing Crimson Alarm Border */}
      {alarmPulse > 0.02 && (
        <AbsoluteFill
          style={{
            boxShadow: `inset 0 0 ${160 * alarmPulse}px rgba(220, 20, 36, ${0.75 * alarmPulse})`,
            border: `${Math.round(8 * alarmPulse)}px solid rgba(255, 42, 60, ${0.65 * alarmPulse})`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export type GlobeArc = {
  readonly from: [number, number];
  readonly to: [number, number];
  readonly progress: number; // 0..1
  readonly severed?: boolean;
  readonly label?: string;
};

export type GlobePin = {
  readonly coords: [number, number];
  readonly label: string;
  readonly active?: boolean;
};

/**
 * True Spherical 3D Rotating Crimson-Obsidian Tactical Globe (`d3-geo` geoOrthographic).
 * Zero external textures, 100% crisp vector polygons + geodesic arcs + glowing Fresnel rim.
 */
export const TacticalGlobe3D: React.FC<{
  readonly size?: number;
  readonly rotateLon: number;
  readonly rotateLat: number;
  readonly rollDeg?: number;
  readonly highlightSet?: Set<string>;
  readonly secondarySet?: Set<string>;
  readonly arcs?: readonly GlobeArc[];
  readonly pins?: readonly GlobePin[];
}> = ({
  size = 1660,
  rotateLon,
  rotateLat,
  rollDeg = -14,
  highlightSet,
  secondarySet,
  arcs = [],
  pins = [],
}) => {
  const frame = useCurrentFrame();
  const radius = size * 0.43;
  const cx = size / 2;
  const cy = size / 2;

  const world = getWorldCountries();

  const projection = useMemo(
    () =>
      geoOrthographic()
        .scale(radius)
        .translate([cx, cy])
        .rotate([rotateLon, rotateLat, rollDeg])
        .clipAngle(90),
    [radius, cx, cy, rotateLon, rotateLat, rollDeg],
  );

  const pathGen = useMemo(() => geoPath(projection), [projection]);
  const graticuleD = useMemo(() => pathGen(geoGraticule10()) ?? "", [pathGen]);

  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        <radialGradient id="globeSphereFill" cx="38%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#1B1318" />
          <stop offset="55%" stopColor="#0C0C10" />
          <stop offset="100%" stopColor="#040406" />
        </radialGradient>
        <radialGradient id="globeAtmoGlow" cx="50%" cy="50%" r="54%">
          <stop offset="72%" stopColor={V9_RED} stopOpacity="0" />
          <stop offset="91%" stopColor={V9_RED} stopOpacity="0.32" />
          <stop offset="100%" stopColor={V9_RED_BRIGHT} stopOpacity="0.65" />
        </radialGradient>
        <radialGradient id="outerAura" cx="50%" cy="50%" r="50%">
          <stop offset="45%" stopColor={V9_RED} stopOpacity="0.26" />
          <stop offset="100%" stopColor={V9_RED} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer Halo */}
      <circle cx={cx} cy={cy} r={radius * 1.28} fill="url(#outerAura)" />

      {/* Sphere Ocean Base */}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="url(#globeSphereFill)"
        stroke={V9_RED}
        strokeWidth={4}
      />

      {/* Latitude/Longitude Tactical Grid */}
      <path
        d={graticuleD}
        fill="none"
        stroke="rgba(220, 20, 36, 0.22)"
        strokeWidth={1.6}
      />

      {/* World Continents */}
      {world.map((c, idx) => {
        const id = String(c.id ?? idx);
        const d = pathGen(c);
        if (!d) return null;
        const isPrimary = highlightSet?.has(id) ?? false;
        const isSecondary = secondarySet?.has(id) ?? false;
        return (
          <path
            key={id}
            d={d}
            fill={
              isPrimary ? V9_RED : isSecondary ? "#3B1218" : "#181920"
            }
            stroke={
              isPrimary
                ? "#FF7A85"
                : isSecondary
                  ? "#DC1424"
                  : "#343642"
            }
            strokeWidth={isPrimary ? 2.6 : 1.4}
          />
        );
      })}

      {/* Geodesic Great-Circle Flight / Command Arcs */}
      {arcs.map((arc, idx) => {
        const interp = geoInterpolate(arc.from, arc.to);
        const pts: Array<[number, number]> = [];
        const steps = 28;
        const maxStep = Math.max(1, Math.floor(steps * Math.min(1, Math.max(0, arc.progress))));
        for (let s = 0; s <= maxStep; s++) {
          const p = projection(interp(s / steps));
          if (p) pts.push(p);
        }
        if (pts.length < 2) return null;
        const lineD =
          "M " + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L ");
        const tip = pts[pts.length - 1];
        return (
          <g key={idx}>
            <path
              d={lineD}
              fill="none"
              stroke={arc.severed ? "#FF3B4E" : "#FFFFFF"}
              strokeWidth={10}
              strokeOpacity={0.28}
              strokeLinecap="round"
            />
            <path
              d={lineD}
              fill="none"
              stroke={arc.severed ? V9_RED_BRIGHT : "#FFFFFF"}
              strokeWidth={5}
              strokeDasharray={arc.severed ? "18 14" : undefined}
              strokeLinecap="round"
            />
            {arc.severed ? (
              <g transform={`translate(${tip[0]}, ${tip[1]})`}>
                <line x1={-24} y1={-24} x2={24} y2={24} stroke="#FFFFFF" strokeWidth={8} />
                <line x1={24} y1={-24} x2={-24} y2={24} stroke="#FFFFFF" strokeWidth={8} />
              </g>
            ) : (
              <circle
                cx={tip[0]}
                cy={tip[1]}
                r={12 + pulse * 6}
                fill="#FFFFFF"
                stroke={V9_RED_BRIGHT}
                strokeWidth={5}
              />
            )}
          </g>
        );
      })}

      {/* Active Surface Pins */}
      {pins.map((pin) => {
        // Clip test using center distance vs 90deg hemisphere
        const p = projection(pin.coords);
        if (!p) return null;
        // Double check spherical visibility via pathGen Point
        const vis = pathGen({ type: "Point", coordinates: pin.coords });
        if (!vis) return null;
        return (
          <g key={pin.label} transform={`translate(${p[0]}, ${p[1]})`}>
            {pin.active !== false && (
              <circle
                r={26 + pulse * 26}
                fill="none"
                stroke={V9_RED_BRIGHT}
                strokeWidth={4}
                opacity={0.85 - pulse * 0.55}
              />
            )}
            <circle r={13} fill="#FFFFFF" stroke={V9_RED} strokeWidth={5} />
            <rect
              x={18}
              y={-26}
              width={pin.label.length * 24 + 28}
              height={48}
              rx={8}
              fill="rgba(7,7,9,0.9)"
              stroke="#FFFFFF"
              strokeWidth={2}
            />
            <text
              x={32}
              y={8}
              fill="#FFFFFF"
              fontFamily={MONO_FONT}
              fontSize={34}
              fontWeight={900}
              letterSpacing={2}
            >
              {pin.label}
            </text>
          </g>
        );
      })}

      {/* 3D Fresnel Rim Glow & Orbital Telemetry Ring */}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="url(#globeAtmoGlow)"
        pointerEvents="none"
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx={radius * 1.13}
        ry={radius * 0.34}
        fill="none"
        stroke="rgba(220, 20, 36, 0.38)"
        strokeWidth={2.5}
        strokeDasharray="16 14"
        transform={`rotate(${-18 + frame * 0.12} ${cx} ${cy})`}
      />
    </svg>
  );
};

export type EuropeMapMode = "overview" | "ukraineZoom" | "withdrawal";

/**
 * Upgraded 2.5D Tilted Europe Tactical War Map (`d3-geo` + `world-atlas/countries-50m.json`)
 * with rotating 360° crimson radar wedge, crisp obstacle labels, and animated aircraft icons.
 */
export const EuropeTacticalMap: React.FC<{
  readonly mode: EuropeMapMode;
  readonly showBasePins?: boolean;
  readonly showSupplyArc?: number; // 0..1
  readonly supplySevered?: boolean;
  readonly showWithdrawArcs?: number; // 0..1
  readonly tiltXDeg?: number;
}> = ({
  mode,
  showBasePins = false,
  showSupplyArc = 0,
  supplySevered = false,
  showWithdrawArcs = 0,
  tiltXDeg = 18,
}) => {
  const frame = useCurrentFrame();
  const width = 2160;
  const height = 2400;

  const { countries, markers, rzeszowPt, kyivPt, withdrawPaths } = useMemo(() => {
    const features = getWorldCountries();

    const center: [number, number] =
      mode === "ukraineZoom"
        ? [28.0, 49.0]
        : mode === "withdrawal"
          ? [12.5, 48.5]
          : [18.5, 50.0];
    const scale =
      mode === "ukraineZoom" ? 3300 : mode === "withdrawal" ? 2050 : 2150;

    const projection = geoMercator()
      .center(center)
      .scale(scale)
      .translate([width * 0.52, height * 0.46]);

    const pathGen = geoPath(projection);

    const countryPaths = features
      .filter(
        (f) =>
          ISO_EUROPE.has(String(f.id)) ||
          String(f.id) === "643" ||
          String(f.id) === "792",
      )
      .map((f) => ({
        id: String(f.id),
        isUkraine: String(f.id) === ISO_UKRAINE,
        isPoland: String(f.id) === "616",
        d: pathGen(f) ?? "",
      }))
      .filter((c) => c.d.length > 0);

    const bases: ReadonlyArray<{
      readonly name: string;
      readonly coords: [number, number];
    }> = [
      { name: "RAMSTEIN", coords: [7.6, 49.44] },
      { name: "VICENZA", coords: [11.55, 45.55] },
      { name: "ROTA", coords: [-6.35, 36.62] },
      { name: "RZESZÓW", coords: [22.0, 50.04] },
      { name: "WARSAW", coords: [21.01, 52.23] },
      { name: "BUCHAREST", coords: [26.1, 44.43] },
    ];

    const mappedMarkers = bases
      .map((b) => {
        const pt = projection(b.coords);
        return pt ? { name: b.name, x: pt[0], y: pt[1] } : null;
      })
      .filter((m): m is { name: string; x: number; y: number } => m !== null);

    const rz = projection([22.0, 50.04]) ?? [800, 1000];
    const ky = projection([30.52, 50.45]) ?? [1350, 960];

    const wPaths = mappedMarkers
      .filter((m) => m.name !== "BUCHAREST")
      .map((m, idx) => {
        const targetX = -160;
        const targetY = m.y - 140 + idx * 45;
        const cxPt = (m.x + targetX) / 2;
        const cyPt = Math.min(m.y, targetY) - 180;
        return {
          name: m.name,
          start: [m.x, m.y] as [number, number],
          ctrl: [cxPt, cyPt] as [number, number],
          end: [targetX, targetY] as [number, number],
          d: `M ${m.x} ${m.y} Q ${cxPt} ${cyPt} ${targetX} ${targetY}`,
        };
      });

    return {
      countries: countryPaths,
      markers: mappedMarkers,
      rzeszowPt: rz,
      kyivPt: ky,
      withdrawPaths: wPaths,
    };
  }, [mode]);

  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.22);
  const supplyArcD = `M ${rzeszowPt[0]} ${rzeszowPt[1]} Q ${(rzeszowPt[0] + kyivPt[0]) / 2} ${Math.min(rzeszowPt[1], kyivPt[1]) - 170} ${kyivPt[0]} ${kyivPt[1]}`;
  const supplyEvolved = evolvePath(showSupplyArc, supplyArcD);
  const radarAngle = (frame * 3.8) % 360;

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        transform: `perspective(2400px) rotateX(${tiltXDeg}deg)`,
        transformStyle: "preserve-3d",
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ display: "block" }}
      >
        <defs>
          <radialGradient id="crimsonMapGlow" cx="62%" cy="48%" r="52%">
            <stop offset="0%" stopColor={V9_RED} stopOpacity="0.34" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="radarWedgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={V9_RED_BRIGHT} stopOpacity="0.42" />
            <stop offset="100%" stopColor={V9_RED} stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width={width} height={height} fill="url(#crimsonMapGlow)" />

        {/* Radar Rings centered over Kyiv/Central Europe */}
        {[340, 620, 920].map((r) => (
          <circle
            key={r}
            cx={kyivPt[0]}
            cy={kyivPt[1]}
            r={r}
            fill="none"
            stroke="rgba(220, 20, 36, 0.24)"
            strokeWidth={2}
            strokeDasharray="12 12"
          />
        ))}

        {/* Rotating Radar Sweep Wedge */}
        <g transform={`translate(${kyivPt[0]}, ${kyivPt[1]}) rotate(${radarAngle})`}>
          <path
            d="M 0 0 L 920 -180 A 940 940 0 0 1 920 180 Z"
            fill="url(#radarWedgeGrad)"
            opacity={0.55}
          />
          <line x1={0} y1={0} x2={930} y2={0} stroke={V9_RED_BRIGHT} strokeWidth={3} opacity={0.75} />
        </g>

        {/* Countries */}
        {countries.map((c) => (
          <path
            key={c.id}
            d={c.d}
            fill={
              c.isUkraine
                ? V9_RED
                : c.isPoland && mode === "ukraineZoom"
                  ? "#271419"
                  : "#14151B"
            }
            stroke={
              c.isUkraine
                ? "#FF707D"
                : c.isPoland && mode === "ukraineZoom"
                  ? "#F87171"
                  : "#3E3F4E"
            }
            strokeWidth={c.isUkraine ? 4.5 : 2.2}
          />
        ))}

        {/* Ukraine Huge Tactical Label */}
        {mode !== "withdrawal" && (
          <g transform={`translate(${kyivPt[0] + 35}, ${kyivPt[1] + 95})`}>
            <text
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={MONO_FONT}
              fontSize={mode === "ukraineZoom" ? 64 : 52}
              fontWeight={900}
              letterSpacing={8}
            >
              UKRAINE
            </text>
          </g>
        )}

        {/* Logistics Rzeszów -> Kyiv Corridor + Cut Marker */}
        {showSupplyArc > 0 && (
          <g>
            <path
              d={supplyArcD}
              fill="none"
              stroke={supplySevered ? V9_RED_BRIGHT : "#FFFFFF"}
              strokeWidth={10}
              strokeDasharray={supplySevered ? "24 18" : supplyEvolved.strokeDasharray}
              strokeDashoffset={supplySevered ? 0 : supplyEvolved.strokeDashoffset}
              strokeLinecap="round"
            />
            <circle
              cx={rzeszowPt[0]}
              cy={rzeszowPt[1]}
              r={20}
              fill="#FFFFFF"
              stroke={V9_RED}
              strokeWidth={6}
            />
            <rect
              x={rzeszowPt[0] - 580}
              y={rzeszowPt[1] - 110}
              width={560}
              height={68}
              rx={10}
              fill="rgba(7,7,9,0.92)"
              stroke="#FFFFFF"
              strokeWidth={3}
            />
            <text
              x={rzeszowPt[0] - 300}
              y={rzeszowPt[1] - 63}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={MONO_FONT}
              fontSize={40}
              fontWeight={900}
              letterSpacing={2}
            >
              RZESZÓW HUB • POLAND
            </text>

            {supplySevered && (
              <g
                transform={`translate(${(rzeszowPt[0] + kyivPt[0]) / 2}, ${
                  Math.min(rzeszowPt[1], kyivPt[1]) - 85
                })`}
              >
                <circle r={54} fill={V9_RED} stroke="#FFFFFF" strokeWidth={5} />
                <line x1={-24} y1={-24} x2={24} y2={24} stroke="#FFFFFF" strokeWidth={9} />
                <line x1={24} y1={-24} x2={-24} y2={24} stroke="#FFFFFF" strokeWidth={9} />
              </g>
            )}
          </g>
        )}

        {/* NATO Military Base Pins */}
        {showBasePins &&
          markers.map((m) => {
            const labelW = m.name.length * 25 + 36;
            return (
              <g key={m.name} transform={`translate(${m.x}, ${m.y})`}>
                <circle
                  r={32 + pulse * 24}
                  fill="none"
                  stroke={V9_RED_BRIGHT}
                  strokeWidth={4}
                  opacity={0.85 - pulse * 0.5}
                />
                <circle r={14} fill="#FFFFFF" stroke={V9_RED} strokeWidth={5} />
                {(mode === "withdrawal" ||
                  m.name === "RAMSTEIN" ||
                  m.name === "VICENZA" ||
                  m.name === "ROTA" ||
                  m.name === "WARSAW") && (
                  <g transform="translate(24, -26)">
                    <rect
                      width={labelW}
                      height={52}
                      rx={8}
                      fill="rgba(7,7,9,0.9)"
                      stroke="rgba(255,255,255,0.65)"
                      strokeWidth={2}
                    />
                    <text
                      x={18}
                      y={37}
                      fill="#FFFFFF"
                      fontFamily={MONO_FONT}
                      fontSize={36}
                      fontWeight={900}
                      letterSpacing={2}
                    >
                      {m.name}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

        {/* Troop Withdrawal Westward Crimson Curves */}
        {showWithdrawArcs > 0 &&
          withdrawPaths.map((wp, i) => {
            const prog = interpolate(
              showWithdrawArcs,
              [i * 0.08, i * 0.08 + 0.55],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const ev = evolvePath(prog, wp.d);
            return (
              <path
                key={wp.name}
                d={wp.d}
                fill="none"
                stroke={V9_RED_BRIGHT}
                strokeWidth={8}
                strokeLinecap="round"
                strokeDasharray={ev.strokeDasharray}
                strokeDashoffset={ev.strokeDashoffset}
              />
            );
          })}
      </svg>

      {/* Flying Military Transport Jet Icons along evacuation vectors */}
      {showWithdrawArcs > 0 &&
        withdrawPaths.slice(0, 3).map((wp, i) => {
          const t = interpolate(
            showWithdrawArcs,
            [i * 0.08, i * 0.08 + 0.65],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          if (t <= 0.05 || t >= 0.98) return null;
          const omt = 1 - t;
          const jx = omt * omt * wp.start[0] + 2 * omt * t * wp.ctrl[0] + t * t * wp.end[0];
          const jy = omt * omt * wp.start[1] + 2 * omt * t * wp.ctrl[1] + t * t * wp.end[1];
          return (
            <div
              key={`jet-${wp.name}`}
              style={{
                position: "absolute",
                left: jx - 32,
                top: jy - 32,
                width: 64,
                height: 64,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: V9_RED,
                borderRadius: 999,
                border: "3px solid #FFFFFF",
                boxShadow: `0 0 28px ${V9_RED_BRIGHT}`,
                transform: "rotate(-155deg)",
              }}
            >
              <Plane size={36} color="#FFFFFF" strokeWidth={2.5} />
            </div>
          );
        })}
    </div>
  );
};

/**
 * Enlarged Bold Editorial Stamp Banner (88-100px display, rotated impact seal)
 */
export const EditorialStampBanner: React.FC<{
  readonly text: string;
  readonly subtext?: string;
  readonly variant?: "crimson" | "white" | "outline";
  readonly tiltDeg?: number;
  readonly scale?: number;
  readonly fontSize?: number;
}> = ({
  text,
  subtext,
  variant = "crimson",
  tiltDeg = -2.2,
  scale = 1,
  fontSize = 94,
}) => {
  const bg =
    variant === "white"
      ? "#FFFFFF"
      : variant === "outline"
        ? "rgba(8,8,10,0.95)"
        : V9_RED;
  const fg = variant === "white" ? "#09090B" : "#FFFFFF";
  const border =
    variant === "white" ? `8px solid ${V9_BLACK}` : "5px solid #FFFFFF";

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `rotate(${tiltDeg}deg) scale(${scale})`,
        maxWidth: 1860,
      }}
    >
      <div
        style={{
          padding: "28px 66px",
          background: bg,
          border,
          boxShadow: "0 28px 80px rgba(0,0,0,0.85)",
          fontFamily: JAKARTA_FONT,
          fontSize,
          fontWeight: 900,
          color: fg,
          letterSpacing: 2,
          lineHeight: 1.0,
          textAlign: "center",
          textTransform: "uppercase",
        }}
      >
        {text}
      </div>
      {subtext ? (
        <div
          style={{
            marginTop: 16,
            padding: "14px 38px",
            background: "#09090B",
            border: "3px solid rgba(255,255,255,0.4)",
            fontFamily: MONO_FONT,
            fontSize: 44,
            fontWeight: 900,
            color: "#F8FAFC",
            letterSpacing: 3,
            textAlign: "center",
          }}
        >
          {subtext}
        </div>
      ) : null}
    </div>
  );
};

/**
 * Tactical Aerial Reconnaissance Photo with dynamic rotating target reticle & large HUD pin.
 */
export const TacticalAerialRecon: React.FC<{
  readonly assetPath: string;
  readonly targetLabel: string;
  readonly bottomTag?: string;
  readonly durationFrames?: number;
  readonly reticleTop?: string;
}> = ({
  assetPath,
  targetLabel,
  bottomTag,
  durationFrames = 180,
  reticleTop = "48%",
}) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, durationFrames], [1.06, 1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [0, durationFrames], [18, -18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.24);
  const spin = frame * 1.4;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: V9_BLACK }}>
      <Img
        src={staticFile(assetPath)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom}) translateY(${panY}px)`,
          opacity: 0.8,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,6,8,0.92) 0%, rgba(6,6,8,0.34) 26%, rgba(6,6,8,0.22) 66%, rgba(6,6,8,0.92) 100%)",
        }}
      />

      {/* Rotating Crimson Tactical Target Rings behind Crosshair Tag */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: reticleTop,
          width: 680,
          height: 680,
          transform: `translate(-50%, -50%) rotate(${spin}deg)`,
          borderRadius: 999,
          border: "3px dashed rgba(220, 20, 36, 0.58)",
          pointerEvents: "none",
        }}
      />

      {/* Crisp Oversized Crosshair Tag */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: reticleTop,
          transform: "translate(-50%, -50%)",
          display: "flex",
          alignItems: "center",
          gap: 24,
          padding: "20px 46px",
          background: "rgba(9, 9, 11, 0.9)",
          border: "4px solid #FFFFFF",
          boxShadow: "0 20px 60px rgba(0,0,0,0.85)",
        }}
      >
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 54,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: 4,
            whiteSpace: "nowrap",
          }}
        >
          {targetLabel}
        </span>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 999,
            border: "5px solid #FFFFFF",
            background: pulse > 0.5 ? V9_RED_BRIGHT : "transparent",
            boxShadow: pulse > 0.5 ? `0 0 22px ${V9_RED_BRIGHT}` : undefined,
          }}
        />
      </div>

      {bottomTag ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 980,
            transform: "translateX(-50%)",
            padding: "20px 48px",
            background: "rgba(9, 9, 11, 0.92)",
            border: "3px solid rgba(255,255,255,0.45)",
            fontFamily: MONO_FONT,
            fontSize: 48,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: 3,
            whiteSpace: "nowrap",
            boxShadow: "0 20px 50px rgba(0,0,0,0.85)",
          }}
        >
          {bottomTag}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// Highlighted trigger words for Editorial Block Captions
const RED_HIGHLIGHT_WORDS = new Set([
  "pentagon", "drafted", "cut", "off", "ukraine", "ukraine.", "europe", "europe.",
  "no", "spin.", "facts—no", "midnight", "friday,", "december", "11th.", "monday,",
  "7th,", "journal", "directive", "pete", "hegseth.", "shuts", "down,", "halt", "all",
  "support", "everything—intelligence", "weapons", "logistics", "rzeszów,", "poland.",
  "step", "two:", "withdrawing", "80,000", "troops", "ramstein", "vicenza—and",
  "nearly", "every", "nato.", "trump", "threat", "truth", "social,", "democrats",
  "shutdown,", "asia,", "africa,", "unsigned—and", "split", "warns", "sign",
  "leverage", "congress", "stopgap", "fails,", "weekend.", "share", "shutdown",
  "closes", "national", "parks.",
]);

/**
 * Upgraded Instagram-Safe Upper-Zone Editorial Kinetic Captions:
 * - Positioned lower (`top: 600px`) inside safe 4:5 & 9:16 viewing area so IG headers never crop text!
 * - Larger `104px` bold typography in crisp 3-4 word bursts with spring word pop + slanted crimson/black blocks.
 */
export const EditorialTopCaptions: React.FC<{
  readonly captions: readonly Caption[];
  readonly crimsonBgStartFrame?: number;
}> = ({ captions, crimsonBgStartFrame = 2505 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / 30) * 1000;

  // Tight 3-4 word chunks for faster visual rhythm
  const chunks = useMemo(() => {
    const out: Array<{ words: Caption[]; startMs: number; endMs: number }> = [];
    let buf: Caption[] = [];
    for (const c of captions) {
      buf.push(c);
      const t = c.text.trim();
      if (
        buf.length >= 4 ||
        t.endsWith(".") ||
        t.endsWith("?") ||
        t.endsWith(",") ||
        t.endsWith("—")
      ) {
        out.push({
          words: buf,
          startMs: buf[0].startMs,
          endMs: buf[buf.length - 1].endMs + 240,
        });
        buf = [];
      }
    }
    if (buf.length > 0) {
      out.push({
        words: buf,
        startMs: buf[0].startMs,
        endMs: buf[buf.length - 1].endMs + 500,
      });
    }
    return out;
  }, [captions]);

  const activeChunk =
    chunks.find((ch) => timeMs >= ch.startMs && timeMs <= ch.endMs) ??
    chunks.filter((ch) => timeMs >= ch.startMs).pop() ??
    chunks[0];

  if (!activeChunk) return null;

  const isCrimsonBg =
    frame >= crimsonBgStartFrame ||
    (frame >= 522 && frame < 576) ||
    (frame >= 1950 && frame < 2300);

  return (
    <div
      style={{
        position: "absolute",
        left: 140,
        right: 140,
        top: 600,
        zIndex: 45,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          gap: "16px 34px",
          alignItems: "center",
          fontFamily: JAKARTA_FONT,
          fontSize: 102,
          fontWeight: 900,
          lineHeight: 1.14,
          letterSpacing: -0.5,
          padding: "22px 32px",
          borderRadius: 24,
          background: "rgba(7, 7, 9, 0.58)",
          borderLeft: `8px solid ${isCrimsonBg ? "#FFFFFF" : V9_RED}`,
          boxShadow: "0 20px 50px rgba(0,0,0,0.65)",
        }}
      >
        {activeChunk.words.map((w, idx) => {
          const text = w.text.trim();
          const spoken = timeMs >= w.startMs;
          const isCurrent = timeMs >= w.startMs && timeMs <= w.endMs;
          const isHot = RED_HIGHLIGHT_WORDS.has(text.toLowerCase());
          const wordFrame = Math.round((w.startMs / 1000) * 30);
          const pop = spoken
            ? spring({
                frame: frame - wordFrame,
                fps,
                config: SPRING_BOUNCY,
              })
            : 0;
          const boxBg =
            spoken && isHot
              ? isCrimsonBg
                ? "#09090B"
                : V9_RED
              : "transparent";

          return (
            <span
              key={`${w.startMs}-${idx}`}
              style={{
                display: "inline-block",
                padding: boxBg !== "transparent" ? "6px 22px 10px" : "6px 6px",
                background: boxBg,
                color: spoken
                  ? isCurrent && !isHot
                    ? "#FFE4E6"
                    : "#FFFFFF"
                  : "rgba(255,255,255,0.38)",
                transform: `${
                  spoken
                    ? `scale(${interpolate(pop, [0, 0.45, 1], [1.0, 1.06, 1.0])})`
                    : "scale(1)"
                } ${boxBg !== "transparent" ? "skewX(-4deg)" : ""}`,
                textShadow: "0 6px 20px rgba(0,0,0,0.85)",
                boxShadow:
                  boxBg !== "transparent"
                    ? "0 10px 28px rgba(0,0,0,0.55)"
                    : "none",
              }}
            >
              {text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
