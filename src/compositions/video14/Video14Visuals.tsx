import React, { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import countries50m from "world-atlas/countries-50m.json";
import { evolvePath } from "@remotion/paths";
import type { Caption } from "@remotion/captions";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SPRING_BOUNCY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  V13_BLACK,
  V13_PAPER,
  V13_RED,
  V13_RED_BRIGHT,
  Video13ClipCard,
  Video13Stamp,
} from "../video13/Video13Visuals";
import { useCameraShake } from "../video9/Video9Visuals";

export {
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  V13_BLACK as V14_BLACK,
  V13_PAPER as V14_PAPER,
  V13_RED as V14_RED,
  V13_RED_BRIGHT as V14_RED_BRIGHT,
  Video13ClipCard as Video14ClipCard,
  Video13Stamp as Video14Stamp,
  useCameraShake,
};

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

const REGION_NEIGHBORS = new Set(["368", "792", "004", "586", "682", "795", "031", "051", "760", "634", "784", "414", "512"]);

const IRAN_CITY_NODES: ReadonlyArray<{
  readonly name: string;
  readonly coords: [number, number];
  readonly major?: boolean;
}> = [
  { name: "TEHRAN", coords: [51.39, 35.69], major: true },
  { name: "TABRIZ", coords: [46.29, 38.08] },
  { name: "MASHHAD", coords: [59.6, 36.29], major: true },
  { name: "ISFAHAN", coords: [51.67, 32.65], major: true },
  { name: "SHIRAZ", coords: [52.58, 29.59] },
  { name: "AHVAZ", coords: [48.68, 31.32] },
  { name: "KERMANSHAH", coords: [47.06, 34.31] },
  { name: "RASHT", coords: [49.59, 37.28] },
  { name: "KERMAN", coords: [57.08, 30.28] },
  { name: "ZAHEDAN", coords: [60.86, 29.5] },
  { name: "YAZD", coords: [54.36, 31.89] },
  { name: "BANDAR ABBAS", coords: [56.27, 27.18] },
  { name: "QOM", coords: [50.88, 34.64] },
  { name: "URMIA", coords: [45.08, 37.55] },
  { name: "SARI", coords: [53.06, 36.56] },
];

/**
 * Full-screen (2160x3840) dynamic Iran map lighting 29 of 31 province clusters & South Pars.
 */
