import React, { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import countries50m from "world-atlas/countries-50m.json";
import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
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
  V9_BLACK,
  V9_PAPER,
  V9_RED,
  V9_RED_BRIGHT,
  V9_RED_DARK,
} from "../video9/Video9Visuals";

export {
  V9_BLACK as V11_BLACK,
  V9_PAPER as V11_PAPER,
  V9_RED as V11_RED,
  V9_RED_BRIGHT as V11_RED_BRIGHT,
  V9_RED_DARK as V11_RED_DARK,
};

type GeoFeature = GeoPermissibleObjects & {
  id?: string;
  properties?: { name?: string };
};

let cachedCountries: GeoFeature[] | null = null;
function getCountries(): GeoFeature[] {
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

const LEVANT_NEIGHBORS = new Set(["760", "422", "400", "818"]);
const ISO_ISRAEL = "376";

/**
 * Full-bleed atmospheric crimson-noir background photo/plate with gentle continuous Ken Burns drift
 * and dramatic directional vignette so the Center Zone pops.
 */
export const EditorialCrimsonBackdrop: React.FC<{
  readonly src: string;
  readonly opacity?: number;
  readonly startScale?: number;
  readonly endScale?: number;
  readonly panX?: number;
  readonly redWash?: number;
}> = ({
  src,
  opacity = 0.42,
  startScale = 1.03,
  endScale = 1.11,
  panX = -18,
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
          filter: "contrast(1.14) saturate(0.82)",
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 44%, rgba(220,20,36,${redWash}) 0%, rgba(7,7,9,0.78) 65%, rgba(7,7,9,0.96) 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.86) 0%, rgba(7,7,9,0.22) 28%, rgba(7,7,9,0.18) 66%, rgba(7,7,9,0.92) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Framed real public-domain/CC-BY politician/parliament video card matching Video-40191's
 * signature sleek `[ LOCATION • TAG ]` documentary monitor window.
 */
export const FramedPoliticianVideo: React.FC<{
  readonly src: string;
  readonly tag: string;
  readonly title?: string;
  readonly subtitle?: string;
  readonly width?: number;
  readonly height?: number;
  readonly startFrom?: number;
  readonly accentColor?: string;
  readonly borderRadius?: number;
}> = ({
  src,
  tag,
  title,
  subtitle,
  width = 1720,
  height = 968,
  startFrom = 0,
  accentColor = V9_RED,
  borderRadius = 28,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRING_SNAPPY });
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.25);

  return (
    <div
      style={{
        width,
        transform: `scale(${interpolate(enter, [0, 1], [0.94, 1])}) translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
        opacity: enter,
        borderRadius,
        overflow: "hidden",
        border: `4px solid rgba(255,255,255,0.88)`,
        background: "#0B0B0E",
        boxShadow: `0 38px 95px rgba(0,0,0,0.88), 0 0 60px rgba(220,20,36,0.34)`,
      }}
    >
      {/* Top tactical header bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 34px",
          background: "#0B0B0F",
          borderBottom: `3px solid ${accentColor}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              background: V9_RED_BRIGHT,
              opacity: pulse,
              boxShadow: `0 0 18px ${V9_RED_BRIGHT}`,
            }}
          />
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 40,
              fontWeight: 900,
              letterSpacing: 3,
              color: "#FFFFFF",
            }}
          >
            {tag}
          </span>
        </div>
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: 2,
            color: "rgba(255,255,255,0.65)",
          }}
        >
          ARCHIVE FEED
        </span>
      </div>

      {/* Video surface */}
      <div style={{ position: "relative", width, height, overflow: "hidden" }}>
        <OffthreadVideo
          src={staticFile(src)}
          startFrom={startFrom}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 6%",
            transform: "scale(1.06)",
            filter: "contrast(1.12) saturate(0.88)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0) 55%, rgba(7,7,9,0.75) 100%)",
          }}
        />
        {(title || subtitle) && (
          <div
            style={{
              position: "absolute",
              left: 36,
              right: 36,
              bottom: 28,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <div>
              {title && (
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 64,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 1.06,
                    textShadow: "0 6px 20px rgba(0,0,0,0.92)",
                  }}
                >
                  {title}
                </div>
              )}
              {subtitle && (
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: MONO_FONT,
                    fontSize: 38,
                    fontWeight: 800,
                    color: "#FECDD3",
                    letterSpacing: 2,
                  }}
                >
                  {subtitle}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Full studio politician cutout stage over vibrant editorial crimson background
 * (echoing Video-40191's iconic cutout portrait look).
 */
export const PoliticianCutoutStage: React.FC<{
  readonly src: string;
  readonly bgText: string;
  readonly nameTag: string;
  readonly roleTag: string;
  readonly portraitHeight?: number;
  readonly bottomOffset?: number;
  readonly noirBAndW?: boolean;
  readonly flipX?: boolean;
  readonly vibrantBg?: boolean;
}> = ({
  src,
  bgText,
  nameTag,
  roleTag,
  portraitHeight = 1480,
  bottomOffset = 940,
  noirBAndW = false,
  flipX = false,
  vibrantBg = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRING_SNAPPY });
  const drift = interpolate(frame, [0, 180], [1.0, 1.05], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {vibrantBg && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 48%, #E11D2E 0%, ${V9_RED} 52%, #740812 100%)`,
          }}
        />
      )}
      {/* Halftone / grid texture */}
      <AbsoluteFill
        style={{
          opacity: 0.14,
          backgroundImage:
            "radial-gradient(rgba(0,0,0,0.6) 2px, transparent 2px)",
          backgroundSize: "24px 24px",
        }}
      />
      {/* Massive background editorial name watermark */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1080,
          textAlign: "center",
          fontFamily: JAKARTA_FONT,
          fontSize: 270,
          fontWeight: 900,
          letterSpacing: -8,
          lineHeight: 0.88,
          color: "rgba(7,7,9,0.22)",
          whiteSpace: "nowrap",
          userSelect: "none",
          transform: `translateY(${interpolate(enter, [0, 1], [60, 0])}px)`,
        }}
      >
        {bgText}
      </div>

      {/* Studio Portrait Cutout anchored in Center Zone */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: bottomOffset,
          transform: `translateX(-50%) scale(${drift * interpolate(enter, [0, 1], [0.92, 1])}) ${flipX ? "scaleX(-1)" : ""}`,
          opacity: enter,
          filter: noirBAndW
            ? "grayscale(1) contrast(1.24) drop-shadow(0 30px 60px rgba(0,0,0,0.75))"
            : "contrast(1.08) saturate(0.96) drop-shadow(0 30px 60px rgba(0,0,0,0.72))",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            height: portraitHeight,
            width: "auto",
            display: "block",
          }}
        />
      </div>

      {/* Center-zone Role Plaque */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: bottomOffset - 60,
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          zIndex: 18,
        }}
      >
        <div
          style={{
            padding: "16px 46px",
            background: "#09090D",
            border: "4px solid #FFFFFF",
            borderRadius: 16,
            boxShadow: "0 20px 55px rgba(0,0,0,0.72)",
            fontFamily: JAKARTA_FONT,
            fontSize: 66,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: 1,
            whiteSpace: "nowrap",
          }}
        >
          {nameTag}
        </div>
        <div
          style={{
            padding: "10px 36px",
            background: "rgba(245, 243, 238, 0.96)",
            borderRadius: 12,
            fontFamily: MONO_FONT,
            fontSize: 42,
            fontWeight: 900,
            color: "#09090D",
            letterSpacing: 2.5,
            whiteSpace: "nowrap",
            boxShadow: "0 12px 35px rgba(0,0,0,0.45)",
          }}
        >
          {roleTag}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene-1-ONLY Dark Crimson Israel & Levant Tactical Vector Map
 * with animated pulsing crosshair target over Jerusalem.
 */
