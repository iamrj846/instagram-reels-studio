import React, { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import countries50m from "world-atlas/countries-50m.json";
import { evolvePath } from "@remotion/paths";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { Caption } from "@remotion/captions";
import { Pin } from "lucide-react";
import { SPRING_BOUNCY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  V9_RED,
  V9_RED_BRIGHT,
} from "../video9/Video9Visuals";

export {
  EditorialStampBanner,
  TacticalAtmosphere,
  TacticalGlobe3D,
  V9_BLACK,
  V9_PAPER,
  V9_RED,
  V9_RED_BRIGHT,
  V9_RED_DARK,
  useCameraShake,
} from "../video9/Video9Visuals";

export const ISO_AUSTRALIA = "036";
export const ISO_NEW_ZEALAND = "554";
const AU_REGION_IDS = new Set([
  "036", "554", "598", "360", "608", "458", "702", "764", "704",
]);

type GeoFeature = GeoPermissibleObjects & { id?: string };

let cachedAuFeatures: GeoFeature[] | null = null;
function getAuRegionFeatures(): GeoFeature[] {
  if (cachedAuFeatures) return cachedAuFeatures;
  const topo = countries50m as unknown as Parameters<typeof feature>[0] & {
    objects: { countries: Parameters<typeof feature>[1] };
  };
  const geo = feature(topo, topo.objects.countries) as unknown as {
    features: GeoFeature[];
  };
  cachedAuFeatures = geo.features.filter((f) => AU_REGION_IDS.has(String(f.id)));
  return cachedAuFeatures;
}

export type AuCityKey =
  | "SYDNEY"
  | "MELBOURNE"
  | "CANBERRA"
  | "BRISBANE"
  | "PERTH"
  | "ADELAIDE"
  | "AUCKLAND";

/**
 * 2.5D Tilted Australia Tactical Cyber-Threat Map (used exclusively in Scene 1).
 */
export const AustraliaTacticalMap: React.FC<{
  readonly activeCities?: readonly AuCityKey[];
  readonly highlightNZ?: boolean;
  readonly attackArcsProgress?: number;
  readonly tiltXDeg?: number;
}> = ({
  activeCities = ["SYDNEY", "MELBOURNE", "CANBERRA", "BRISBANE", "PERTH", "ADELAIDE"],
  highlightNZ = false,
  attackArcsProgress = 1,
  tiltXDeg = 18,
}) => {
  const frame = useCurrentFrame();
  const width = 2160;
  const height = 1650;

  const activeSet = new Set(activeCities);

  const { countries, markers, sydneyPt, inboundPaths } = useMemo(() => {
    const feats = getAuRegionFeatures();
    const center: [number, number] = highlightNZ ? [146.0, -31.0] : [134.5, -26.5];
    const scale = highlightNZ ? 1650 : 1950;

    const projection = geoMercator()
      .center(center)
      .scale(scale)
      .translate([width * 0.5, height * 0.5]);

    const pathGen = geoPath(projection);

    const countryPaths = feats
      .map((f) => ({
        id: String(f.id),
        isAu: String(f.id) === ISO_AUSTRALIA,
        isNz: String(f.id) === ISO_NEW_ZEALAND,
        d: pathGen(f) ?? "",
      }))
      .filter((c) => c.d.length > 0);

    const cities: ReadonlyArray<{
      readonly name: AuCityKey;
      readonly coords: [number, number];
    }> = [
      { name: "SYDNEY", coords: [151.21, -33.87] },
      { name: "MELBOURNE", coords: [144.96, -37.81] },
      { name: "CANBERRA", coords: [149.13, -35.28] },
      { name: "BRISBANE", coords: [153.02, -27.47] },
      { name: "PERTH", coords: [115.86, -31.95] },
      { name: "ADELAIDE", coords: [138.6, -34.93] },
      { name: "AUCKLAND", coords: [174.76, -36.85] },
    ];

    const mapped = cities
      .map((c) => {
        const pt = projection(c.coords);
        return pt ? { name: c.name, x: pt[0], y: pt[1] } : null;
      })
      .filter((m): m is { name: AuCityKey; x: number; y: number } => m !== null);

    const syd = projection([151.21, -33.87]) ?? [1480, 920];
    const origins: ReadonlyArray<[number, number]> = [
      [180, 60],
      [1080, -80],
      [1960, 80],
      [2120, 540],
    ];
    const paths = origins.map((orig, i) => {
      const target = mapped[i % mapped.length] ?? { x: syd[0], y: syd[1] };
      const mx = (orig[0] + target.x) / 2;
      const my = Math.min(orig[1], target.y) - 160;
      return `M ${orig[0]} ${orig[1]} Q ${mx} ${my} ${target.x} ${target.y}`;
    });

    return {
      countries: countryPaths,
      markers: mapped,
      sydneyPt: syd,
      inboundPaths: paths,
    };
  }, [highlightNZ]);

  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.24);
  const radarAngle = (frame * 4.2) % 360;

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
          <radialGradient id="auGlow" cx="50%" cy="50%" r="52%">
            <stop offset="0%" stopColor={V9_RED} stopOpacity="0.34" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="auRadarWedge" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={V9_RED_BRIGHT} stopOpacity="0.45" />
            <stop offset="100%" stopColor={V9_RED} stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width={width} height={height} fill="url(#auGlow)" />

        {[300, 560, 840].map((r) => (
          <circle
            key={r}
            cx={sydneyPt[0]}
            cy={sydneyPt[1]}
            r={r}
            fill="none"
            stroke="rgba(220, 20, 36, 0.22)"
            strokeWidth={2}
            strokeDasharray="14 12"
          />
        ))}

        <g transform={`translate(${sydneyPt[0]}, ${sydneyPt[1]}) rotate(${radarAngle})`}>
          <path
            d="M 0 0 L 840 -170 A 860 860 0 0 1 840 170 Z"
            fill="url(#auRadarWedge)"
            opacity={0.58}
          />
          <line
            x1={0}
            y1={0}
            x2={840}
            y2={0}
            stroke={V9_RED_BRIGHT}
            strokeWidth={3.5}
            opacity={0.8}
          />
        </g>

        {countries.map((c) => {
          const hot = c.isAu || (highlightNZ && c.isNz);
          return (
            <path
              key={c.id}
              d={c.d}
              fill={hot ? "#560B12" : "#121318"}
              stroke={hot ? V9_RED_BRIGHT : "#2E303B"}
              strokeWidth={hot ? 5 : 2}
            />
          );
        })}

        {attackArcsProgress > 0 &&
          inboundPaths.map((d, idx) => {
            const p = interpolate(
              attackArcsProgress,
              [idx * 0.1, idx * 0.1 + 0.6],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const ev = evolvePath(p, d);
            return (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke={V9_RED_BRIGHT}
                strokeWidth={7}
                strokeLinecap="round"
                strokeDasharray={ev.strokeDasharray}
                strokeDashoffset={ev.strokeDashoffset}
              />
            );
          })}

        {markers
          .filter((m) => activeSet.has(m.name))
          .map((m) => {
            const labelW = m.name.length * 24 + 34;
            let rectX = 24;
            let rectY = -25;
            if (m.name === "ADELAIDE" || m.name === "AUCKLAND") {
              rectX = -labelW - 24;
              rectY = -28;
            } else if (m.name === "MELBOURNE") {
              rectX = -labelW - 14;
              rectY = 20;
            } else if (m.name === "CANBERRA") {
              rectX = -labelW - 26;
              rectY = -36;
            } else if (m.name === "SYDNEY") {
              rectX = 26;
              rectY = -42;
            } else if (m.x > 1420) {
              rectX = -labelW - 24;
            }
            return (
              <g key={m.name} transform={`translate(${m.x}, ${m.y})`}>
                <circle
                  r={30 + pulse * 26}
                  fill="none"
                  stroke={V9_RED_BRIGHT}
                  strokeWidth={4}
                  opacity={0.88 - pulse * 0.5}
                />
                <circle r={13} fill="#FFFFFF" stroke={V9_RED} strokeWidth={5} />
                <g transform={`translate(${rectX}, ${rectY})`}>
                  <rect
                    width={labelW}
                    height={50}
                    rx={8}
                    fill="rgba(7,7,9,0.92)"
                    stroke="#FFFFFF"
                    strokeWidth={2.5}
                  />
                  <text
                    x={labelW / 2}
                    y={36}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily={MONO_FONT}
                    fontSize={34}
                    fontWeight={900}
                    letterSpacing={2}
                  >
                    {m.name}
                  </text>
                </g>
              </g>
            );
          })}
      </svg>
    </div>
  );
};

