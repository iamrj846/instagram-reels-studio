import React, { useMemo } from "react";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { SPRING_SNAPPY } from "../../components/Motion";

/**
 * Full-bleed atmospheric photo backdrop for 4K dark-mode reels with continuous micro-camera drift.
 * Top 34% fades cleanly into pure #000000 so top-zone WordCaptions stay high contrast.
 */
export const Video8PhotoBackdrop: React.FC<{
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
  opacity = 0.54,
  startScale = 1.03,
  endScale = 1.13,
  durationFrames = 300,
  panX = 0,
  panY = 0,
  tintOverlay = "linear-gradient(180deg, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.44) 28%, rgba(0,0,0,0.20) 56%, rgba(0,0,0,0.86) 100%)",
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(t, [0, 1], [startScale, endScale]);
  const dx = interpolate(t, [0, 1], [0, panX]);
  const dy = interpolate(t, [0, 1], [0, panY]);

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      <Img
        src={staticFile(assetPath)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity,
          transform: `scale(${scale}) translate(${dx}px, ${dy}px)`,
        }}
      />
      <AbsoluteFill style={{ background: tintOverlay }} />
    </AbsoluteFill>
  );
};

/**
 * Gentle floating gold/cyan dust particles + subtle ambient spotlight glow so pitch-black frames stay alive.
 */
