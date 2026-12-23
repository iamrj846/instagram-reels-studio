import React, { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import countries50m from "world-atlas/countries-50m.json";
import { evolvePath } from "@remotion/paths";
import type { Caption } from "@remotion/captions";
import {
  Img,
  OffthreadVideo,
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
  Video13Stamp,
} from "../video13/Video13Visuals";
import { useCameraShake } from "../video9/Video9Visuals";

export {
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  V13_BLACK as V15_BLACK,
  V13_PAPER as V15_PAPER,
  V13_RED as V15_RED,
  V13_RED_BRIGHT as V15_RED_BRIGHT,
  Video13Stamp as Video15Stamp,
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
 * Subtle tiny bottom disclosure tag for AI/artifact media (`AI-Generated Media`).
 */
export const AiMediaBadge: React.FC<{
  readonly inline?: boolean;
}> = ({ inline = false }) => (
  <div
    style={
      inline
        ? {
            position: "absolute",
            right: 22,
            bottom: 14,
            padding: "4px 12px",
            borderRadius: 6,
            background: "rgba(9, 9, 13, 0.72)",
            fontFamily: MONO_FONT,
            fontSize: 20,
            fontWeight: 700,
            color: "rgba(255,255,255,0.62)",
            letterSpacing: 1,
            pointerEvents: "none",
          }
        : {
            position: "absolute",
            right: 90,
            bottom: 810,
            zIndex: 55,
            padding: "5px 14px",
            borderRadius: 6,
            background: "rgba(9, 9, 13, 0.72)",
            fontFamily: MONO_FONT,
            fontSize: 22,
            fontWeight: 700,
            color: "rgba(255,255,255,0.58)",
            letterSpacing: 1,
            pointerEvents: "none",
          }
    }
  >
    AI-Generated Media
  </div>
);

/**
 * Non-looping clean Documentary Video Card (`<OffthreadVideo>` plays once straight without looping).
 */
export const Video15ClipCard: React.FC<{
  readonly src: string;
  readonly tag: string;
  readonly caption?: string;
  readonly width?: number;
  readonly height?: number;
  readonly startFrom?: number;
  readonly playbackRate?: number;
  readonly aiBadge?: boolean;
}> = ({
  src,
  tag,
  caption,
  width = 1880,
  height = 1040,
  startFrom = 0,
  playbackRate = 1,
  aiBadge = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRING_SNAPPY });

  return (
    <div
      style={{
        width,
        transform: `scale(${interpolate(enter, [0, 1], [0.95, 1])})`,
        opacity: enter,
        borderRadius: 32,
        overflow: "hidden",
        border: "5px solid rgba(255,255,255,0.92)",
        background: "#09090D",
        boxShadow: "0 28px 70px rgba(0,0,0,0.85)",
        position: "relative",
      }}
    >
      <div style={{ width, height, position: "relative", overflow: "hidden" }}>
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
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 68%, rgba(7,7,9,0.88) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 26,
            padding: "10px 26px",
            background: V13_RED,
            border: "3px solid #FFFFFF",
            borderRadius: 12,
          }}
        >
          <span style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FFFFFF", letterSpacing: 2 }}>
            {tag}
          </span>
        </div>
        {caption && (
          <div
            style={{
              position: "absolute",
              left: 36,
              right: 260,
              bottom: 28,
              fontFamily: JAKARTA_FONT,
              fontSize: 58,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.05,
            }}
          >
            {caption}
          </div>
        )}
        {aiBadge && <AiMediaBadge inline />}
      </div>
    </div>
  );
};

/**
 * Full-Screen Reference-Grade Satellite Topographic Map (`Archive.zip` / `mapmangeo` style)
 * aligned pixel-for-pixel to Esri World Imagery (`sat_durand.jpg`, scale = 3911.391881, [68.0, 31.8]).
 */
