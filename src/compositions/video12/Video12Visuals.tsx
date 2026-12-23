import React, { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import countries50m from "world-atlas/countries-50m.json";
import states10m from "us-atlas/states-10m.json";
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

export { V9_BLACK as V12_BLACK, V9_PAPER as V12_PAPER, V9_RED as V12_RED, V9_RED_BRIGHT as V12_RED_BRIGHT };

type GeoFeature = GeoPermissibleObjects & {
  id?: string;
  properties?: { name?: string };
};

let cachedStates: GeoFeature[] | null = null;
function getUsStates(): GeoFeature[] {
  if (cachedStates) return cachedStates;
  const topo = states10m as unknown as Parameters<typeof feature>[0] & {
    objects: { states: Parameters<typeof feature>[1] };
  };
  cachedStates = (feature(topo, topo.objects.states) as unknown as { features: GeoFeature[] }).features;
  return cachedStates;
}

let cachedWorld: GeoFeature[] | null = null;
export function getWorldFeatures(): GeoFeature[] {
  if (cachedWorld) return cachedWorld;
  const topo = countries50m as unknown as Parameters<typeof feature>[0] & {
    objects: { countries: Parameters<typeof feature>[1] };
  };
  cachedWorld = (feature(topo, topo.objects.countries) as unknown as { features: GeoFeature[] }).features;
  return cachedWorld;
}

/**
 * Full-bleed atmospheric 2160x3840 documentary photo/AI background with continuous smooth zoom
 * and crisp directional shading keeping top caption zone clear.
 */
export const DynamicBackdropStage: React.FC<{
  readonly src: string;
  readonly opacity?: number;
  readonly startScale?: number;
  readonly endScale?: number;
  readonly panX?: number;
  readonly redWash?: number;
}> = ({
  src,
  opacity = 0.5,
  startScale = 1.03,
  endScale = 1.12,
  panX = -22,
  redWash = 0.24,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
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
          inset: -60,
          width: "calc(100% + 120px)",
          height: "calc(100% + 120px)",
          objectFit: "cover",
          opacity,
          transform: `translate3d(${tx}px, 0, 0) scale(${scale})`,
          filter: "contrast(1.14) saturate(0.92)",
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 52%, rgba(220,20,36,${redWash}) 0%, rgba(7,7,9,0.58) 65%, rgba(7,7,9,0.92) 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.22) 24%, rgba(7,7,9,0.12) 74%, rgba(7,7,9,0.86) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Full-screen (2160x3840) dynamic zooming Northeast US & New York Wall Street vector map
 * inspired directly by Video-40191's opening map + Jerusalem pin style.
 */
export const FullScreenWallStMap: React.FC = () => {
  const frame = useCurrentFrame();
  const states = useMemo(() => getUsStates(), []);

  // Continuous dynamic camera zoom into New York City Wall Street [-74.01, 40.706]
  const zoomFactor = interpolate(frame, [0, 140], [1.0, 1.38], {
    extrapolateRight: "clamp",
  });

  const projection = useMemo(
    () =>
      geoMercator()
        .center([-75.6, 40.3])
        .scale(6800)
        .translate([1080, 1880]),
    [],
  );
  const pathGen = useMemo(() => geoPath().projection(projection), [projection]);
  const nyc = projection([-74.006, 40.7128]) ?? [1180, 1820];
  const dc = projection([-77.0369, 38.9072]) ?? [920, 2060];
  const boston = projection([-71.0589, 42.3601]) ?? [1480, 1580];

  const pulse = 1 + ((frame * 0.055) % 1.6);
  const pulseAlpha = Math.max(0, 1 - ((frame * 0.055) % 1.6) / 1.6);

  return (
    <svg
      width={2160}
      height={3840}
      viewBox="0 0 2160 3840"
      style={{
        position: "absolute",
        inset: 0,
        transform: `scale(${zoomFactor})`,
        transformOrigin: `${nyc[0]}px ${nyc[1]}px`,
      }}
    >
      <defs>
        <radialGradient id="wallStBeacon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={V9_RED_BRIGHT} stopOpacity="0.65" />
          <stop offset="100%" stopColor={V9_RED} stopOpacity="0" />
        </radialGradient>
      </defs>

      {states.map((st, idx) => {
        const isNY = String(st.id) === "36";
        const isTriState = String(st.id) === "34" || String(st.id) === "09" || String(st.id) === "42";
        return (
          <path
            key={String(st.id ?? idx)}
            d={pathGen(st) ?? ""}
            fill={
              isNY
                ? V9_RED
                : isTriState
                  ? "rgba(220, 20, 36, 0.28)"
                  : "rgba(18, 18, 24, 0.62)"
            }
            fillOpacity={isNY ? 0.68 : 0.72}
            stroke={isNY ? "#FFFFFF" : "rgba(255,255,255,0.22)"}
            strokeWidth={isNY ? 6 : 2.5}
          />
        );
      })}

      {/* Animated shockwave vectors to DC (Fed) & Boston */}
      <line
        x1={nyc[0]}
        y1={nyc[1]}
        x2={dc[0]}
        y2={dc[1]}
        stroke={V9_RED_BRIGHT}
        strokeWidth={6}
        strokeDasharray="18 14"
        strokeDashoffset={-frame * 4}
      />
      <line
        x1={nyc[0]}
        y1={nyc[1]}
        x2={boston[0]}
        y2={boston[1]}
        stroke="rgba(255,255,255,0.55)"
        strokeWidth={4}
        strokeDasharray="14 12"
        strokeDashoffset={-frame * 3}
      />

      {/* Glowing NYC epicenter */}
      <circle cx={nyc[0]} cy={nyc[1]} r={260} fill="url(#wallStBeacon)" />
      <circle
        cx={nyc[0]}
        cy={nyc[1]}
        r={58 * pulse}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={5}
        opacity={pulseAlpha * 0.9}
      />
      <circle
        cx={nyc[0]}
        cy={nyc[1]}
        r={24}
        fill="#FFFFFF"
        stroke={V9_RED}
        strokeWidth={8}
      />

      {/* Large crisp WALL STREET tag right beside beacon */}
      <g transform={`translate(${nyc[0] + 42}, ${nyc[1] - 44})`}>
        <rect
          x={0}
          y={0}
          width={390}
          height={78}
          rx={14}
          fill="#09090D"
          stroke="#FFFFFF"
          strokeWidth={4}
        />
        <text
          x={195}
          y={53}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={40}
          fontWeight={900}
          fontFamily={MONO_FONT}
          letterSpacing={2.5}
        >
          WALL STREET
        </text>
      </g>
    </svg>
  );
};

/**
 * Large clean square/tall framed video feed card inspired by Video-40191
 * with minimal sharp corner badge and big nameplate below.
 */
export const FramedClipCard: React.FC<{
  readonly src: string;
  readonly tag: string;
  readonly caption?: string;
  readonly width?: number;
  readonly height?: number;
  readonly startFrom?: number;
  readonly borderRadius?: number;
}> = ({
  src,
  tag,
  caption,
  width = 1800,
  height = 1040,
  startFrom = 0,
  borderRadius = 26,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRING_SNAPPY });
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.25);

  return (
    <div
      style={{
        width,
        transform: `scale(${interpolate(enter, [0, 1], [0.93, 1])}) translateY(${interpolate(enter, [0, 1], [28, 0])}px)`,
        opacity: enter,
        borderRadius,
        overflow: "hidden",
        border: "4px solid rgba(255,255,255,0.88)",
        background: "#09090D",
        boxShadow: "0 36px 95px rgba(0,0,0,0.88), 0 0 65px rgba(220,20,36,0.32)",
        position: "relative",
      }}
    >
      <div style={{ width, height, position: "relative", overflow: "hidden" }}>
        <Loop durationInFrames={150}>
          <OffthreadVideo
            src={staticFile(src)}
            startFrom={startFrom}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 18%",
              filter: "contrast(1.1) saturate(0.9)",
            }}
          />
        </Loop>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 68%, rgba(7,7,9,0.84) 100%)",
          }}
        />

        {/* Crisp minimal top-left floating pill tag */}
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 26,
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "10px 24px",
            background: "rgba(9, 9, 13, 0.88)",
            border: `3px solid ${V9_RED}`,
            borderRadius: 12,
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: V9_RED_BRIGHT,
              opacity: pulse,
            }}
          />
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 38,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: 2,
            }}
          >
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
              textShadow: "0 6px 22px rgba(0,0,0,0.92)",
            }}
          >
            {caption}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Live-animated 14-candle Market Crash Waterfall Chart inside a generous tall frame.
 */