/**
 * Balanced Investigation Pinboard Subject Card (`width ~ 840px`, `height ~ 580px`)
 * featuring real subject photography, top crimson thumbtack pin, and bold readable status.
 */
export const PinboardSubjectCard: React.FC<{
  readonly title: string;
  readonly subtitle: string;
  readonly imagePath: string;
  readonly badge: string;
  readonly badgeCrimson?: boolean;
  readonly width?: number;
  readonly height?: number;
  readonly scale?: number;
  readonly translateY?: number;
}> = ({
  title,
  subtitle,
  imagePath,
  badge,
  badgeCrimson = true,
  width = 860,
  height = 560,
  scale = 1,
  translateY = 0,
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 24,
        background: "#0B0B0F",
        border: `4px solid ${badgeCrimson ? V9_RED_BRIGHT : "#FFFFFF"}`,
        boxShadow: "0 28px 80px rgba(0,0,0,0.92)",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        transform: `translateY(${translateY}px) scale(${scale})`,
      }}
    >
      {/* Top Photograph Area (58% height) */}
      <div style={{ position: "relative", height: "58%", width: "100%", overflow: "hidden" }}>
        <Img
          src={staticFile(imagePath)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(11,11,15,0.95) 100%)",
          }}
        />
        {/* Thumbtack Pin Top Center */}
        <div
          style={{
            position: "absolute",
            top: 16,
            left: "50%",
            transform: "translateX(-50%)",
            width: 54,
            height: 54,
            borderRadius: 999,
            background: V9_RED,
            border: "3px solid #FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 20px rgba(0,0,0,0.85)",
          }}
        >
          <Pin size={30} color="#FFFFFF" strokeWidth={2.5} />
        </div>

        <div
          style={{
            position: "absolute",
            top: 18,
            right: 18,
            padding: "8px 20px",
            background: badgeCrimson ? V9_RED : "#10B981",
            color: badgeCrimson ? "#FFFFFF" : "#09090B",
            fontFamily: MONO_FONT,
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          {badge}
        </div>
      </div>

      {/* Bottom Generous Typography */}
      <div
        style={{
          flex: 1,
          padding: "20px 30px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            fontFamily: JAKARTA_FONT,
            fontSize: 58,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.04,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: MONO_FONT,
            fontSize: 36,
            fontWeight: 800,
            color: "#FCA5A5",
            letterSpacing: 1.5,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};

export type TimelineStage = "NOV" | "NOV27" | "DEC4" | "DEC6" | "DEC8" | "DEC9" | "DEC10";

const TIMELINE_NODES: ReadonlyArray<{ readonly key: TimelineStage; readonly label: string }> = [
  { key: "NOV", label: "NOV" },
  { key: "NOV27", label: "27" },
  { key: "DEC4", label: "DEC 4" },
  { key: "DEC6", label: "DEC 6" },
  { key: "DEC8", label: "DEC 8" },
  { key: "DEC9", label: "DEC 9" },
  { key: "DEC10", label: "DEC 10" },
];

/**
 * Chunky Enlarged Third-Zone Timeline Dock (`y ~ 2440..2740`, `bottom: 840px`)
 * strictly rendered BELOW an actively populated Center Zone, with large 42px–48px labels!
 */
export const AttackTimelineRibbon: React.FC<{
  readonly activeStage: TimelineStage;
  readonly statsLabel: string;
}> = ({ activeStage, statsLabel }) => {
  const activeIdx = TIMELINE_NODES.findIndex((n) => n.key === activeStage);
  const progressPct =
    activeIdx <= 0 ? 8 : (activeIdx / (TIMELINE_NODES.length - 1)) * 100;

  return (
    <div
      style={{
        position: "absolute",
        left: 140,
        right: 140,
        bottom: 810,
        zIndex: 35,
        padding: "30px 44px",
        background: "rgba(9, 9, 11, 0.94)",
        border: `4px solid ${V9_RED}`,
        borderRadius: 24,
        boxShadow: "0 22px 70px rgba(0,0,0,0.92)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 42,
            fontWeight: 900,
            color: V9_RED_BRIGHT,
            letterSpacing: 3,
          }}
        >
          TIMELINE
        </span>
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 42,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: 2,
          }}
        >
          {statsLabel}
        </span>
      </div>

      <div style={{ position: "relative", paddingTop: 12 }}>
        <div
          style={{
            position: "absolute",
            left: 34,
            right: 34,
            top: 30,
            height: 10,
            background: "rgba(255,255,255,0.16)",
            borderRadius: 999,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 34,
            top: 30,
            width: `calc((100% - 68px) * ${progressPct / 100})`,
            height: 10,
            background: V9_RED_BRIGHT,
            boxShadow: `0 0 22px ${V9_RED_BRIGHT}`,
            borderRadius: 999,
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          {TIMELINE_NODES.map((node, idx) => {
            const passed = idx <= activeIdx;
            const current = idx === activeIdx;
            return (
              <div
                key={node.key}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: current ? 44 : 32,
                    height: current ? 44 : 32,
                    marginTop: current ? 0 : 6,
                    borderRadius: 999,
                    background: current
                      ? "#FFFFFF"
                      : passed
                        ? V9_RED
                        : "#1F2028",
                    border: `5px solid ${passed ? V9_RED_BRIGHT : "#3F3F46"}`,
                    boxShadow: current ? `0 0 26px ${V9_RED_BRIGHT}` : undefined,
                  }}
                />
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 40,
                    fontWeight: 900,
                    color: current ? "#FFFFFF" : passed ? "#FCA5A5" : "#71717A",
                    letterSpacing: 1,
                  }}
                >
                  {node.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Trigger highlight dictionary tailored for Video 10 Australia AI Cyberwave
const CYBER_HIGHLIGHT_WORDS = new Set([
  "australia", "under", "attack.", "zero", "missiles.", "soldiers.", "15",
  "government", "half", "country.", "world’s", "first", "ai", "cyberattack",
  "wave.", "timeline", "happened—no", "spin.", "november.", "cabcharge,",
  "airtasker,", "coles,", "flight", "centre’s", "27,", "kinatico", "external",
  "agents", "legacy", "warning", "shots.", "december—and", "floodgates",
  "opened.", "4.", "double", "strike.", "woolworths", "14", "million", "10",
  "dark", "web.", "post", "5", "335,000", "staff.", "monash", "ivf",
  "18,000", "patients", "sunday", "ransom", "paid.", "8.", "second", "shut",
  "down", "new", "zealand", "9.", "bot", "floods", "national", "bank",
  "chemist", "warehouse", "offline.", "10.", "bunnings", "70,000",
  "humans", "aren’t", "autonomous", "swarms", "microsoft", "31",
  "minutes—before", "qantas", "2", "billion", "threats", "1,000x",
  "anthony", "albanese", "emergency", "crisis", "constant", "cyberattacks.\"",
  "paralyze", "groceries,", "mail,", "banking", "g20", "week,",
  "untouchable.", "reuse", "same", "password", "apps?",
]);

export const CyberTopCaptions: React.FC<{
  readonly captions: readonly Caption[];
  readonly crimsonBgStartFrame?: number;
}> = ({ captions, crimsonBgStartFrame = 3745 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / 30) * 1000;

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
    (frame >= 1170 && frame < 1345) ||
    (frame >= 2628 && frame < 2710);

  return (
    <div
      style={{
        position: "absolute",
        left: 130,
        right: 130,
        top: 590,
        zIndex: 45,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          gap: "16px 36px",
          alignItems: "center",
          fontFamily: JAKARTA_FONT,
          fontSize: 112,
          fontWeight: 900,
          lineHeight: 1.12,
          letterSpacing: -0.5,
          padding: "22px 34px",
          borderRadius: 24,
          background: "rgba(7, 7, 9, 0.62)",
          borderLeft: `9px solid ${isCrimsonBg ? "#FFFFFF" : V9_RED}`,
          boxShadow: "0 20px 54px rgba(0,0,0,0.7)",
        }}
      >
        {activeChunk.words.map((w, idx) => {
          const text = w.text.trim();
          const spoken = timeMs >= w.startMs;
          const isCurrent = timeMs >= w.startMs && timeMs <= w.endMs;
          const isHot = CYBER_HIGHLIGHT_WORDS.has(text.toLowerCase());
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
                  : "rgba(255,255,255,0.4)",
                transform: `${
                  spoken
                    ? `scale(${interpolate(pop, [0, 0.45, 1], [1.0, 1.06, 1.0])})`
                    : "scale(1)"
                } ${boxBg !== "transparent" ? "skewX(-4deg)" : ""}`,
                textShadow: "0 6px 22px rgba(0,0,0,0.9)",
                boxShadow:
                  boxBg !== "transparent"
                    ? "0 10px 30px rgba(0,0,0,0.58)"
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