export const IsraelCrimsonVectorMap: React.FC = () => {
  const frame = useCurrentFrame();
  const countries = useMemo(() => getCountries(), []);

  const projection = useMemo(
    () =>
      geoMercator()
        .center([35.15, 31.4])
        .scale(15200)
        .translate([1080, 1760]),
    [],
  );

  const pathGen = useMemo(() => geoPath().projection(projection), [projection]);
  const jerusalemXY = projection([35.2137, 31.7683]) ?? [1080, 1760];
  const telAvivXY = projection([34.7818, 32.0853]) ?? [1020, 1690];

  const zoom = interpolate(frame, [0, 250], [1.0, 1.07], {
    extrapolateRight: "clamp",
  });
  const ringScale = 1 + ((frame * 0.045) % 1.4);
  const ringOpacity = Math.max(0, 1 - ((frame * 0.045) % 1.4) / 1.4);

  return (
    <svg
      width={2160}
      height={3840}
      viewBox="0 0 2160 3840"
      style={{
        position: "absolute",
        inset: 0,
        transform: `scale(${zoom})`,
        transformOrigin: `${jerusalemXY[0]}px ${jerusalemXY[1]}px`,
      }}
    >
      <defs>
        <radialGradient id="israelGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={V9_RED_BRIGHT} stopOpacity="0.65" />
          <stop offset="100%" stopColor={V9_RED} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Neighboring borders subtle slate */}
      {countries
        .filter((c) => LEVANT_NEIGHBORS.has(String(c.id)))
        .map((c, idx) => (
          <path
            key={String(c.id ?? idx)}
            d={pathGen(c) ?? ""}
            fill="rgba(22, 22, 28, 0.58)"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth={3}
          />
        ))}

      {/* Israel crimson glow */}
      {countries
        .filter((c) => String(c.id) === ISO_ISRAEL)
        .map((c, idx) => (
          <g key={`il-${idx}`}>
            <path
              d={pathGen(c) ?? ""}
              fill={V9_RED}
              fillOpacity={0.56}
              stroke="#FFFFFF"
              strokeWidth={6}
            />
          </g>
        ))}

      {/* Tactical radar grid rings around Jerusalem */}
      <circle
        cx={jerusalemXY[0]}
        cy={jerusalemXY[1]}
        r={240}
        fill="url(#israelGlow)"
      />
      <circle
        cx={jerusalemXY[0]}
        cy={jerusalemXY[1]}
        r={58 * ringScale}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={4}
        opacity={ringOpacity * 0.85}
      />
      <circle
        cx={jerusalemXY[0]}
        cy={jerusalemXY[1]}
        r={22}
        fill="#FFFFFF"
        stroke={V9_RED}
        strokeWidth={7}
      />
      <circle
        cx={telAvivXY[0]}
        cy={telAvivXY[1]}
        r={11}
        fill="rgba(255,255,255,0.75)"
      />

      {/* Callout label */}
      <g transform={`translate(${jerusalemXY[0] + 40}, ${jerusalemXY[1] - 42})`}>
        <rect
          x={0}
          y={0}
          width={360}
          height={68}
          rx={12}
          fill="#09090D"
          stroke={V9_RED_BRIGHT}
          strokeWidth={3}
        />
        <text
          x={180}
          y={47}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={38}
          fontWeight={900}
          fontFamily={MONO_FONT}
          letterSpacing={3}
        >
          JERUSALEM
        </text>
      </g>
    </svg>
  );
};