export const FullScreenIranShutdownMap: React.FC<{
  readonly zoomMax?: number;
  readonly showSouthPars?: boolean;
}> = ({ zoomMax = 1.18, showSouthPars = false }) => {
  const frame = useCurrentFrame();
  const world = useMemo(() => getWorld(), []);

  const projection = useMemo(
    () =>
      geoMercator()
        .center([53.8, 32.2])
        .scale(3450)
        .translate([1080, 1860]),
    [],
  );
  const pathGen = useMemo(() => geoPath().projection(projection), [projection]);
  const southPars = projection([52.15, 27.45]) ?? [1020, 2180];
  const tehran = projection([51.39, 35.69]) ?? [990, 1620];

  const zoom = interpolate(frame, [0, 120], [1.0, zoomMax], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const revealCount = Math.floor(
    interpolate(frame, [6, 56], [1, IRAN_CITY_NODES.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const pulse = 1 + ((frame * 0.07) % 1.4);

  return (
    <svg
      width={2160}
      height={3840}
      viewBox="0 0 2160 3840"
      style={{
        position: "absolute",
        inset: 0,
        transform: `scale(${zoom})`,
        transformOrigin: `${tehran[0]}px ${tehran[1]}px`,
      }}
    >
      <defs>
        <radialGradient id="iranHeatAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={V13_RED_BRIGHT} stopOpacity="0.65" />
          <stop offset="100%" stopColor={V13_RED} stopOpacity="0" />
        </radialGradient>
      </defs>

      {world
        .filter((c) => REGION_NEIGHBORS.has(String(c.id)))
        .map((c, idx) => (
          <path
            key={String(c.id ?? idx)}
            d={pathGen(c) ?? ""}
            fill="rgba(18, 18, 24, 0.72)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={3}
          />
        ))}

      {world
        .filter((c) => String(c.id) === "364")
        .map((c, idx) => (
          <path
            key={`ir-${idx}`}
            d={pathGen(c) ?? ""}
            fill={V13_RED}
            fillOpacity={0.58}
            stroke="#FFFFFF"
            strokeWidth={6}
          />
        ))}

      {/* Grid shutdown nodes fanning across Iran's provinces */}
      {IRAN_CITY_NODES.slice(0, revealCount).map((node, i) => {
        const pt = projection(node.coords);
        if (!pt) return null;
        return (
          <g key={node.name}>
            <line
              x1={tehran[0]}
              y1={tehran[1]}
              x2={pt[0]}
              y2={pt[1]}
              stroke="rgba(255,255,255,0.42)"
              strokeWidth={3}
              strokeDasharray="10 10"
            />
            <circle cx={pt[0]} cy={pt[1]} r={node.major ? 44 : 26} fill="url(#iranHeatAura)" />
            <circle
              cx={pt[0]}
              cy={pt[1]}
              r={node.major ? 16 : 12}
              fill={i === 0 ? "#FFFFFF" : V13_RED_BRIGHT}
              stroke="#FFFFFF"
              strokeWidth={4}
            />
            {(node.major || i < 5) && (
              <text
                x={pt[0] + 24}
                y={pt[1] + 10}
                fill="#FFFFFF"
                fontSize={node.major ? 40 : 30}
                fontWeight={900}
                fontFamily={MONO_FONT}
                style={{ textShadow: "0 4px 14px rgba(0,0,0,0.95)" }}
              >
                {node.name}
              </text>
            )}
          </g>
        );
      })}

      {showSouthPars && (
        <g>
          <circle cx={southPars[0]} cy={southPars[1]} r={160} fill="url(#iranHeatAura)" />
          <circle
            cx={southPars[0]}
            cy={southPars[1]}
            r={38 * pulse}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={5}
            opacity={0.75}
          />
          <circle cx={southPars[0]} cy={southPars[1]} r={22} fill="#FFB800" stroke="#FFFFFF" strokeWidth={6} />
          <rect x={southPars[0] - 180} y={southPars[1] + 36} width={360} height={68} rx={12} fill="#09090D" stroke="#FFFFFF" strokeWidth={3} />
          <text x={southPars[0]} y={southPars[1] + 84} textAnchor="middle" fill="#FFFFFF" fontSize={34} fontWeight={900} fontFamily={MONO_FONT}>
            SOUTH PARS
          </text>
        </g>
      )}
    </svg>
  );
};

/**
 * Full-screen animated gas export trail map showing pipelines pumping from Iran to Turkey & Iraq.
 */
export const FullScreenIranExportTrailMap: React.FC = () => {
  const frame = useCurrentFrame();
  const world = useMemo(() => getWorld(), []);

  const projection = useMemo(
    () =>
      geoMercator()
        .center([44.0, 34.5])
        .scale(3350)
        .translate([1120, 1860]),
    [],
  );
  const pathGen = useMemo(() => geoPath().projection(projection), [projection]);

  const tabrizHub = projection([46.3, 37.9]) ?? [1180, 1620];
  const ahvazHub = projection([48.6, 31.3]) ?? [1320, 2060];
  const ankara = projection([33.2, 39.8]) ?? [440, 1520];
  const baghdad = projection([44.36, 33.31]) ?? [1080, 1920];
  const basra = projection([47.78, 30.5]) ?? [1270, 2120];

  const turkeyPath = `M ${tabrizHub[0]} ${tabrizHub[1]} Q ${(tabrizHub[0] + ankara[0]) / 2} ${tabrizHub[1] - 140} ${ankara[0]} ${ankara[1]}`;
  const baghdadPath = `M ${ahvazHub[0]} ${ahvazHub[1]} Q ${ahvazHub[0] - 120} ${ahvazHub[1] - 120} ${baghdad[0]} ${baghdad[1]}`;
  const basraPath = `M ${ahvazHub[0]} ${ahvazHub[1]} L ${basra[0]} ${basra[1]}`;

  const pTurkey = interpolate(frame, [6, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pIraq = interpolate(frame, [14, 56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const evTurkey = evolvePath(pTurkey, turkeyPath);
  const evBaghdad = evolvePath(pIraq, baghdadPath);
  const evBasra = evolvePath(pIraq, basraPath);

  return (
    <svg width={2160} height={3840} viewBox="0 0 2160 3840" style={{ position: "absolute", inset: 0 }}>
      {world.map((c, idx) => {
        const id = String(c.id ?? idx);
        const isIran = id === "364";
        const isBuyer = id === "792" || id === "368";
        return (
          <path
            key={id}
            d={pathGen(c) ?? ""}
            fill={isIran ? "#231217" : isBuyer ? "rgba(220, 20, 36, 0.34)" : "rgba(18, 18, 22, 0.72)"}
            stroke={isBuyer ? "#FFFFFF" : isIran ? V13_RED_BRIGHT : "rgba(255,255,255,0.2)"}
            strokeWidth={isBuyer || isIran ? 5 : 2}
          />
        );
      })}

      {/* Animated pipeline glow & core */}
      <path d={turkeyPath} fill="none" stroke="rgba(255, 196, 61, 0.3)" strokeWidth={24} strokeDasharray={evTurkey.strokeDasharray} strokeDashoffset={evTurkey.strokeDashoffset} />
      <path d={turkeyPath} fill="none" stroke="#FFC43D" strokeWidth={10} strokeLinecap="round" strokeDasharray={evTurkey.strokeDasharray} strokeDashoffset={evTurkey.strokeDashoffset} />

      <path d={baghdadPath} fill="none" stroke="rgba(255, 42, 60, 0.32)" strokeWidth={24} strokeDasharray={evBaghdad.strokeDasharray} strokeDashoffset={evBaghdad.strokeDashoffset} />
      <path d={baghdadPath} fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" strokeDasharray={evBaghdad.strokeDasharray} strokeDashoffset={evBaghdad.strokeDashoffset} />

      <path d={basraPath} fill="none" stroke="#FFC43D" strokeWidth={9} strokeLinecap="round" strokeDasharray={evBasra.strokeDasharray} strokeDashoffset={evBasra.strokeDashoffset} />

      {[
        { pt: ankara, label: "TURKEY", color: "#FFC43D" },
        { pt: baghdad, label: "IRAQ", color: "#FFFFFF" },
        { pt: tehranOrTabriz(tabrizHub), label: "IRAN EXPORT HUB", color: V13_RED_BRIGHT },
      ].map((m) => (
        <g key={m.label}>
          <circle cx={m.pt[0]} cy={m.pt[1]} r={24} fill={m.color} stroke="#09090D" strokeWidth={6} />
          <rect x={m.pt[0] - 180} y={m.pt[1] - 96} width={360} height={68} rx={12} fill="#09090D" stroke={m.color} strokeWidth={4} />
          <text x={m.pt[0]} y={m.pt[1] - 50} textAnchor="middle" fill="#FFFFFF" fontSize={36} fontWeight={900} fontFamily={MONO_FONT}>
            {m.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

function tehranOrTabriz(pt: [number, number]): [number, number] {
  return pt;
}

const V14_HOT_WORDS = new Set([
  "energy", "superpowers", "shut", "down", "twice", "four", "iran", "second-largest",
  "natural", "gas", "tehran", "closed", "offices,", "schools,", "factories", "fury",
  "december", "9th", "12th,", "nationwide", "shutdowns", "20", "percent.", "29",
  "iran’s", "31", "provinces,", "unheated", "dorms", "locked", "21st.", "60",
  "power", "rationing—and", "masoud", "pezeshkian", "mocked", "single", "desk",
  "lamp", "dark", "\"normalizing", "poverty.\"", "oil", "giant", "empty?", "u.s.",
  "israeli", "strikes", "damaged", "south", "pars,", "naval", "blockade", "choked",
  "exports—crashing", "rial", "3", "million", "dollar.", "state", "waste:",
  "billions", "flared", "unauthorized", "crypto-mining", "farms", "draining",
  "toxic", "fuel", "choking", "piped", "turkey", "iraq", "cash.", "cold",
  "weather", "flu.", "emptying", "campuses", "crush", "protests", "military",
  "bases", "fully", "powered.", "collapsing", "war", "sanctions—or", "decades",
  "regime", "mismanagement?",
]);

/**
 * Bare Video-40191 upper-left typography captions (`top: 520px`, `114px`),
 * inverting cleanly on both cream editorial paper and vibrant crimson scenes.
 */
export const Video14BareTopCaptions: React.FC<{
  readonly captions: readonly Caption[];
  readonly paperFrames: ReadonlyArray<readonly [number, number]>;
  readonly crimsonFrames: ReadonlyArray<readonly [number, number]>;
}> = ({ captions, paperFrames, crimsonFrames }) => {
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

  const isPaperBg = paperFrames.some(([a, b]) => frame >= a && frame < b);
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
          const isHot = V14_HOT_WORDS.has(text.toLowerCase());
          const wordFrame = Math.round((w.startMs / 1000) * 30);
          const pop = spoken ? spring({ frame: frame - wordFrame, fps, config: SPRING_BOUNCY }) : 0;
          const boxBg = spoken && isHot ? (isCrimsonBg ? "#09090D" : V13_RED) : "transparent";

          const plainColor = isPaperBg
            ? spoken
              ? "#09090D"
              : "rgba(9,9,13,0.34)"
            : spoken
              ? "#FFFFFF"
              : "rgba(255,255,255,0.46)";
          const color = boxBg !== "transparent" ? "#FFFFFF" : plainColor;

          return (
            <span
              key={`${w.startMs}-${idx}`}
              style={{
                display: "inline-block",
                padding: boxBg !== "transparent" ? "4px 20px 8px" : "4px 4px",
                background: boxBg,
                borderRadius: boxBg !== "transparent" ? 8 : 0,
                color,
                transform: spoken ? `scale(${interpolate(pop, [0, 0.45, 1], [1.0, 1.06, 1.0])})` : "scale(1)",
                textShadow:
                  boxBg !== "transparent" || isPaperBg
                    ? "none"
                    : "0 8px 24px rgba(0,0,0,0.95), 0 2px 10px rgba(0,0,0,0.9)",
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