export const Video8AmbientParticles: React.FC<{
  readonly color?: string;
  readonly count?: number;
}> = ({ color = "#F59E0B", count = 28 }) => {
  const frame = useCurrentFrame();
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: ((i * 197 + 67) % 1920) + 120,
        yBase: ((i * 313 + 109) % 3200) + 320,
        size: 4 + (i % 5) * 2.2,
        speed: 0.55 + (i % 6) * 0.2,
        drift: 18 + (i % 4) * 10,
        phase: i * 0.72,
        opacity: 0.18 + (i % 4) * 0.11,
      })),
    [count],
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {particles.map((p, idx) => {
        const y = p.yBase - frame * p.speed;
        const x = p.x + Math.sin(frame * 0.036 + p.phase) * p.drift;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: x,
              top: ((y % 3600) + 3600) % 3600,
              width: p.size,
              height: p.size,
              borderRadius: 999,
              background: color,
              opacity: p.opacity,
              boxShadow: `0 0 ${p.size * 3.5}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Fast Whip-Pan + Motion-Blur entrance wrapper modeled on Video-56798.MP4 / HyperFrames motion rules.
 * Guarantees crisp directional momentum (translateX + blur smear settling smoothly in 10 frames) + continuous subtle drift.
 */
export const WhipBeatStage: React.FC<{
  readonly startFrame: number;
  readonly direction?: "right" | "left" | "up";
  readonly children: React.ReactNode;
}> = ({ startFrame, direction = "right", children }) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - startFrame);
  const whip = interpolate(local, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - whip, 3);
  const blurPx = interpolate(whip, [0, 0.45, 1], [14, 5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const offset =
    direction === "up"
      ? { x: 0, y: interpolate(eased, [0, 1], [160, 0]) }
      : {
          x: interpolate(
            eased,
            [0, 1],
            [direction === "right" ? 320 : -320, 0],
          ),
          y: 0,
        };
  const driftScale = interpolate(local, [0, 240], [1.0, 1.032], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        opacity: interpolate(whip, [0, 0.35], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `translate(${offset.x}px, ${offset.y}px) scale(${driftScale})`,
        filter: blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
};

export type TimelineMilestone = {
  readonly id: string;
  readonly tag: string;
  readonly subtag: string;
  readonly accent: string;
};

/**
 * Signature horizontal glowing timeline rail modeled directly after Video-56798.MP4.
 * Past nodes slide smoothly left & dim into historical context while the active node blooms bright
 * with a glowing vertical laser stem connecting to the Main Stage hero above.
 */
export const SlidingTimelineRail: React.FC<{
  readonly milestones: readonly TimelineMilestone[];
  readonly activeIndex: number;
  readonly showStem?: boolean;
}> = ({ milestones, activeIndex, showStem = true }) => {
  const frame = useCurrentFrame();
  const spacing = 540;
  const railCenterX = 1080;
  const activeColor =
    milestones[Math.min(milestones.length - 1, Math.max(0, Math.round(activeIndex)))]
      ?.accent ?? "#38BDF8";
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.2);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 1790,
        height: 210,
        pointerEvents: "none",
      }}
    >
      {showStem && (
        <div
          style={{
            position: "absolute",
            left: railCenterX - 3,
            bottom: 152,
            width: 6,
            height: 155,
            borderRadius: 3,
            background: `linear-gradient(180deg, transparent 0%, ${activeColor} 55%, #FFFFFF 100%)`,
            boxShadow: `0 0 24px ${activeColor}`,
            opacity: 0.92,
          }}
        />
      )}

      <div
        style={{
          position: "absolute",
          left: 160,
          right: 160,
          top: 76,
          height: 3,
          background: `linear-gradient(90deg, rgba(255,255,255,0.04) 0%, ${activeColor}88 50%, rgba(255,255,255,0.04) 100%)`,
        }}
      />

      {milestones.map((m, idx) => {
        const delta = idx - activeIndex;
        const x = railCenterX + delta * spacing;
        const dist = Math.abs(delta);
        const isCurrent = dist < 0.45;
        const scale = interpolate(dist, [0, 1, 2], [1, 0.78, 0.65], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const opacity = interpolate(dist, [0, 1.1, 2.2], [1, 0.48, 0.14], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        if (x < 90 || x > 2070) return null;

        return (
          <div
            key={m.id}
            style={{
              position: "absolute",
              left: x,
              top: 78,
              transform: `translate(-50%, -50%) scale(${scale})`,
              opacity,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {isCurrent && (
              <div
                style={{
                  position: "absolute",
                  top: -36 + pulse * -4,
                  width: 82 + pulse * 14,
                  height: 82 + pulse * 14,
                  borderRadius: 999,
                  background: `radial-gradient(circle, ${m.accent}88 0%, transparent 72%)`,
                }}
              />
            )}
            <div
              style={{
                width: isCurrent ? 34 : 22,
                height: isCurrent ? 34 : 22,
                borderRadius: 999,
                background: isCurrent ? "#FFFFFF" : "#334155",
                border: `4px solid ${m.accent}`,
                boxShadow: isCurrent ? `0 0 28px ${m.accent}` : "none",
              }}
            />
            <div
              style={{
                marginTop: 18,
                fontFamily: MONO_FONT,
                fontSize: 48,
                fontWeight: 900,
                color: isCurrent ? "#FFFFFF" : "#94A3B8",
                letterSpacing: 2,
                whiteSpace: "nowrap",
              }}
            >
              {m.tag}
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 36,
                fontWeight: 700,
                color: m.accent,
                whiteSpace: "nowrap",
                marginTop: 2,
              }}
            >
              {m.subtag}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// High-detail jagged/spiky multi-peak Gold Price Timeline Curve modeled directly on the attached reference image!
// ViewBox 1820 x 430 (x: 40..1768, y: 44..338; baseline at 336, axis at 372, labels at 418)
type ChartSegment = {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly d: string;
  readonly color: string;
  readonly isUp: boolean;
};

const FULL_TIMELINE_SEGMENTS: readonly ChartSegment[] = [
  // Seg 1: Peak rally (spiky ascent from ₹1.52L to ₹1.80L peak)
  {
    startFrame: 468,
    endFrame: 710,
    d: "M 40 218 L 74 176 L 100 198 L 134 118 L 164 134 L 198 76 L 228 96 L 254 52 L 275 56",
    color: "#34D399",
    isUp: true,
  },
  // Seg 2: Sept Kevin Warsh hike -> choppy downward break
  {
    startFrame: 710,
    endFrame: 905,
    d: "M 275 56 L 310 112 L 340 88 L 378 148 L 412 126 L 452 178 L 486 154 L 516 196 L 540 182",
    color: "#FF453A",
    isUp: false,
  },
  // Seg 3: Oct US Bond Yield & USD surge -> volatile outflow drops
  {
    startFrame: 905,
    endFrame: 1074,
    d: "M 540 182 L 578 232 L 614 204 L 654 258 L 692 234 L 732 284 L 768 256 L 802 296 L 825 282",
    color: "#FF453A",
    isUp: false,
  },
  // Seg 4: Nov AI stocks crash -> liquidations plunge -38% to ₹1.28L trough
  {
    startFrame: 1074,
    endFrame: 1480,
    d: "M 825 282 L 862 318 L 896 292 L 938 334 L 972 308 L 1014 342 L 1046 322 L 1075 336",
    color: "#FF3B30",
    isUp: false,
  },
  // Seg 5: 12:30 AM Fed rate hike + 2 hikes warning -> sharp intraday shakeout
  {
    startFrame: 1500,
    endFrame: 1765,
    d: "M 1075 336 L 1110 318 L 1146 340 L 1184 316 L 1222 346 L 1260 332 L 1295 344",
    color: "#FF3B30",
    isUp: false,
  },
  // Seg 6: 1:00 AM Twist -> 2:45 AM +2% ROCKET V-spike
  {
    startFrame: 1765,
    endFrame: 2070,
    d: "M 1295 344 L 1328 312 L 1356 324 L 1394 268 L 1428 282 L 1468 222 L 1502 238 L 1545 196",
    color: "#34D399",
    isUp: true,
  },
  // Seg 7: 9:00 AM India MCX open + China 25mo & wedding support -> stabilizes ₹1,30,000
  {
    startFrame: 2070,
    endFrame: 2855,
    d: "M 1545 196 L 1578 218 L 1612 198 L 1648 214 L 1684 190 L 1720 200 L 1768 180",
    color: "#34D399",
    isUp: true,
  },
];

/**
 * Dedicated Running Gold Price Timeline Chart Zone (`y: 2020px – 2710px`)
 * High-volatility multi-segment green/red glowing spline with jagged peaks, faint volume bars,
 * dashed horizontal baseline, pulsing live tip via @remotion/paths, and large MCX price counter.
 */
export const RunningGoldPriceChart: React.FC = () => {
  const frame = useCurrentFrame(); // Global composition frame (0..2868)
  const { fps } = useVideoConfig();

  const dockEnter = spring({
    frame: frame - 462,
    fps,
    config: SPRING_SNAPPY,
  });

  if (frame < 462) return null;

  const dockOpacity = interpolate(dockEnter, [0, 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dockY = interpolate(dockEnter, [0, 1], [65, 0]);

  let priceStr = "₹1,80,000";
  let dateLabel = "PEAK • 2026";
  let deltaTag = "YEAR HIGH";
  let deltaColor = "#34D399";

  if (frame < 714) {
    priceStr = "₹1,80,000";
    dateLabel = "PEAK • 2026";
    deltaTag = "ALL-TIME HIGH";
    deltaColor = "#34D399";
  } else if (frame < 909) {
    const p = Math.round(
      interpolate(frame, [714, 909], [180000, 162000], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    priceStr = `₹${p.toLocaleString("en-IN")}`;
    dateLabel = "SEPT 2026";
    deltaTag = "FED RATE HIKE";
    deltaColor = "#FF453A";
  } else if (frame < 1074) {
    const p = Math.round(
      interpolate(frame, [909, 1074], [162000, 144000], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    priceStr = `₹${p.toLocaleString("en-IN")}`;
    dateLabel = "OCT 2026";
    deltaTag = "YIELD SURGE ↓";
    deltaColor = "#FF453A";
  } else if (frame < 1500) {
    const p = Math.round(
      interpolate(frame, [1074, 1450], [144000, 128000], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    priceStr = `₹${p.toLocaleString("en-IN")}`;
    dateLabel = "NOV 2026";
    deltaTag = "-38% FROM PEAK";
    deltaColor = "#FF3B30";
  } else if (frame < 1765) {
    const p = Math.round(
      interpolate(frame, [1500, 1740], [128000, 127200], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    priceStr = `₹${p.toLocaleString("en-IN")}`;
    dateLabel = "12:30 AM IST";
    deltaTag = "RATE HIKE DIP";
    deltaColor = "#FF3B30";
  } else if (frame < 2070) {
    const p = Math.round(
      interpolate(frame, [1765, 2030], [127200, 129800], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    priceStr = `₹${p.toLocaleString("en-IN")}`;
    dateLabel = frame < 1910 ? "01:00 AM IST" : "02:45 AM IST";
    deltaTag = "+2% ROCKET ↑";
    deltaColor = "#34D399";
  } else {
    const p = Math.round(
      interpolate(frame, [2070, 2240], [129800, 130000], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    priceStr = `₹${p.toLocaleString("en-IN")}`;
    dateLabel = frame < 2260 ? "09:00 AM MCX" : "SUPPORT FLOOR";
    deltaTag = frame < 2360 ? "STABILIZED" : "CHINA + WEDDING FLOOR";
    deltaColor = "#34D399";
  }

  let tipX = 40;
  let tipY = 218;
  let tipColor = "#34D399";
  for (const seg of FULL_TIMELINE_SEGMENTS) {
    if (frame >= seg.startFrame) {
      const segProgress = interpolate(
        frame,
        [seg.startFrame, seg.endFrame],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      );
      const len = getLength(seg.d);
      const pt = getPointAtLength(seg.d, len * segProgress);
      if (pt) {
        tipX = pt.x;
        tipY = pt.y;
      }
      tipColor = seg.color;
    }
  }

  const pulseScale = 1 + 0.28 * Math.sin(frame * 0.28);

  const axisTicks = [
    { x: 275, label: "PEAK", activeAt: 468 },
    { x: 540, label: "SEPT", activeAt: 714 },
    { x: 825, label: "OCT", activeAt: 909 },
    { x: 1075, label: "NOV", activeAt: 1074 },
    { x: 1295, label: "12:30AM", activeAt: 1500 },
    { x: 1545, label: "2:45AM", activeAt: 1765 },
    { x: 1755, label: "9AM", activeAt: 2070 },
  ];

  // Volume pulse bars below chart
  const volBars = Array.from({ length: 34 }, (_, idx) => {
    const bx = 55 + idx * 51;
    const active = bx <= tipX;
    const h = 14 + ((idx * 37) % 34) + (idx === 20 || idx === 29 ? 20 : 0);
    const col = idx < 5 || idx > 24 ? "#34D399" : "#FF3B30";
    return { bx, h, col, active };
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 160,
        right: 160,
        top: 2020,
        height: 690,
        opacity: dockOpacity,
        transform: `translateY(${dockY}px)`,
        borderRadius: 36,
        background:
          "linear-gradient(180deg, rgba(8, 10, 15, 0.94) 0%, rgba(2, 3, 5, 0.96) 100%)",
        border: "1.8px solid rgba(255, 255, 255, 0.14)",
        boxShadow: "0 -12px 60px rgba(0,0,0,0.85), 0 22px 70px rgba(0,0,0,0.9)",
        padding: "32px 46px 28px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          zIndex: 2,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 999,
                background: tipColor,
                boxShadow: `0 0 18px ${tipColor}`,
              }}
            />
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 38,
                fontWeight: 900,
                color: "#CBD5E1",
                letterSpacing: 3,
              }}
            >
              LIVE GOLD PRICE TIMELINE • MCX 10G
            </span>
          </div>
          <div
            style={{
              fontFamily: MONO_FONT,
              fontSize: 42,
              fontWeight: 900,
              color: deltaColor,
              letterSpacing: 2,
            }}
          >
            {deltaTag}
          </div>
        </div>

        <div style={{ textAlign: "right" }}>
          <div
            style={{
              fontFamily: MONO_FONT,
              fontSize: 40,
              fontWeight: 800,
              color: "#94A3B8",
              letterSpacing: 3,
            }}
          >
            {dateLabel}
          </div>
          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 94,
              fontWeight: 900,
              color: deltaColor,
              lineHeight: 0.98,
              fontVariantNumeric: "tabular-nums",
              textShadow: `0 0 36px ${deltaColor}55`,
            }}
          >
            {priceStr}
          </div>
        </div>
      </div>

      <div style={{ position: "relative", width: "100%", height: 425 }}>
        <svg
          width={1748}
          height={425}
          viewBox="0 0 1820 430"
          style={{ width: "100%", height: "100%", overflow: "visible" }}
        >
          <defs>
            <filter id="neonGlow" x="-15%" y="-25%" width="130%" height="150%">
              <feGaussianBlur stdDeviation="6.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle vertical volume bars right above axis */}
          {volBars.map((vb) => (
            <rect
              key={vb.bx}
              x={vb.bx}
              y={370 - vb.h}
              width={16}
              height={vb.h}
              rx={4}
              fill={vb.col}
              opacity={vb.active ? 0.22 : 0.04}
            />
          ))}

          {/* Dashed Horizontal Baseline */}
          <line
            x1={40}
            y1={336}
            x2={1775}
            y2={336}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={3}
            strokeDasharray="12 12"
          />

          {frame >= 2360 && (
            <line
              x1={1480}
              y1={212}
              x2={1785}
              y2={212}
              stroke="#34D399"
              strokeWidth={4}
              strokeDasharray="10 10"
              opacity={interpolate(frame, [2360, 2395], [0, 0.85], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />
          )}

          {/* Bottom Axis Baseline */}
          <line
            x1={40}
            y1={372}
            x2={1780}
            y2={372}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={2.5}
          />

          {/* Spiky Multi-Color Neon Price Line via @remotion/paths */}
          {FULL_TIMELINE_SEGMENTS.map((seg, i) => {
            if (frame < seg.startFrame) return null;
            const prog = interpolate(
              frame,
              [seg.startFrame, seg.endFrame],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const evolved = evolvePath(prog, seg.d);
            return (
              <path
                key={i}
                d={seg.d}
                fill="none"
                stroke={seg.color}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={evolved.strokeDasharray}
                strokeDashoffset={evolved.strokeDashoffset}
                filter="url(#neonGlow)"
              />
            );
          })}

          {frame >= 1280 && (
            <g>
              <circle cx={1075} cy={336} r={10} fill="#FF3B30" stroke="#FFFFFF" strokeWidth={3} />
              <text
                x={1075}
                y={294}
                textAnchor="middle"
                fill="#FCA5A5"
                fontFamily={MONO_FONT}
                fontSize={36}
                fontWeight={900}
              >
                -38% (₹1.28L)
              </text>
            </g>
          )}
          {frame >= 2004 && (
            <g>
              <circle cx={1545} cy={196} r={10} fill="#34D399" stroke="#FFFFFF" strokeWidth={3} />
              <text
                x={1510}
                y={152}
                textAnchor="middle"
                fill="#6EE7B7"
                fontFamily={MONO_FONT}
                fontSize={36}
                fontWeight={900}
              >
                +2% ROCKET
              </text>
            </g>
          )}

          {/* Live Pulsing Beacon Tip */}
          <circle cx={tipX} cy={tipY} r={24 * pulseScale} fill={tipColor} opacity={0.34} />
          <circle cx={tipX} cy={tipY} r={11} fill="#FFFFFF" stroke={tipColor} strokeWidth={5} />

          {axisTicks.map((t) => {
            const passed = frame >= t.activeAt;
            return (
              <g key={t.label}>
                <line
                  x1={t.x}
                  y1={372}
                  x2={t.x}
                  y2={384}
                  stroke={passed ? "#94A3B8" : "rgba(255,255,255,0.22)"}
                  strokeWidth={2.5}
                />
                <text
                  x={t.x}
                  y={418}
                  textAnchor="middle"
                  fill={passed ? "#E2E8F0" : "#475569"}
                  fontFamily={MONO_FONT}
                  fontSize={34}
                  fontWeight={800}
                >
                  {t.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