/**
 * Animated 120-Seat Knesset Parliamentary Semicircle Chart (total exact 120 dots:
 * 6 concentric rows of [12, 16, 19, 22, 25, 26] = 120 seats!).
 */
export const KnessetSemicircleChart: React.FC<{
  readonly yesSeats: number;
  readonly noSeats?: number;
  readonly showMajorityLine?: boolean;
  readonly headline: string;
  readonly subline: string;
}> = ({
  yesSeats,
  noSeats = 0,
  showMajorityLine = true,
  headline,
  subline,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fillProg = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 24, stiffness: 80 } });

  const seats = useMemo(() => {
    const rowCounts = [12, 16, 19, 22, 25, 26]; // sum = 120 exact!
    const all: Array<{ x: number; y: number; angle: number; idx: number }> = [];
    rowCounts.forEach((count, rowIdx) => {
      const r = 365 + rowIdx * 66;
      for (let i = 0; i < count; i++) {
        const frac = count === 1 ? 0.5 : i / (count - 1);
        const angle = Math.PI + frac * Math.PI; // left (PI) to right (2*PI)
        all.push({
          x: 780 + Math.cos(angle) * r,
          y: 755 + Math.sin(angle) * r,
          angle,
          idx: all.length,
        });
      }
    });
    all.sort((a, b) => a.angle - b.angle);
    return all;
  }, []);

  const animatedYes = Math.round(yesSeats * fillProg);
  const animatedNo = Math.round(noSeats * fillProg);

  return (
    <div
      style={{
        width: 1760,
        padding: "46px 40px 44px",
        background: "rgba(10, 10, 14, 0.94)",
        border: "3px solid rgba(255,255,255,0.22)",
        borderRadius: 34,
        boxShadow: "0 36px 90px rgba(0,0,0,0.85)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontFamily: MONO_FONT,
          fontSize: 40,
          fontWeight: 900,
          letterSpacing: 3,
          color: "#FECDD3",
          marginBottom: 8,
        }}
      >
        KNESSET HEMICYCLE • 120 SEATS
      </div>

      <div style={{ position: "relative", width: 1560, height: 830 }}>
        <svg width={1560} height={830} viewBox="0 0 1560 830">
          {seats.map((s, i) => {
            const isYes = i < animatedYes;
            const isNo = !isYes && i >= 120 - animatedNo;
            const fill = isYes
              ? V9_RED_BRIGHT
              : isNo
                ? "#64748B"
                : "rgba(255,255,255,0.16)";
            return (
              <circle
                key={i}
                cx={s.x}
                cy={s.y}
                r={isYes ? 17 : 14}
                fill={fill}
                stroke={isYes ? "rgba(255,255,255,0.65)" : "none"}
                strokeWidth={2}
              />
            );
          })}
          {showMajorityLine && (
            <>
              <line
                x1={780}
                y1={70}
                x2={780}
                y2={420}
                stroke="#FACC15"
                strokeWidth={5}
                strokeDasharray="16 12"
              />
              <rect
                x={615}
                y={12}
                width={330}
                height={56}
                rx={12}
                fill="#09090D"
                stroke="#FACC15"
                strokeWidth={3}
              />
              <text
                x={780}
                y={51}
                textAnchor="middle"
                fill="#FACC15"
                fontSize={34}
                fontWeight={900}
                fontFamily={MONO_FONT}
                letterSpacing={2}
              >
                61 MAJORITY
              </text>
            </>
          )}
        </svg>

        {/* Hero metric nested cleanly inside wide clear inner arch with zero dot overlap */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 24,
            transform: "translateX(-50%)",
            textAlign: "center",
            padding: "16px 38px",
            background: "rgba(9, 9, 13, 0.86)",
            borderRadius: 24,
          }}
        >
          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 124,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 0.92,
              textShadow: `0 0 40px rgba(220,20,36,0.65)`,
            }}
          >
            {headline}
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: MONO_FONT,
              fontSize: 36,
              fontWeight: 900,
              color: "#FECDD3",
              letterSpacing: 1.8,
              whiteSpace: "nowrap",
            }}
          >
            {subline}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Video-40191 signature 5x5 Minister Matrix highlighting 10 Women Cabinet Ministers.
 */
