import React, { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import countries50m from "world-atlas/countries-50m.json";
import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
  Img,
  Loop,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { V9_BLACK, V9_PAPER, V9_RED, V9_RED_BRIGHT } from "../video9/Video9Visuals";

export { V9_BLACK as V13_BLACK, V9_PAPER as V13_PAPER, V9_RED as V13_RED, V9_RED_BRIGHT as V13_RED_BRIGHT };

type GeoFeature = GeoPermissibleObjects & {
  id?: string;
  properties?: { name?: string };
};

let cachedWorld: GeoFeature[] | null = null;
function getWorld(): GeoFeature[] {
  if (cachedWorld) return cachedWorld;
  const topo = countries50m as unknown as Parameters<typeof feature>[0] & {
    objects: { countries: Parameters<typeof feature>[1] };
  };
  cachedWorld = (feature(topo, topo.objects.countries) as unknown as { features: GeoFeature[] }).features;
  return cachedWorld;
}

const BALKAN_NEIGHBORS = new Set(["070", "191", "348", "642", "100", "499", "807"]);

/**
 * Lightweight zero-lag 4K atmospheric overlay (subtle scanline grid + alarm edge vignette,
 * avoiding heavy per-frame blur/Perlin noise loops to keep 4K renders 2x-3x faster).
 */
export const FastNoirAtmosphere: React.FC<{ readonly alarmPulse?: number }> = ({ alarmPulse = 0.25 }) => {
  const frame = useCurrentFrame();
  const edgeOpacity = alarmPulse * (0.65 + 0.35 * Math.sin(frame * 0.28));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 2px, transparent 2px, transparent 8px)",
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, transparent 58%, rgba(220,20,36,${edgeOpacity * 0.52}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Full-bleed 2160x3840 dynamic backdrop with smooth zoom/pan and crimson-obsidian shading.
 */
export const FastCrimsonBackdrop: React.FC<{
  readonly src: string;
  readonly opacity?: number;
  readonly startScale?: number;
  readonly endScale?: number;
  readonly panX?: number;
  readonly redWash?: number;
}> = ({
  src,
  opacity = 0.54,
  startScale = 1.02,
  endScale = 1.12,
  panX = -18,
  redWash = 0.28,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(t, [0, 1], [startScale, endScale]);
  const tx = interpolate(t, [0, 1], [0, panX]);

  return (
    <AbsoluteFill style={{ background: V9_BLACK, overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          inset: -50,
          width: "calc(100% + 100px)",
          height: "calc(100% + 100px)",
          objectFit: "cover",
          opacity,
          transform: `translate3d(${tx}px, 0, 0) scale(${scale})`,
          filter: "contrast(1.12) saturate(0.9)",
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(220,20,36,${redWash}) 0%, rgba(7,7,9,0.52) 66%, rgba(7,7,9,0.92) 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.18) 24%, rgba(7,7,9,0.14) 76%, rgba(7,7,9,0.88) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Full-screen (2160x3840) dynamic zooming Serbia / Belgrade / Baric vector map.
 */
export const FullScreenSerbiaMap: React.FC = () => {
  const frame = useCurrentFrame();
  const world = useMemo(() => getWorld(), []);

  const projection = useMemo(
    () =>
      geoMercator()
        .center([20.6, 44.15])
        .scale(13800)
        .translate([1080, 1820]),
    [],
  );
  const pathGen = useMemo(() => geoPath().projection(projection), [projection]);
  const belgrade = projection([20.4489, 44.7866]) ?? [1080, 1680];
  const baric = projection([20.26, 44.65]) ?? [1040, 1730];

  const zoom = interpolate(frame, [0, 140], [1.0, 1.32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + ((frame * 0.06) % 1.6);
  const pulseAlpha = Math.max(0, 1 - ((frame * 0.06) % 1.6) / 1.6);

  return (
    <svg
      width={2160}
      height={3840}
      viewBox="0 0 2160 3840"
      style={{
        position: "absolute",
        inset: 0,
        transform: `scale(${zoom})`,
        transformOrigin: `${baric[0]}px ${baric[1]}px`,
      }}
    >
      <defs>
        <radialGradient id="serbiaBeacon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={V9_RED_BRIGHT} stopOpacity="0.65" />
          <stop offset="100%" stopColor={V9_RED} stopOpacity="0" />
        </radialGradient>
      </defs>

      {world
        .filter((c) => BALKAN_NEIGHBORS.has(String(c.id)))
        .map((c, idx) => (
          <path
            key={String(c.id ?? idx)}
            d={pathGen(c) ?? ""}
            fill="rgba(20, 20, 26, 0.62)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={3}
          />
        ))}

      {world
        .filter((c) => String(c.id) === "688")
        .map((c, idx) => (
          <path
            key={`rs-${idx}`}
            d={pathGen(c) ?? ""}
            fill={V9_RED}
            fillOpacity={0.62}
            stroke="#FFFFFF"
            strokeWidth={6}
          />
        ))}

      <circle cx={baric[0]} cy={baric[1]} r={260} fill="url(#serbiaBeacon)" />
      <circle
        cx={baric[0]}
        cy={baric[1]}
        r={58 * pulse}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={5}
        opacity={pulseAlpha * 0.9}
      />
      <circle cx={belgrade[0]} cy={belgrade[1]} r={16} fill="#FFFFFF" />
      <circle cx={baric[0]} cy={baric[1]} r={24} fill={V9_RED_BRIGHT} stroke="#FFFFFF" strokeWidth={7} />

      <g transform={`translate(${baric[0] + 42}, ${baric[1] - 44})`}>
        <rect x={0} y={0} width={450} height={82} rx={14} fill="#09090D" stroke="#FFFFFF" strokeWidth={4} />
        <text
          x={225}
          y={55}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={38}
          fontWeight={900}
          fontFamily={MONO_FONT}
          letterSpacing={2}
        >
          BARIČ • BELGRADE
        </text>
      </g>
    </svg>
  );
};

/**
 * Full-screen European vector map showing 700km seismic shockwave rings radiating outward from Belgrade.
 */
export const Europe700KmSeismicMap: React.FC = () => {
  const frame = useCurrentFrame();
  const world = useMemo(() => getWorld(), []);

  const projection = useMemo(
    () =>
      geoMercator()
        .center([18.5, 45.2])
        .scale(3400)
        .translate([1080, 1740]),
    [],
  );
  const pathGen = useMemo(() => geoPath().projection(projection), [projection]);
  const epicenter = projection([20.32, 44.65]) ?? [1120, 1780];
  const vienna = projection([16.37, 48.2]) ?? [950, 1520];
  const athens = projection([23.72, 37.98]) ?? [1320, 2240];
  const rome = projection([12.49, 41.9]) ?? [700, 1980];

  const r1 = interpolate(frame, [0, 80], [60, 560], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const r2 = ((frame * 9) % 560) + 40;

  return (
    <svg width={2160} height={3840} viewBox="0 0 2160 3840" style={{ position: "absolute", inset: 0 }}>
      {world.map((c, idx) => {
        const isSerbia = String(c.id) === "688";
        return (
          <path
            key={String(c.id ?? idx)}
            d={pathGen(c) ?? ""}
            fill={isSerbia ? V9_RED : "rgba(18, 18, 24, 0.56)"}
            fillOpacity={isSerbia ? 0.72 : 0.7}
            stroke={isSerbia ? "#FFFFFF" : "rgba(255,255,255,0.18)"}
            strokeWidth={isSerbia ? 5 : 2}
          />
        );
      })}

      <circle
        cx={epicenter[0]}
        cy={epicenter[1]}
        r={r1}
        fill="rgba(220,20,36,0.16)"
        stroke={V9_RED_BRIGHT}
        strokeWidth={6}
        strokeDasharray="18 12"
      />
      <circle
        cx={epicenter[0]}
        cy={epicenter[1]}
        r={r2}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={4}
        opacity={Math.max(0, 1 - r2 / 600)}
      />

      {[
        { pt: vienna, name: "VIENNA" },
        { pt: athens, name: "ATHENS" },
        { pt: rome, name: "ROME" },
      ].map((city) => (
        <g key={city.name}>
          <line
            x1={epicenter[0]}
            y1={epicenter[1]}
            x2={city.pt[0]}
            y2={city.pt[1]}
            stroke="rgba(255,255,255,0.55)"
            strokeWidth={4}
            strokeDasharray="12 10"
          />
          <circle cx={city.pt[0]} cy={city.pt[1]} r={14} fill="#FFFFFF" />
          <text
            x={city.pt[0] + 22}
            y={city.pt[1] + 10}
            fill="#FFFFFF"
            fontSize={34}
            fontWeight={900}
            fontFamily={MONO_FONT}
          >
            {city.name}
          </text>
        </g>
      ))}
      <circle cx={epicenter[0]} cy={epicenter[1]} r={26} fill={V9_RED_BRIGHT} stroke="#FFFFFF" strokeWidth={7} />
    </svg>
  );
};

/**
 * Framed documentary video card safely looping inside clip duration (`durationInFrames=140`).
 */
export const Video13ClipCard: React.FC<{
  readonly src: string;
  readonly tag: string;
  readonly caption?: string;
  readonly width?: number;
  readonly height?: number;
  readonly startFrom?: number;
  readonly loopFrames?: number;
  readonly playbackRate?: number;
}> = ({
  src,
  tag,
  caption,
  width = 1840,
  height = 1040,
  startFrom = 0,
  loopFrames = 140,
  playbackRate = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRING_SNAPPY });
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.25);

  return (
    <div
      style={{
        width,
        transform: `scale(${interpolate(enter, [0, 1], [0.94, 1])})`,
        opacity: enter,
        borderRadius: 28,
        overflow: "hidden",
        border: "4px solid rgba(255,255,255,0.88)",
        background: "#09090D",
        boxShadow: "0 28px 70px rgba(0,0,0,0.85)",
        position: "relative",
      }}
    >
      <div style={{ width, height, position: "relative", overflow: "hidden" }}>
        <Loop durationInFrames={loopFrames}>
          <OffthreadVideo
            src={staticFile(src)}
            startFrom={startFrom}
            playbackRate={playbackRate}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "contrast(1.1) saturate(0.95)",
            }}
          />
        </Loop>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0) 68%, rgba(7,7,9,0.86) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 22,
            left: 24,
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "10px 24px",
            background: "rgba(9, 9, 13, 0.9)",
            border: `3px solid ${V9_RED}`,
            borderRadius: 12,
          }}
        >
          <div style={{ width: 18, height: 18, borderRadius: "50%", background: V9_RED_BRIGHT, opacity: pulse }} />
          <span style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FFFFFF", letterSpacing: 2 }}>
            {tag}
          </span>
        </div>
        {caption && (
          <div
            style={{
              position: "absolute",
              left: 34,
              right: 34,
              bottom: 24,
              fontFamily: JAKARTA_FONT,
              fontSize: 56,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.06,
            }}
          >
            {caption}
          </div>
        )}
      </div>
    </div>
  );
};

export const Video13Stamp: React.FC<{
  readonly text: string;
  readonly delay?: number;
  readonly tiltDeg?: number;
  readonly fontSize?: number;
  readonly bg?: string;
}> = ({ text, delay = 0, tiltDeg = -5, fontSize = 86, bg = V9_RED }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < delay) return null;
  const slam = spring({ frame: frame - delay, fps, config: SPRING_BOUNCY });
  return (
    <div
      style={{
        display: "inline-block",
        padding: `${Math.round(fontSize * 0.2)}px ${Math.round(fontSize * 0.5)}px`,
        background: bg,
        border: "6px solid #FFFFFF",
        borderRadius: 16,
        fontFamily: JAKARTA_FONT,
        fontSize,
        fontWeight: 900,
        letterSpacing: 3,
        color: "#FFFFFF",
        whiteSpace: "nowrap",
        boxShadow: "0 24px 65px rgba(0,0,0,0.85)",
        opacity: Math.min(1, slam * 2.2),
        transform: `rotate(${tiltDeg}deg) scale(${interpolate(slam, [0, 1], [1.45, 1])})`,
      }}
    >
      {text}
    </div>
  );
};

// Trigger power words highlighted inside inline crimson/obsidian pills
const V13_HOT_WORDS = new Set([
  "3:40", "am", "december", "12th,", "catastrophic", "blast", "high-explosives",
  "serbia’s", "belgrade.", "2.8-magnitude", "earthquake", "700", "kilometers",
  "11", "people,", "firefighter,", "1,772", "others.", "prva", "iskra", "barič—one",
  "military", "explosives", "tnt.", "fifteen", "ten", "consecutive", "explosions",
  "shattering", "homes,", "contaminating", "water,", "6,000", "residents", "three",
  "mourning.", "vault", "prosecutor", "organized", "crime", "aleksandar", "vučić",
  "\"very", "suspicious,\"", "bratislav", "gašić", "sabotage.", "red", "flags:",
  "second", "fire", "zastava", "tervo,", "vehicle", "moscow", "criticized",
  "ammunition", "ukraine.", "caretaker", "two", "weeks", "27th", "election.",
  "1996", "2006,", "coordinated", "strike.", "defense", "morning—right",
  "industrial", "accident—or", "deliberate", "sabotage?",
]);

/**
 * Exact Video-40191 Bare Upper-Left Typography Captions (`top: 520px`).
 */
export const Video13BareTopCaptions: React.FC<{
  readonly captions: readonly Caption[];
  readonly crimsonFrames: ReadonlyArray<readonly [number, number]>;
}> = ({ captions, crimsonFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / 30) * 1000;

  const chunks = useMemo(() => {
    const out: Array<{ words: Caption[]; startMs: number; endMs: number }> = [];
    let buf: Caption[] = [];
    for (const c of captions) {
      buf.push(c);
      const t = c.text.trim();
      if (buf.length >= 4 || t.endsWith(".") || t.endsWith("?") || t.endsWith(",") || t.endsWith("—")) {
        out.push({
          words: buf,
          startMs: buf[0].startMs,
          endMs: buf[buf.length - 1].endMs + 220,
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

  const isCrimsonBg = crimsonFrames.some(([a, b]) => frame >= a && frame < b);

  return (
    <div style={{ position: "absolute", left: 140, right: 160, top: 520, zIndex: 60, pointerEvents: "none" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px 26px",
          alignItems: "center",
          fontFamily: JAKARTA_FONT,
          fontSize: 114,
          fontWeight: 900,
          lineHeight: 1.06,
          letterSpacing: -1.5,
        }}
      >
        {activeChunk.words.map((w, idx) => {
          const text = w.text.trim();
          const spoken = timeMs >= w.startMs;
          const isHot = V13_HOT_WORDS.has(text.toLowerCase());
          const wordFrame = Math.round((w.startMs / 1000) * 30);
          const pop = spoken ? spring({ frame: frame - wordFrame, fps, config: SPRING_BOUNCY }) : 0;
          const boxBg = spoken && isHot ? (isCrimsonBg ? "#09090D" : V9_RED) : "transparent";

          return (
            <span
              key={`${w.startMs}-${idx}`}
              style={{
                display: "inline-block",
                padding: boxBg !== "transparent" ? "4px 20px 8px" : "4px 4px",
                background: boxBg,
                borderRadius: boxBg !== "transparent" ? 8 : 0,
                color: spoken ? "#FFFFFF" : "rgba(255,255,255,0.46)",
                transform: spoken ? `scale(${interpolate(pop, [0, 0.45, 1], [1.0, 1.06, 1.0])})` : "scale(1)",
                textShadow:
                  boxBg !== "transparent" ? "none" : "0 8px 24px rgba(0,0,0,0.95), 0 2px 10px rgba(0,0,0,0.9)",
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