export const FullScreenDurandConflictMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const world = useMemo(() => getWorld(), []);

  const projection = useMemo(
    () =>
      geoMercator()
        .center([68.0, 31.8])
        .scale(3911.39188142642)
        .translate([1080, 1920]),
    [],
  );
  const pathGen = useMemo(() => geoPath().projection(projection), [projection]);

  const kabul = projection([69.17, 34.53]) ?? [1160, 1690];
  const islamabad = projection([73.05, 33.68]) ?? [1420, 1760];
  const nimroz = projection([62.0, 31.0]) ?? [660, 1980];
  const nushki = projection([66.02, 29.55]) ?? [940, 2100];

  const popAfg = spring({ frame: Math.max(0, frame - 4), fps, config: SPRING_SNAPPY });
  const popPak = spring({ frame: Math.max(0, frame - 14), fps, config: SPRING_SNAPPY });
  const arcProg = interpolate(frame, [16, 78], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Focus camera gently diving into the Afghanistan-Pakistan frontier over real satellite mountains
  const zoom = interpolate(frame, [0, 119], [1.02, 1.36], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const jetPath = `M ${islamabad[0]} ${islamabad[1]} Q ${(islamabad[0] + nimroz[0]) / 2} ${nimroz[1] - 260} ${nimroz[0]} ${nimroz[1]}`;
  const dronePath = `M ${nimroz[0]} ${nimroz[1]} Q ${(nimroz[0] + nushki[0]) / 2} ${nushki[1] + 200} ${nushki[0]} ${nushki[1]}`;
  const evJet = evolvePath(arcProg, jetPath);
  const evDrone = evolvePath(arcProg, dronePath);

  const afgCenter = projection([66.0, 33.6]) ?? [940, 1780];
  const pakCenter = projection([69.4, 29.6]) ?? [1180, 2090];

  return (
    <div style={{ position: "absolute", inset: 0, background: "#0A141E", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: `${nushki[0]}px ${nushki[1] - 120}px`,
        }}
      >
        <Img
          src={staticFile("images/video15/maps/sat_durand.jpg")}
          style={{ width: 2160, height: 3840, objectFit: "cover", filter: "contrast(1.1) saturate(1.12) brightness(0.92)" }}
        />

        <svg width={2160} height={3840} viewBox="0 0 2160 3840" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <pattern id="hatchRed" width="20" height="20" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="20" stroke="rgba(255,255,255,0.18)" strokeWidth="6" />
            </pattern>
            <pattern id="hatchGold" width="20" height="20" patternTransform="rotate(-45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="20" stroke="rgba(255,255,255,0.16)" strokeWidth="6" />
            </pattern>
            <filter id="glowLine" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Neighbor subtle context borders */}
          {world
            .filter((c) => ["364", "156", "356", "762", "860", "795"].includes(String(c.id)))
            .map((c, idx) => (
              <path
                key={String(c.id ?? idx)}
                d={pathGen(c) ?? ""}
                fill="rgba(0,0,0,0.22)"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth={2.5}
              />
            ))}

          {/* Afghanistan Highlight */}
          {world
            .filter((c) => String(c.id) === "004")
            .map((c, idx) => (
              <g key={`afg-${idx}`} opacity={popAfg}>
                <path d={pathGen(c) ?? ""} fill="rgba(234, 179, 8, 0.56)" stroke="#FFFFFF" strokeWidth={8} />
                <path d={pathGen(c) ?? ""} fill="url(#hatchGold)" />
              </g>
            ))}

          {/* Pakistan Highlight */}
          {world
            .filter((c) => String(c.id) === "586")
            .map((c, idx) => (
              <g key={`pak-${idx}`} opacity={popPak}>
                <path d={pathGen(c) ?? ""} fill="rgba(220, 20, 36, 0.62)" stroke="#FFFFFF" strokeWidth={8} />
                <path d={pathGen(c) ?? ""} fill="url(#hatchRed)" />
              </g>
            ))}

          {/* Glowing Vector Strike Lines */}
          <path d={jetPath} fill="none" stroke="#FF2A3C" strokeWidth={12} strokeLinecap="round" filter="url(#glowLine)" strokeDasharray={evJet.strokeDasharray} strokeDashoffset={evJet.strokeDashoffset} />
          <path d={dronePath} fill="none" stroke="#FACC15" strokeWidth={10} strokeLinecap="round" filter="url(#glowLine)" strokeDasharray={evDrone.strokeDasharray} strokeDashoffset={evDrone.strokeDashoffset} />

          {/* Capital Pins */}
          <circle cx={kabul[0]} cy={kabul[1]} r={16} fill="#FACC15" stroke="#FFFFFF" strokeWidth={5} />
          <circle cx={islamabad[0]} cy={islamabad[1]} r={16} fill="#FF2A3C" stroke="#FFFFFF" strokeWidth={5} />
          <circle cx={nimroz[0]} cy={nimroz[1]} r={18} fill="#FFFFFF" stroke="#FF2A3C" strokeWidth={6} />

          {/* Bold Reference-Style Floating Country Typography */}
          <text
            x={afgCenter[0]}
            y={afgCenter[1]}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={76}
            fontWeight={900}
            fontFamily={JAKARTA_FONT}
            stroke="#09090D"
            strokeWidth={10}
            paintOrder="stroke"
            opacity={popAfg}
          >
            Afghanistan
          </text>
          <text
            x={pakCenter[0] + 30}
            y={pakCenter[1] + 20}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={82}
            fontWeight={900}
            fontFamily={JAKARTA_FONT}
            stroke="#09090D"
            strokeWidth={10}
            paintOrder="stroke"
            opacity={popPak}
          >
            Pakistan
          </text>
        </svg>
      </div>

      {/* Subtle top-bottom readability gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.78) 0%, rgba(7,7,9,0.06) 24%, rgba(7,7,9,0.08) 76%, rgba(7,7,9,0.88) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * Full-Screen Regional Satellite Escalation Map (`sat_regional.jpg`, scale = 1955.695941, [66.5, 31.5]).
 */
export const FullScreenRegionalEscalationMap: React.FC = () => {
  const frame = useCurrentFrame();
  const world = useMemo(() => getWorld(), []);

  const projection = useMemo(
    () =>
      geoMercator()
        .center([66.5, 31.5])
        .scale(1955.69594071321)
        .translate([1080, 1920]),
    [],
  );
  const pathGen = useMemo(() => geoPath().projection(projection), [projection]);

  const pakPt = projection([69.3, 30.0]) ?? [1150, 1980];
  const chinaPt = projection([86.0, 36.5]) ?? [1720, 1660];
  const iranPt = projection([53.5, 32.5]) ?? [640, 1860];
  const gulfPt = projection([50.5, 25.0]) ?? [540, 2140];

  const zoom = interpolate(frame, [0, 136], [1.02, 1.24], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pArc = interpolate(frame, [8, 66], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cPath = `M ${pakPt[0]} ${pakPt[1]} L ${chinaPt[0]} ${chinaPt[1]}`;
  const iPath = `M ${pakPt[0]} ${pakPt[1]} L ${iranPt[0]} ${iranPt[1]}`;
  const uPath = `M ${pakPt[0]} ${pakPt[1]} Q 820 2220 ${gulfPt[0]} ${gulfPt[1]}`;

  const evC = evolvePath(pArc, cPath);
  const evI = evolvePath(pArc, iPath);
  const evU = evolvePath(pArc, uPath);

  return (
    <div style={{ position: "absolute", inset: 0, background: "#0A141E", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "1080px 1860px" }}>
        <Img
          src={staticFile("images/video15/maps/sat_regional.jpg")}
          style={{ width: 2160, height: 3840, objectFit: "cover", filter: "contrast(1.1) saturate(1.1) brightness(0.9)" }}
        />

        <svg width={2160} height={3840} viewBox="0 0 2160 3840" style={{ position: "absolute", inset: 0 }}>
          {world.map((c, idx) => {
            const id = String(c.id ?? idx);
            const isPak = id === "586";
            const isAfg = id === "004";
            const isChina = id === "156";
            const isIran = id === "364";
            if (!isPak && !isAfg && !isChina && !isIran) {
              return <path key={id} d={pathGen(c) ?? ""} fill="rgba(0,0,0,0.2)" stroke="rgba(255,255,255,0.24)" strokeWidth={1.8} />;
            }
            const fill = isPak
              ? "rgba(220, 20, 36, 0.62)"
              : isAfg
                ? "rgba(234, 179, 8, 0.56)"
                : isChina
                  ? "rgba(245, 158, 11, 0.44)"
                  : "rgba(185, 28, 28, 0.48)";
            return <path key={id} d={pathGen(c) ?? ""} fill={fill} stroke="#FFFFFF" strokeWidth={5.5} />;
          })}

          <path d={cPath} fill="none" stroke="#FACC15" strokeWidth={10} strokeDasharray={evC.strokeDasharray} strokeDashoffset={evC.strokeDashoffset} />
          <path d={iPath} fill="none" stroke="#FF2A3C" strokeWidth={10} strokeDasharray={evI.strokeDasharray} strokeDashoffset={evI.strokeDashoffset} />
          <path d={uPath} fill="none" stroke="#38BDF8" strokeWidth={10} strokeDasharray={evU.strokeDasharray} strokeDashoffset={evU.strokeDashoffset} />

          {[
            { pt: chinaPt, label: "China", dx: 0, dy: 0 },
            { pt: iranPt, label: "Iran", dx: 0, dy: -20 },
            { pt: pakPt, label: "Pakistan", dx: 30, dy: -65 },
            { pt: gulfPt, label: "U.S. Gulf", dx: 0, dy: -40 },
          ].map((m) => (
            <text
              key={m.label}
              x={m.pt[0] + m.dx}
              y={m.pt[1] + m.dy}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize={68}
              fontWeight={900}
              fontFamily={JAKARTA_FONT}
              stroke="#09090D"
              strokeWidth={9}
              paintOrder="stroke"
            >
              {m.label}
            </text>
          ))}
        </svg>
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.78) 0%, rgba(7,7,9,0.06) 24%, rgba(7,7,9,0.08) 74%, rgba(7,7,9,0.88) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * Editorial Newspaper Front-Page Clipping Card (Tall substantial paper card with TRUE highlighter marker blocks behind key phrases!).
 */
export const NewsClippingCard: React.FC<{
  readonly outlet: string;
  readonly dateLabel: string;
  readonly headlinePrefix: string;
  readonly highlightedPhrase: string;
  readonly headlineSuffix?: string;
  readonly bodyText: string;
  readonly delay?: number;
}> = ({
  outlet,
  dateLabel,
  headlinePrefix,
  highlightedPhrase,
  headlineSuffix = "",
  bodyText,
  delay = 6,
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
        width: "100%",
        borderRadius: 34,
        background: "#F6F2E8",
        border: "7px solid #09090D",
        padding: "56px 56px",
        boxShadow: "0 32px 80px rgba(0,0,0,0.68)",
        transform: `translateY(${interpolate(enter, [0, 1], [34, 0])}px)`,
        opacity: enter,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "5px solid #09090D",
          paddingBottom: 22,
          marginBottom: 32,
        }}
      >
        <span style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: V13_RED, letterSpacing: 2 }}>
          {outlet}
        </span>
        <span style={{ fontFamily: MONO_FONT, fontSize: 36, fontWeight: 900, color: "#2D2D35" }}>
          {dateLabel}
        </span>
      </div>

      <div style={{ fontFamily: JAKARTA_FONT, fontSize: 82, fontWeight: 900, color: "#09090D", lineHeight: 1.12 }}>
        {headlinePrefix}{" "}
        <span
          style={{
            position: "relative",
            display: "inline",
            padding: "4px 14px",
            borderRadius: 8,
            backgroundImage: `linear-gradient(90deg, rgba(255, 212, 38, 0.88) ${markerSweep}%, transparent ${markerSweep}%)`,
            boxDecorationBreak: "clone",
            WebkitBoxDecorationBreak: "clone",
          }}
        >
          {highlightedPhrase}
        </span>
        {headlineSuffix ? ` ${headlineSuffix}` : ""}
      </div>

      <div
        style={{
          fontFamily: JAKARTA_FONT,
          fontSize: 48,
          fontWeight: 700,
          color: "#2D2D35",
          lineHeight: 1.32,
          marginTop: 28,
        }}
      >
        {bodyText}
      </div>
    </div>
  );
};

const V15_HOT_WORDS = new Set([
  "december", "8,", "pakistani", "fighter", "jets", "airstrikes", "afghanistan—and",
  "twenty-four", "drones", "targeted", "intelligence", "facility", "100", "border",
  "skirmishes,", "undeclared", "conflict", "february", "21,", "2026,", "truces",
  "chinese-mediated", "collapsed.", "5,", "armed", "attackers", "reko", "diq",
  "gold", "eight", "workers", "dead.", "nimroz—and", "balochistan,", "kabul",
  "24", "casualties.", "islamabad", "denied", "jammed", "mid-air.", "insurgents",
  "overran", "three", "checkpoints", "captured", "ten", "personnel.", "severe",
  "1,800", "civilians", "118,000", "displaced,", "22", "million", "afghans",
  "winter", "aid.", "25", "outlawed", "networks", "sabotage", "mining",
  "extremist", "fighters", "washington", "u.s.", "backing", "corner.", "blockade",
  "landlocked", "refugee", "multi-front", "nuclear-capable", "pakistan", "china,",
  "iran,", "regional", "clash.", "twenty-year", "strategy", "own", "soil", "control?",
]);

/**
 * Bare Video-40191 upper-left stacked typography (`top: 520px`, `114px`), inverting cleanly on Paper & Crimson frames.
 */
export const Video15BareTopCaptions: React.FC<{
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
          const isHot = V15_HOT_WORDS.has(text.toLowerCase());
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