export const MinisterMatrix25: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const litCount = Math.min(
    10,
    Math.max(
      0,
      Math.floor(interpolate(frame, [10, 44], [0, 10], { extrapolateRight: "clamp" })),
    ),
  );

  return (
    <div
      style={{
        width: 1580,
        padding: "44px 48px",
        background: "rgba(10, 10, 14, 0.94)",
        border: `4px solid ${V9_RED}`,
        borderRadius: 34,
        boxShadow: "0 36px 95px rgba(0,0,0,0.88)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 48,
      }}
    >
      {/* Left 5x5 dot grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 86px)",
          gap: 24,
        }}
      >
        {Array.from({ length: 25 }, (_, i) => {
          const isWoman = i < litCount;
          const pop = isWoman
            ? spring({
                frame: Math.max(0, frame - (10 + i * 3)),
                fps,
                config: SPRING_BOUNCY,
              })
            : 1;
          return (
            <div
              key={i}
              style={{
                width: 86,
                height: 86,
                borderRadius: "50%",
                background: isWoman ? V9_RED_BRIGHT : "rgba(255,255,255,0.14)",
                border: isWoman
                  ? "4px solid #FFFFFF"
                  : "2px solid rgba(255,255,255,0.22)",
                boxShadow: isWoman
                  ? `0 0 26px ${V9_RED_BRIGHT}`
                  : "none",
                transform: `scale(${isWoman ? interpolate(pop, [0, 1], [0.7, 1.05]) : 1})`,
              }}
            />
          );
        })}
      </div>

      {/* Right giant label block */}
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontFamily: MONO_FONT,
            fontSize: 42,
            fontWeight: 900,
            color: "rgba(255,255,255,0.68)",
            letterSpacing: 3,
          }}
        >
          25 MINISTERS TOTAL
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: JAKARTA_FONT,
            fontSize: 136,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 0.94,
          }}
        >
          10 WOMEN
        </div>
        <div
          style={{
            marginTop: 22,
            display: "inline-block",
            padding: "12px 30px",
            background: V9_RED,
            borderRadius: 12,
            fontFamily: MONO_FONT,
            fontSize: 42,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: 2.5,
          }}
        >
          ALL-TIME RECORD
        </div>
      </div>
    </div>
  );
};

