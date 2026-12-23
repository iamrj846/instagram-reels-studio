import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ArticleScreenshot } from "../../components/ArticleScreenshot";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import {
  Video7AmbientParticles,
  Video7PhotoBackdrop,
} from "./Video7Visuals";

/**
 * Scene 5 (1882 -> 2568f): DreamFolks Monopoly & -84% Crash.
 * Center-Zone locked (paddingTop: 940, paddingBottom: 1080, paddingHorizontal: 220),
 * zero toy 3D models, instant entrances, Mint news clipping + bypass arc -> -84% plunge.
 */
export const Scene5DreamFolksCrash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bypassStart = 335;
  const snipFrame = 418;
  const crashChartStart = 485;
  const crashSlamFrame = 612;

  const isPhase3 = frame >= crashChartStart;

  const heroEnter = spring({
    frame,
    fps,
    config: SPRING_SNAPPY,
  });

  const shareSweep = interpolate(frame, [0, 95], [0, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const revenueCount = Math.round(
    interpolate(frame, [20, 175], [0, 1292], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const bypassProgress = interpolate(
    frame,
    [bypassStart, snipFrame + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const dropY = interpolate(frame, [snipFrame, snipFrame + 28], [0, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dropOpacity = interpolate(frame, [snipFrame + 6, snipFrame + 28], [1, 0.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dropRotate = interpolate(frame, [snipFrame, snipFrame + 28], [0, 11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const crashSlamScale = spring({
    frame: frame - crashSlamFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  const shakeActive = frame >= crashSlamFrame && frame <= crashSlamFrame + 7;
  const shakeX = shakeActive ? Math.sin(frame * 2.9) * 18 : 0;

  const r = 112;
  const circ = 2 * Math.PI * r;

  const candles = [
    { x: 140, yTop: 90, h: 95, wickH: 155, down: false },
    { x: 295, yTop: 65, h: 105, wickH: 155, down: false },
    { x: 450, yTop: 120, h: 140, wickH: 205, down: true },
    { x: 605, yTop: 225, h: 165, wickH: 230, down: true },
    { x: 760, yTop: 350, h: 190, wickH: 260, down: true },
    { x: 915, yTop: 485, h: 215, wickH: 290, down: true },
    { x: 1070, yTop: 625, h: 235, wickH: 310, down: true },
    { x: 1225, yTop: 770, h: 255, wickH: 335, down: true },
    { x: 1380, yTop: 910, h: 265, wickH: 350, down: true },
  ];

  const chartReveal = interpolate(
    frame,
    [crashChartStart, crashChartStart + 42],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.pureBlack,
        overflow: "hidden",
        transform: `translateX(${shakeX}px)`,
      }}
    >
      <Video7PhotoBackdrop
        assetPath="images/video7/s4-01-trading-crash-dark.jpg"
        opacity={isPhase3 ? 0.6 : 0.56}
        startScale={1.06}
        endScale={1.15}
        durationFrames={686}
        tintOverlay={
          isPhase3
            ? "linear-gradient(180deg, rgba(6,6,8,0.84) 0%, rgba(45,6,6,0.34) 50%, rgba(6,6,8,0.88) 100%)"
            : "linear-gradient(180deg, rgba(6,6,8,0.86) 0%, rgba(28,18,6,0.34) 50%, rgba(6,6,8,0.88) 100%)"
        }
      />

      <Video7AmbientParticles
        color={isPhase3 ? "#FF3B30" : "#F59E0B"}
        count={24}
      />

      {!isPhase3 ? (
        <AbsoluteFill
          style={{
            paddingTop: 940,
            paddingBottom: 1080,
            paddingLeft: 220,
            paddingRight: 220,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Verified Press Clipping at top of Center Zone */}
          <div style={{ width: "100%", maxWidth: 1640 }}>
            <ArticleScreenshot
              outletName="MINT BUSINESS"
              outletInitials="M"
              outletColor="#EA580C"
              dateLabel="SEPT 2025 • AVIATION"
              headlinePrefix="Adani & GMR go direct as "
              highlightedPhrase="DreamFolks loses 95% domestic lounge access"
              leadSnippet="Banks bypass aggregator middleman after terminal operators terminate contracts."
              highlightColor="rgba(245, 158, 11, 0.34)"
              sparklinePath="M 0 10 L 42 12 L 85 18 L 128 32 L 170 46 L 214 58 L 260 64"
              sparklineColor="#FF3B30"
              scaleFactor={1.72}
              instant
              focusMode
            />
          </div>

          {/* Center Hero Metrics: 95% Monopoly Ring + ₹1,292 Cr Peak */}
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 64,
              padding: "36px 56px",
              borderRadius: 44,
              background: "rgba(10, 12, 18, 0.78)",
              border: "2.5px solid rgba(245, 158, 11, 0.45)",
              boxShadow: "0 24px 70px rgba(0, 0, 0, 0.78)",
              transform: `scale(${interpolate(heroEnter, [0, 1], [0.95, 1])})`,
            }}
          >
            {/* 95% Gauge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 36,
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: 260,
                  height: 260,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width={260} height={260} style={{ transform: "rotate(-90deg)" }}>
                  <circle
                    cx={130}
                    cy={130}
                    r={r}
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth={22}
                  />
                  <circle
                    cx={130}
                    cy={130}
                    r={r}
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth={22}
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    strokeDashoffset={circ * (1 - shareSweep)}
                  />
                </svg>
                <div
                  style={{
                    position: "absolute",
                    fontFamily: MONO_FONT,
                    fontSize: 82,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  {Math.round(shareSweep * 100)}%
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 800,
                    color: "#FBBF24",
                    letterSpacing: 3,
                  }}
                >
                  LOUNGE SHARE
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 56,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  MONOPOLY
                </div>
              </div>
            </div>

            <div
              style={{
                width: 3,
                height: 190,
                background: "rgba(255,255,255,0.14)",
              }}
            />

            {/* ₹1,292 Cr */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 48,
                  fontWeight: 800,
                  color: "#CBD5E1",
                  letterSpacing: 3,
                }}
              >
                ANNUAL REVENUE
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 132,
                  fontWeight: 900,
                  color: "#FBBF24",
                  lineHeight: 1.02,
                  fontVariantNumeric: "tabular-nums",
                  textShadow: "0 0 42px rgba(245, 158, 11, 0.35)",
                }}
              >
                ₹{revenueCount.toLocaleString("en-IN")} Cr
              </div>
            </div>
          </div>

          {/* Interactive Middleman Bypass Flow cleanly inside 220px margins */}
          <div
            style={{
              width: "100%",
              position: "relative",
              height: 410,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Cyan direct bypass curve above middleman */}
            <svg
              width={1720}
              height={220}
              viewBox="0 0 1720 220"
              style={{
                position: "absolute",
                top: -54,
                left: 0,
                overflow: "visible",
                pointerEvents: "none",
              }}
            >
              <path
                d="M 210 155 Q 860 -55 1510 155"
                fill="none"
                stroke="#38BDF8"
                strokeWidth={11}
                strokeDasharray="1700"
                strokeDashoffset={1700 * (1 - bypassProgress)}
                strokeLinecap="round"
              />
              {bypassProgress > 0.25 && (
                <text
                  x={860}
                  y={28}
                  textAnchor="middle"
                  fill="#38BDF8"
                  fontFamily={MONO_FONT}
                  fontSize={48}
                  fontWeight={900}
                  letterSpacing={4}
                >
                  DIRECT TIE-UP • MIDDLEMAN BYPASSED
                </text>
              )}
            </svg>

            {/* BANKS */}
            <div
              style={{
                width: 410,
                padding: "38px 32px",
                borderRadius: 34,
                background: "#0B111E",
                border: "3px solid rgba(56, 189, 248, 0.65)",
                textAlign: "center",
                boxShadow: "0 18px 46px rgba(0,0,0,0.7)",
              }}
            >
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 64,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                BANKS
              </div>
            </div>

            {/* Center arrow left */}
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 78,
                fontWeight: 900,
                color: frame >= snipFrame ? "#FF3B30" : "#F59E0B",
              }}
            >
              {frame >= snipFrame ? "✂" : "→"}
            </div>

            {/* DREAMFOLKS middleman drops on snip */}
            <div
              style={{
                width: 490,
                padding: "36px 32px",
                borderRadius: 34,
                background: frame >= snipFrame ? "rgba(69, 10, 10, 0.72)" : "rgba(38, 22, 6, 0.84)",
                border: `3.5px solid ${frame >= snipFrame ? "#FF3B30" : "#F59E0B"}`,
                textAlign: "center",
                opacity: dropOpacity,
                transform: `translateY(${dropY}px) rotate(${dropRotate}deg)`,
                boxShadow: "0 20px 56px rgba(0,0,0,0.75)",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 48,
                  fontWeight: 800,
                  color: frame >= snipFrame ? "#FCA5A5" : "#FCD34D",
                }}
              >
                {frame >= snipFrame ? "CONTRACT CUT" : "MIDDLEMAN"}
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 62,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  marginTop: 6,
                }}
              >
                DREAMFOLKS
              </div>
            </div>

            {/* Center arrow right */}
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 78,
                fontWeight: 900,
                color: frame >= snipFrame ? "#FF3B30" : "#38BDF8",
              }}
            >
              {frame >= snipFrame ? "✕" : "→"}
            </div>

            {/* AIRPORTS */}
            <div
              style={{
                width: 410,
                padding: "38px 32px",
                borderRadius: 34,
                background: "#0B111E",
                border: "3px solid rgba(56, 189, 248, 0.65)",
                textAlign: "center",
                boxShadow: "0 18px 46px rgba(0,0,0,0.7)",
              }}
            >
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 64,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                AIRPORTS
              </div>
            </div>
          </div>
        </AbsoluteFill>
      ) : (
        /* PHASE 3: Crisp Full Center-Zone Stock Plunge + -84% Crash */
        <AbsoluteFill
          style={{
            paddingTop: 940,
            paddingBottom: 1080,
            paddingLeft: 220,
            paddingRight: 220,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Header Row */}
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 52,
                fontWeight: 900,
                color: "#FCA5A5",
                letterSpacing: 4,
              }}
            >
              NSE: DREAMFOLKS • STOCK COLLAPSE
            </div>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 54,
                fontWeight: 900,
                color: "#FF3B30",
              }}
            >
              ₹847 → ₹135
            </div>
          </div>

          {/* Candlesticks SVG Chart strictly inside Center Zone */}
          <div style={{ width: "100%", position: "relative", height: 1120 }}>
            <svg width={1720} height={1120} viewBox="0 0 1720 1120">
              {[220, 460, 700, 940].map((gy) => (
                <line
                  key={gy}
                  x1={60}
                  y1={gy}
                  x2={1660}
                  y2={gy}
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth={2}
                  strokeDasharray="10 10"
                />
              ))}

              {candles.map((c, idx) => {
                const startT = idx * 0.085;
                const localP = interpolate(chartReveal, [startT, startT + 0.16], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const col = c.down ? "#FF3B30" : "#10B981";
                return (
                  <g key={c.x} opacity={localP}>
                    <line
                      x1={c.x}
                      y1={c.yTop - 32}
                      x2={c.x}
                      y2={c.yTop + c.wickH * localP}
                      stroke={col}
                      strokeWidth={9}
                      strokeLinecap="round"
                    />
                    <rect
                      x={c.x - 40}
                      y={c.yTop}
                      width={80}
                      height={Math.max(12, c.h * localP)}
                      rx={14}
                      fill={col}
                    />
                  </g>
                );
              })}

              <path
                d="M 140 120 L 450 230 L 915 580 L 1460 1020"
                fill="none"
                stroke="#FCA5A5"
                strokeWidth={11}
                strokeLinecap="round"
                strokeDasharray="1850"
                strokeDashoffset={1850 * (1 - chartReveal)}
              />
            </svg>

            {/* Giant Crash Overlay Slam in middle-right */}
            <div
              style={{
                position: "absolute",
                right: 20,
                top: 110,
                transform: `scale(${Math.max(0.88, crashSlamScale)})`,
                textAlign: "right",
              }}
            >
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 220,
                  fontWeight: 900,
                  color: "#FF3B30",
                  lineHeight: 0.92,
                  textShadow:
                    "0 14px 54px rgba(255, 59, 48, 0.55), 0 8px 36px rgba(0,0,0,0.9)",
                }}
              >
                -84%
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 64,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: 6,
                  marginTop: 12,
                }}
              >
                MARKET CAP WIPED
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 56,
              fontWeight: 800,
              color: "#E2E8F0",
              textAlign: "center",
            }}
          >
            DOMESTIC AGGREGATOR BUSINESS SHUT DOWN
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