export const AnimatedCandlestickCrash: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly headline: string;
  readonly subtext: string;
}> = ({ width = 1800, height = 740, headline, subtext }) => {
  const frame = useCurrentFrame();
  const candles = useMemo(
    () => [
      { o: 0.18, c: 0.14, h: 0.10, l: 0.24, up: true },
      { o: 0.14, c: 0.22, h: 0.12, l: 0.28, up: false },
      { o: 0.22, c: 0.19, h: 0.16, l: 0.26, up: true },
      { o: 0.19, c: 0.34, h: 0.18, l: 0.40, up: false },
      { o: 0.34, c: 0.46, h: 0.30, l: 0.52, up: false },
      { o: 0.46, c: 0.42, h: 0.38, l: 0.50, up: true },
      { o: 0.42, c: 0.58, h: 0.40, l: 0.64, up: false },
      { o: 0.58, c: 0.72, h: 0.55, l: 0.77, up: false },
      { o: 0.72, c: 0.68, h: 0.64, l: 0.76, up: true },
      { o: 0.68, c: 0.86, h: 0.65, l: 0.92, up: false },
      { o: 0.86, c: 0.94, h: 0.82, l: 0.98, up: false },
    ],
    [],
  );

  const revealed = interpolate(frame, [0, 58], [2, candles.length], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width,
        height,
        padding: "38px 46px",
        background: "rgba(9, 9, 13, 0.92)",
        border: `4px solid ${V9_RED}`,
        borderRadius: 30,
        boxShadow: "0 36px 95px rgba(0,0,0,0.88)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div
            style={{
              fontFamily: MONO_FONT,
              fontSize: 38,
              fontWeight: 900,
              color: "#FECDD3",
              letterSpacing: 2.5,
            }}
          >
            {subtext}
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: JAKARTA_FONT,
              fontSize: 108,
              fontWeight: 900,
              lineHeight: 0.94,
              color: "#FFFFFF",
            }}
          >
            {headline}
          </div>
        </div>
        <div
          style={{
            padding: "14px 32px",
            background: V9_RED,
            borderRadius: 14,
            fontFamily: MONO_FONT,
            fontSize: 44,
            fontWeight: 900,
            color: "#FFFFFF",
          }}
        >
          SELL-OFF
        </div>
      </div>

      <svg width={width - 96} height={height - 230} viewBox={`0 0 ${width - 96} 440`}>
        {/* Horizontal dashed reference lines */}
        {[90, 210, 330].map((y) => (
          <line
            key={y}
            x1={0}
            y1={y}
            x2={width - 96}
            y2={y}
            stroke="rgba(255,255,255,0.12)"
            strokeDasharray="10 10"
            strokeWidth={2}
          />
        ))}
        {candles.map((cd, i) => {
          const prog = Math.max(0, Math.min(1, revealed - i));
          if (prog <= 0) return null;
          const slotW = (width - 140) / candles.length;
          const cx = 48 + i * slotW + slotW * 0.45;
          const topY = Math.min(cd.o, cd.c) * 390 + 20;
          const botY = Math.max(cd.o, cd.c) * 390 + 20;
          const wickTop = cd.h * 390 + 20;
          const wickBot = cd.l * 390 + 20;
          const h = Math.max(16, (botY - topY) * prog);
          const color = cd.up ? "#22C55E" : V9_RED_BRIGHT;
          return (
            <g key={i} opacity={prog}>
              <line x1={cx} y1={wickTop} x2={cx} y2={wickBot} stroke={color} strokeWidth={6} />
              <rect
                x={cx - 32}
                y={topY}
                width={64}
                height={h}
                rx={8}
                fill={color}
                stroke="#FFFFFF"
                strokeOpacity={cd.up ? 0.3 : 0.65}
                strokeWidth={2.5}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Animated stamp banner with spring-overshoot physics.
 */
export const Video12Stamp: React.FC<{
  readonly text: string;
  readonly delay?: number;
  readonly tiltDeg?: number;
  readonly fontSize?: number;
  readonly bg?: string;
  readonly borderColor?: string;
}> = ({
  text,
  delay = 0,
  tiltDeg = -5,
  fontSize = 86,
  bg = V9_RED,
  borderColor = "#FFFFFF",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < delay) return null;
  const slam = spring({ frame: frame - delay, fps, config: SPRING_BOUNCY });
  return (
    <div
      style={{
        display: "inline-block",
        padding: `${Math.round(fontSize * 0.2)}px ${Math.round(fontSize * 0.52)}px`,
        background: bg,
        border: `6px solid ${borderColor}`,
        borderRadius: 16,
        fontFamily: JAKARTA_FONT,
        fontSize,
        fontWeight: 900,
        letterSpacing: 3,
        color: "#FFFFFF",
        whiteSpace: "nowrap",
        boxShadow: "0 26px 75px rgba(0,0,0,0.88)",
        opacity: Math.min(1, slam * 2.2),
        transform: `rotate(${tiltDeg}deg) scale(${interpolate(slam, [0, 1], [1.45, 1])})`,
      }}
    >
      {text}
    </div>
  );
};

// Trigger power words highlighted strictly in inline crimson/black pill blocks
const V12_HOT_WORDS = new Set([
  "4:00", "pm", "new", "york", "closing", "bell", "december", "10th,", "wall",
  "street", "worst", "crash", "dow", "jones", "1,587", "points,", "s&p", "500",
  "nasdaq", "3", "percent—dragging", "red.", "double", "shock.", "hot", "inflation",
  "fed", "rate", "hike,", "nscale", "paused", "anthropic", "data-center", "funding—proving",
  "debt", "choking", "ai", "boom.", "cloud", "10", "percent,", "intel,", "amd,",
  "nvidia", "tumbled", "delayed", "lawsuits", "regulatory", "risks.", "cracking",
  "october", "6th.", "november", "5th,", "1,833", "violent", "gap-ups", "gap-downs",
  "9:30", "am", "institutions", "unload", "retail", "dip-buyers.", "35", "47",
  "percent—erasing", "2.7", "trillion", "dollars—and", "60", "percent.", "40",
  "dot-com", "2000,", "15", "years", "recover.", "shockwave", "global", "index",
  "retirement", "everywhere.", "trapped", "fake", "exit.", "protecting", "cash",
  "betting", "ai?",
]);

/**
 * Exact Video-40191 Signature Upper-Left Bare Typography Captions (`top: 520px`):
 * - NO outer container box or heavy frame around captions.
 * - Pure bold white text directly over atmospheric visual sky with crisp drop shadows.
 * - Active power words highlight inside tight crisp crimson (`#DC1424`) or obsidian (`#09090D`) inline pills.
 */
export const Video12BareTopCaptions: React.FC<{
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
    <div
      style={{
        position: "absolute",
        left: 140,
        right: 160,
        top: 520,
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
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
          const isHot = V12_HOT_WORDS.has(text.toLowerCase());
          const wordFrame = Math.round((w.startMs / 1000) * 30);
          const pop = spoken
            ? spring({ frame: frame - wordFrame, fps, config: SPRING_BOUNCY })
            : 0;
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
                transform: spoken
                  ? `scale(${interpolate(pop, [0, 0.45, 1], [1.0, 1.06, 1.0])})`
                  : "scale(1)",
                textShadow:
                  boxBg !== "transparent"
                    ? "none"
                    : "0 8px 26px rgba(0,0,0,0.95), 0 2px 10px rgba(0,0,0,0.9)",
                boxShadow: boxBg !== "transparent" ? "0 12px 32px rgba(0,0,0,0.55)" : "none",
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