/**
 * Large cream editorial newspaper/quote card with animated highlighter swipe across focal words.
 */
export const EditorialPaperQuoteCard: React.FC<{
  readonly source: string;
  readonly dateLabel: string;
  readonly quotePrefix: string;
  readonly quoteHighlight: string;
  readonly quoteSuffix?: string;
}> = ({ source, dateLabel, quotePrefix, quoteHighlight, quoteSuffix = "" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRING_SNAPPY });
  const swipe = interpolate(frame, [16, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 1760,
        padding: "56px 64px",
        background: V9_PAPER,
        borderRadius: 28,
        borderTop: `14px solid ${V9_RED}`,
        boxShadow: "0 42px 100px rgba(0,0,0,0.88)",
        transform: `translateY(${interpolate(enter, [0, 1], [60, 0])}px) scale(${interpolate(enter, [0, 1], [0.95, 1])})`,
        opacity: enter,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "3px solid rgba(9,9,13,0.16)",
          paddingBottom: 22,
          marginBottom: 34,
        }}
      >
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 40,
            fontWeight: 900,
            color: V9_RED,
            letterSpacing: 2.5,
          }}
        >
          {source}
        </span>
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 36,
            fontWeight: 800,
            color: "#3F3F46",
            letterSpacing: 2,
          }}
        >
          {dateLabel}
        </span>
      </div>

      <div
        style={{
          fontFamily: JAKARTA_FONT,
          fontSize: 78,
          fontWeight: 900,
          lineHeight: 1.24,
          color: "#09090D",
        }}
      >
        “{quotePrefix}
        <span
          style={{
            position: "relative",
            display: "inline-block",
            padding: "2px 14px",
            margin: "0 6px",
            background: `linear-gradient(90deg, ${V9_RED} ${swipe * 100}%, rgba(220,20,36,0.12) ${swipe * 100}%)`,
            color: swipe > 0.35 ? "#FFFFFF" : "#09090D",
            borderRadius: 8,
          }}
        >
          {quoteHighlight}
        </span>
        {quoteSuffix}”
      </div>
    </div>
  );
};

/**
 * Clean Center-Zone Coalition Crisis Timeline Tracker (generous legible height, zero skinny bars).
 */
