import React, { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import countries50m from "world-atlas/countries-50m.json";
import { evolvePath, getLength, getPointAtLength, getTangentAtLength } from "@remotion/paths";
import type { Caption } from "@remotion/captions";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  V13_BLACK,
  V13_PAPER,
  V13_RED,
  V13_RED_BRIGHT,
} from "../video13/Video13Visuals";
import { useCameraShake } from "../video9/Video9Visuals";

export {
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  V13_BLACK as V16_BLACK,
  V13_PAPER as V16_PAPER,
  V13_RED as V16_RED,
  V13_RED_BRIGHT as V16_RED_BRIGHT,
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

/**
 * Clean architectural studio grid backdrop for Solid Black / Cream-White / Crimson-Red scenes.
 */
export const StudioGridBackdrop: React.FC<{
  readonly variant: "black" | "paper" | "crimson";
}> = ({ variant }) => {
  const bg = variant === "paper" ? V13_PAPER : variant === "crimson" ? V13_RED : "#09090D";
  const line =
    variant === "paper"
      ? "rgba(10,10,14,0.07)"
      : variant === "crimson"
        ? "rgba(9,9,13,0.09)"
        : "rgba(255,255,255,0.055)";
  const glow =
    variant === "black"
      ? "radial-gradient(ellipse 80% 55% at 50% 48%, rgba(220,20,36,0.22) 0%, transparent 72%)"
      : variant === "crimson"
        ? "radial-gradient(ellipse 75% 50% at 50% 50%, rgba(255,255,255,0.08) 0%, transparent 70%)"
        : "radial-gradient(ellipse 75% 50% at 50% 48%, rgba(220,20,36,0.05) 0%, transparent 70%)";

  return (
    <div style={{ position: "absolute", inset: 0, background: bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${line} 2px, transparent 2px), linear-gradient(90deg, ${line} 2px, transparent 2px)`,
          backgroundSize: "90px 90px",
        }}
      />
      <div style={{ position: "absolute", inset: 0, background: glow }} />
    </div>
  );
};

/**
 * Tiny unobtrusive disclosure badge placed inside framed AI media or at the subtle bottom-right edge of full-bleed AI clips.
 */
export const AiMediaBadge: React.FC<{ readonly inline?: boolean }> = ({ inline = false }) => (
  <div
    style={
      inline
        ? {
            position: "absolute",
            right: 20,
            bottom: 16,
            padding: "4px 12px",
            borderRadius: 6,
            background: "rgba(9, 9, 13, 0.78)",
            fontFamily: MONO_FONT,
            fontSize: 20,
            fontWeight: 700,
            color: "rgba(255,255,255,0.72)",
            letterSpacing: 1,
            pointerEvents: "none",
          }
        : {
            position: "absolute",
            right: 90,
            bottom: 805,
            zIndex: 55,
            padding: "5px 14px",
            borderRadius: 6,
            background: "rgba(9, 9, 13, 0.74)",
            fontFamily: MONO_FONT,
            fontSize: 22,
            fontWeight: 700,
            color: "rgba(255,255,255,0.68)",
            letterSpacing: 1,
            pointerEvents: "none",
          }
    }
  >
    AI-Generated Media
  </div>
);

/**
 * Center-zone media eyebrow header (`• LOCATION  |  TYPE`) matching reference editorial cards.
 */
export const CenterMediaHeader: React.FC<{
  readonly leftLabel: string;
  readonly tagLabel: string;
  readonly darkText?: boolean;
  readonly tagBg?: string;
}> = ({ leftLabel, tagLabel, darkText = false, tagBg = V13_RED }) => (
  <div
    style={{
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 18,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <span
        style={{
          width: 18,
          height: 18,
          borderRadius: 99,
          background: darkText ? V13_RED : "#FF3B30",
          display: "inline-block",
        }}
      />
      <span
        style={{
          fontFamily: MONO_FONT,
          fontSize: 38,
          fontWeight: 900,
          color: darkText ? "#1A1A22" : "rgba(255,255,255,0.88)",
          letterSpacing: 2.5,
        }}
      >
        {leftLabel}
      </span>
    </div>
    <span
      style={{
        padding: "8px 22px",
        borderRadius: 10,
        background: tagBg,
        fontFamily: MONO_FONT,
        fontSize: 32,
        fontWeight: 900,
        color: "#FFFFFF",
        letterSpacing: 2,
      }}
    >
      {tagLabel}
    </span>
  </div>
);

/**
 * Helper computing SVG chevron arrowhead position & rotation directly from `@remotion/paths`.
 */
function useArrowTip(d: string, progress: number) {
  return useMemo(() => {
    const totalLen = Math.max(1, getLength(d));
    const curLen = Math.min(totalLen - 0.1, Math.max(0.1, totalLen * progress));
    const pt = getPointAtLength(d, curLen);
    const tan = getTangentAtLength(d, curLen);
    if (!pt || !tan) {
      return { x: 0, y: 0, angle: 0 };
    }
    const angle = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
    return { x: pt.x, y: pt.y, angle };
  }, [d, progress]);
}

/**
 * Flagship 100% UNOBSTRUCTED Full-Screen 3D Esri Satellite Map of the Strait of Hormuz.
 * ZERO overlay boxes/cards/videos — pure map behind top captions with 3D perspective camera flyover,
 * hatched crimson Iran vs slate Oman/UAE, glowing border sweeps, and REAL triangular arrowheads riding the curve!
 */
export const PureHormuz3DSatelliteMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const world = useMemo(() => getWorld(), []);

  const projection = useMemo(
    () =>
      geoMercator()
        .center([56.25, 26.55])
        .scale(15645.567526)
        .translate([1080, 1920]),
    [],
  );
  const pathGen = useMemo(() => geoPath().projection(projection), [projection]);

  const iranLabel = projection([56.05, 27.68]) ?? [1020, 1500];
  const omanLabel = projection([56.75, 24.95]) ?? [1220, 2420];
  const uaeLabel = projection([54.85, 25.18]) ?? [680, 2340];
  const straitLabel = projection([57.45, 26.02]) ?? [1460, 2060];

  const zoom = interpolate(frame, [0, 90], [1.04, 1.38], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tiltX = interpolate(frame, [0, 90], [20, 8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const popIran = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_SNAPPY });

  const laneStart = projection([53.8, 25.75]) ?? [420, 2140];
  const laneMid = projection([56.45, 26.38]) ?? [1120, 1960];
  const laneEnd = projection([58.15, 25.1]) ?? [1620, 2320];
  const shippingPath = `M ${laneStart[0].toFixed(1)} ${laneStart[1].toFixed(1)} Q ${laneMid[0].toFixed(1)} ${(laneMid[1] - 120).toFixed(1)} ${laneEnd[0].toFixed(1)} ${laneEnd[1].toFixed(1)}`;

  const threatStart = projection([55.9, 27.1]) ?? [980, 1740];
  const threatEnd = projection([56.5, 26.5]) ?? [1150, 1920];
  const threatPath = `M ${threatStart[0].toFixed(1)} ${threatStart[1].toFixed(1)} Q ${(threatStart[0] + 90).toFixed(1)} ${(threatStart[1] + 90).toFixed(1)} ${threatEnd[0].toFixed(1)} ${threatEnd[1].toFixed(1)}`;

  const pLane = interpolate(frame, [4, 58], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pThreat = interpolate(frame, [14, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const evLane = evolvePath(pLane, shippingPath);
  const evThreat = evolvePath(pThreat, threatPath);
  const laneTip = useArrowTip(shippingPath, pLane);
  const threatTip = useArrowTip(threatPath, pThreat);

  return (
    <div style={{ position: "absolute", inset: 0, background: "#061019", overflow: "hidden", perspective: 2400 }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: `rotateX(${tiltX}deg) scale(${zoom})`,
          transformOrigin: "1080px 1920px",
        }}
      >
        <Img
          src={staticFile("images/video16/maps/sat_hormuz.jpg")}
          style={{ width: 2160, height: 3840, objectFit: "cover", filter: "contrast(1.14) saturate(1.12) brightness(0.92)" }}
        />

        <svg width={2160} height={3840} viewBox="0 0 2160 3840" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <pattern id="iranHatch16" width="24" height="24" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="24" stroke="rgba(255,255,255,0.22)" strokeWidth="7" />
            </pattern>
            <filter id="neonGlow16" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="10" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {world
            .filter((c) => String(c.id) === "512" || String(c.id) === "784")
            .map((c, idx) => (
              <path
                key={String(c.id ?? idx)}
                d={pathGen(c) ?? ""}
                fill="rgba(14, 165, 233, 0.24)"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth={5}
              />
            ))}

          {world
            .filter((c) => String(c.id) === "364")
            .map((c, idx) => (
              <g key={`ir-${idx}`} opacity={popIran}>
                <path d={pathGen(c) ?? ""} fill="rgba(220, 20, 36, 0.56)" stroke="#FFFFFF" strokeWidth={8} />
                <path d={pathGen(c) ?? ""} fill="url(#iranHatch16)" />
              </g>
            ))}

          <path
            d={shippingPath}
            fill="none"
            stroke="#22D3EE"
            strokeWidth={18}
            strokeLinecap="round"
            filter="url(#neonGlow16)"
            strokeDasharray={evLane.strokeDasharray}
            strokeDashoffset={evLane.strokeDashoffset}
          />
          {pLane > 0.05 && (
            <g transform={`translate(${laneTip.x}, ${laneTip.y}) rotate(${laneTip.angle})`}>
              <polygon points="58,0 -34,-34 -14,0 -34,34" fill="#FFFFFF" stroke="#0891B2" strokeWidth={6} filter="url(#neonGlow16)" />
            </g>
          )}

          <path
            d={threatPath}
            fill="none"
            stroke="#FF2A3C"
            strokeWidth={16}
            strokeLinecap="round"
            filter="url(#neonGlow16)"
            strokeDasharray={evThreat.strokeDasharray}
            strokeDashoffset={evThreat.strokeDashoffset}
          />
          {pThreat > 0.08 && (
            <g transform={`translate(${threatTip.x}, ${threatTip.y}) rotate(${threatTip.angle})`}>
              <polygon points="52,0 -30,-30 -12,0 -30,30" fill="#FFC43D" stroke="#09090D" strokeWidth={6} filter="url(#neonGlow16)" />
            </g>
          )}

          <text x={iranLabel[0]} y={iranLabel[1]} textAnchor="middle" fill="#FFFFFF" fontSize={106} fontWeight={900} fontFamily={JAKARTA_FONT} stroke="#09090D" strokeWidth={12} paintOrder="stroke">
            IRAN
          </text>
          <text x={omanLabel[0]} y={omanLabel[1]} textAnchor="middle" fill="#FFFFFF" fontSize={80} fontWeight={900} fontFamily={JAKARTA_FONT} stroke="#09090D" strokeWidth={10} paintOrder="stroke">
            OMAN
          </text>
          <text x={uaeLabel[0]} y={uaeLabel[1]} textAnchor="middle" fill="#FFFFFF" fontSize={78} fontWeight={900} fontFamily={JAKARTA_FONT} stroke="#09090D" strokeWidth={10} paintOrder="stroke">
            U.A.E.
          </text>
          <text x={straitLabel[0]} y={straitLabel[1]} textAnchor="middle" fill="#FFC43D" fontSize={54} fontWeight={900} fontFamily={MONO_FONT} stroke="#09090D" strokeWidth={11} paintOrder="stroke">
            <tspan x={straitLabel[0]} dy="0">STRAIT OF</tspan>
            <tspan x={straitLabel[0]} dy="60">HORMUZ</tspan>
          </text>
        </svg>
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(6,16,25,0.78) 0%, rgba(6,16,25,0.0) 24%, rgba(6,16,25,0.0) 78%, rgba(6,16,25,0.72) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * Balanced ~1:1 SQUARE Center-Zone Editorial Newspaper Clipping with thumbnail photo strip
 * and TRUE full-line-height yellow highlighter brush sweep.
 */
export const SquareNewsClipping16: React.FC<{
  readonly outlet: string;
  readonly dateLabel: string;
  readonly imageSrc: string;
  readonly isAiImage?: boolean;
  readonly imagePosition?: string;
  readonly headlinePrefix: string;
  readonly highlightedPhrase: string;
  readonly headlineSuffix?: string;
  readonly bodyText: string;
  readonly delay?: number;
}> = ({
  outlet,
  dateLabel,
  imageSrc,
  isAiImage = false,
  imagePosition = "50% 40%",
  headlinePrefix,
  highlightedPhrase,
  headlineSuffix = "",
  bodyText,
  delay = 4,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: Math.max(0, frame - delay), fps, config: SPRING_SNAPPY });
  const markerSweep = interpolate(frame, [delay + 6, delay + 32], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 1740,
        minHeight: 1620,
        borderRadius: 40,
        background: "#F6F2E8",
        border: "10px solid #09090D",
        padding: "56px 56px",
        boxShadow: "0 38px 96px rgba(0,0,0,0.68)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 36,
        transform: `scale(${interpolate(enter, [0, 1], [0.94, 1])}) translateY(${interpolate(enter, [0, 1], [32, 0])}px)`,
        opacity: enter,
      }}
    >
      {/* Masthead */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "6px solid #09090D",
          paddingBottom: 24,
        }}
      >
        <span style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: V13_RED, letterSpacing: 2 }}>
          {outlet}
        </span>
        <span style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#2D2D35" }}>
          {dateLabel}
        </span>
      </div>

      {/* Headline with TRUE yellow marker sweep */}
      <div style={{ fontFamily: JAKARTA_FONT, fontSize: 90, fontWeight: 900, color: "#09090D", lineHeight: 1.12 }}>
        {headlinePrefix}{" "}
        <span
          style={{
            display: "inline",
            padding: "4px 14px",
            borderRadius: 8,
            backgroundImage: `linear-gradient(90deg, rgba(255, 212, 38, 0.92) ${markerSweep}%, transparent ${markerSweep}%)`,
            boxDecorationBreak: "clone",
            WebkitBoxDecorationBreak: "clone",
          }}
        >
          {highlightedPhrase}
        </span>
        {headlineSuffix ? ` ${headlineSuffix}` : ""}
      </div>

      {/* Editorial Photo Evidence */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 560,
          borderRadius: 24,
          overflow: "hidden",
          border: "6px solid #09090D",
        }}
      >
        <Img
          src={staticFile(imageSrc)}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: imagePosition }}
        />
        {isAiImage && <AiMediaBadge inline />}
      </div>

      {/* Body text */}
      <div
        style={{
          fontFamily: JAKARTA_FONT,
          fontSize: 48,
          fontWeight: 700,
          color: "#22222A",
          lineHeight: 1.32,
          borderTop: "4px solid rgba(9,9,13,0.18)",
          paddingTop: 26,
        }}
      >
        {bodyText}
      </div>
    </div>
  );
};

const V16_HOT_WORDS = new Set([
  "iran", "ten", "oil", "tankers", "hit", "sea", "mines", "48", "hours", "u.s.",
  "lie.", "december", "13", "14,", "five", "sunday,", "monday", "aircraft",
  "escorts.", "washington", "false.", "mocked", "pentagon", "\"no", "vessels",
  "struck", "mines.", "vessels.\"", "hard", "data", "march", "2026,", "219",
  "security", "incidents", "four", "confirmed", "zero", "verified.", "lying?",
  "fine", "print.", "central", "command", "denies", "internationally",
  "recognized", "lanes.", "radars", "forbidden", "waters.", "refuses", "name",
  "ship", "crew.", "hide.", "phantom", "panic", "panics", "spike", "insurance",
  "two-year", "ban", "israel-linked", "london", "chokepoint", "25", "30",
  "fertilizers.", "hides", "blasts.", "bluffing?",
]);

/**
 * Bare Video-40191 / @makingyoulearn upper-left typography captions (`top: 520px`, `114px`).
 */
export const Video16BareTopCaptions: React.FC<{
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
      if (buf.length >= 4 || t.endsWith(".") || t.endsWith("?") || t.endsWith(",") || t.endsWith("-")) {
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
          const isHot = V16_HOT_WORDS.has(text.toLowerCase());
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