export const CoalitionTimelineTracker: React.FC<{
  readonly activeIndex: 0 | 1 | 2 | 3;
}> = ({ activeIndex }) => {
  const steps = [
    { date: "OCT 27", label: "53 SEATS" },
    { date: "NOV 8", label: "MANDATE" },
    { date: "DEC 6", label: "DEAL" },
    { date: "DEC 10", label: "58–50" },
  ];
  return (
    <div
      style={{
        width: 1760,
        padding: "28px 46px",
        background: "rgba(9, 9, 13, 0.94)",
        border: "3px solid rgba(255,255,255,0.22)",
        borderRadius: 24,
        boxShadow: "0 24px 60px rgba(0,0,0,0.75)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20,
      }}
    >
      {steps.map((st, idx) => {
        const done = idx < activeIndex;
        const curr = idx === activeIndex;
        return (
          <div
            key={st.date}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "14px 12px",
              borderRadius: 16,
              background: curr
                ? V9_RED
                : done
                  ? "rgba(220,20,36,0.22)"
                  : "rgba(255,255,255,0.06)",
              border: curr
                ? "3px solid #FFFFFF"
                : "2px solid rgba(255,255,255,0.14)",
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 38,
                fontWeight: 900,
                color: "#FFFFFF",
                letterSpacing: 1.5,
              }}
            >
              {st.date}
            </span>
            <span
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 34,
                fontWeight: 800,
                color: curr ? "#FFFFFF" : "rgba(255,255,255,0.72)",
                marginTop: 4,
              }}
            >
              {st.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

/**
 * Delayed spring-slam slanted stamp banner matching Video-40191's high-impact verdict stamps.
 */
export const Video11StampBanner: React.FC<{
  readonly text: string;
  readonly delay?: number;
  readonly tiltDeg?: number;
  readonly fontSize?: number;
  readonly bg?: string;
  readonly textColor?: string;
  readonly borderColor?: string;
}> = ({
  text,
  delay = 0,
  tiltDeg = -5,
  fontSize = 84,
  bg = V9_RED,
  textColor = "#FFFFFF",
  borderColor = "#FFFFFF",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < delay) return null;
  const slam = spring({
    frame: frame - delay,
    fps,
    config: SPRING_BOUNCY,
  });
  return (
    <div
      style={{
        display: "inline-block",
        padding: `${Math.round(fontSize * 0.22)}px ${Math.round(fontSize * 0.56)}px`,
        background: bg,
        border: `6px solid ${borderColor}`,
        borderRadius: 16,
        fontFamily: JAKARTA_FONT,
        fontSize,
        fontWeight: 900,
        letterSpacing: 3,
        color: textColor,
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

// Video 11 power words emphasized in crimson/black highlight blocks
const V11_HOT_WORDS = new Set([
  "netanyahu", "out", "19", "years", "longest", "wars,", "corruption", "trials,",
  "five", "58-to-50", "58", "50", "ended", "majority.", "no", "spin.", "facts.",
  "october", "27th,", "nine", "53—eight", "61-seat", "november", "8th,", "isaac",
  "herzog", "28-day", "gadi", "eisenkot", "eisenkot—a", "killed", "gaza.",
  "fail.", "cracked.", "six", "defected", "naftali", "bennett’s", "yashar", "27",
  "united", "torah", "judaism,", "broke", "ranks", "deal", "december", "6th,",
  "midnight", "deadline,", "10th,", "oust", "survive", "arab", "15th", "prime",
  "minority", "more", "yes", "ra'am", "joint", "list", "abstaining.", "rivals",
  "avigdor", "liberman", "defense", "yair", "lapid", "foreign", "10", "women—an",
  "record—and", "liran", "avisar", "ben-horin", "first", "female", "finance",
  "opposition—and", "sunday.", "send", "never", "leave", "power.",
]);

/**
 * Video-40191 signature Top-Zone Kinetic Subtitles (`top: 560px`), IG-safe and bold (`106px`),
 * flipping active highlight box color cleanly during vibrant crimson scenes.
 */
export const Video11TopCaptions: React.FC<{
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
        left: 130,
        right: 130,
        top: 560,
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          gap: "16px 32px",
          alignItems: "center",
          fontFamily: JAKARTA_FONT,
          fontSize: 106,
          fontWeight: 900,
          lineHeight: 1.14,
          letterSpacing: -0.6,
          padding: "22px 34px",
          borderRadius: 24,
          background: isCrimsonBg
            ? "rgba(7, 7, 9, 0.36)"
            : "rgba(7, 7, 9, 0.62)",
          borderLeft: `9px solid ${isCrimsonBg ? "#FFFFFF" : V9_RED}`,
          boxShadow: "0 20px 52px rgba(0,0,0,0.58)",
        }}
      >
        {activeChunk.words.map((w, idx) => {
          const text = w.text.trim();
          const spoken = timeMs >= w.startMs;
          const isCurrent = timeMs >= w.startMs && timeMs <= w.endMs;
          const cleanLower = text.toLowerCase();
          const isHot = V11_HOT_WORDS.has(cleanLower);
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
                ? "#09090D"
                : V9_RED
              : "transparent";

          return (
            <span
              key={`${w.startMs}-${idx}`}
              style={{
                display: "inline-block",
                padding: boxBg !== "transparent" ? "6px 24px 10px" : "6px 6px",
                background: boxBg,
                color: spoken
                  ? isCurrent && !isHot
                    ? "#FFE4E6"
                    : "#FFFFFF"
                  : "rgba(255,255,255,0.42)",
                transform: `${
                  spoken
                    ? `scale(${interpolate(pop, [0, 0.45, 1], [1.0, 1.07, 1.0])})`
                    : "scale(1)"
                } ${boxBg !== "transparent" ? "skewX(-4deg)" : ""}`,
                textShadow: "0 6px 20px rgba(0,0,0,0.85)",
                boxShadow:
                  boxBg !== "transparent"
                    ? "0 10px 28px rgba(0,0,0,0.52)"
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
