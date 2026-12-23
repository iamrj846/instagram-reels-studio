import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ArticleScreenshot } from "../../components/ArticleScreenshot";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { SPRING_BOUNCY } from "../../components/Motion";
import {
  SlidingTimelineRail,
  TimelineMilestone,
  Video8AmbientParticles,
  Video8PhotoBackdrop,
  WhipBeatStage,
} from "./Video8Visuals";

const THREE_MONTH_MILESTONES: readonly TimelineMilestone[] = [
  { id: "overview", tag: "90 DAYS", subtag: "3 SHOCKS", accent: "#38BDF8" },
  { id: "sept", tag: "SEPT", subtag: "KEVIN WARSH", accent: "#F59E0B" },
  { id: "oct", tag: "OCT", subtag: "YIELD + USD ↑", accent: "#FF453A" },
  { id: "nov", tag: "NOV", subtag: "AI CRASH", accent: "#FF3B30" },
  { id: "trough", tag: "-38%", subtag: "₹1,28,000 LOW", accent: "#FF3B30" },
];

/**
 * Scene 3 (624 -> 1508f): 3-Month Attack Timeline with continuous whip-pan motion & live dynamics.
 */
export const Scene3ThreeMonthAttack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bSept = 90;
  const bOct = 285;
  const bNov = 450;
  const bNatija = 592;
  const crash38Frame = 661; // global 1285 ("38%")
  const drop128Frame = 812; // global 1436 ("1 lakh 28")

  const phase =
    frame < bSept
      ? 0
      : frame < bOct
        ? 1
        : frame < bNov
          ? 2
          : frame < bNatija
            ? 3
            : 4;

  const timelineIndex =
    frame < bSept
      ? 0
      : frame < bOct
        ? interpolate(frame, [bSept - 8, bSept + 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : frame < bNov
          ? interpolate(frame, [bOct - 8, bOct + 16], [1, 2], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : frame < bNatija
            ? interpolate(frame, [bNov - 8, bNov + 16], [2, 3], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : interpolate(frame, [bNatija - 8, bNatija + 16], [3, 4], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

  const yieldFill = interpolate(frame, [bOct + 6, bOct + 80], [0.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const usdFill = interpolate(frame, [bOct + 24, bOct + 95], [0.15, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const aiDropProgress = interpolate(frame, [bNov + 8, bNov + 85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const crashPct = Math.round(
    interpolate(frame, [crash38Frame - 24, crash38Frame + 6], [0, 38], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const show128 = frame >= drop128Frame;
  const burst128 = spring({
    frame: frame - drop128Frame,
    fps,
    config: SPRING_BOUNCY,
  });

  const outflowDots = [0, 0.25, 0.5, 0.75];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pureBlack, overflow: "hidden" }}>
      <Video8PhotoBackdrop
        assetPath={
          phase === 1
            ? "images/video8/fed-columns-midnight.jpg"
            : "images/video8/gold-bar-obsidian.jpg"
        }
        opacity={0.44}
        startScale={1.03}
        endScale={1.12}
        durationFrames={884}
        tintOverlay={
          phase >= 3
            ? "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(62,8,8,0.44) 45%, rgba(0,0,0,0.94) 100%)"
            : "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(10,14,24,0.42) 45%, rgba(0,0,0,0.94) 100%)"
        }
      />

      <Video8AmbientParticles
        color={phase >= 2 ? "#FF453A" : "#F59E0B"}
        count={26}
      />

      <AbsoluteFill
        style={{
          paddingTop: 880,
          paddingBottom: 2090,
          paddingLeft: 180,
          paddingRight: 180,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* BEAT 3A: Radial Hub-and-Spoke Fan with Staggered Node Blooms */}
        {phase === 0 && (
          <WhipBeatStage startFrame={0} direction="right">
            <div
              style={{
                width: "100%",
                height: 820,
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 84,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  textAlign: "center",
                }}
              >
                3 BIG SHOCKS IN 90 DAYS
              </div>

              <svg
                width={1600}
                height={420}
                viewBox="0 0 1600 420"
                style={{ position: "absolute", top: 150, overflow: "visible" }}
              >
                {[
                  { x: 260, y: 120, col: "#F59E0B", d: 6 },
                  { x: 800, y: 60, col: "#FF453A", d: 18 },
                  { x: 1340, y: 120, col: "#38BDF8", d: 30 },
                ].map((sp, i) => {
                  const spProg = interpolate(frame, [sp.d, sp.d + 20], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  return (
                    <path
                      key={i}
                      d={`M 800 460 Q ${(800 + sp.x) / 2} 220 ${sp.x} ${sp.y}`}
                      fill="none"
                      stroke={sp.col}
                      strokeWidth={6}
                      strokeDasharray="800"
                      strokeDashoffset={800 * (1 - spProg)}
                      opacity={0.85}
                    />
                  );
                })}
              </svg>

              <div
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 32,
                  marginBottom: 150,
                  zIndex: 2,
                }}
              >
                {[
                  { num: "01", title: "SEPT", sub: "FED HIKE", col: "#F59E0B", delay: 8 },
                  { num: "02", title: "OCT", sub: "YIELD + USD ↑", col: "#FF453A", delay: 20 },
                  { num: "03", title: "NOV", sub: "AI CRASH", col: "#38BDF8", delay: 32 },
                ].map((item, idx) => {
                  const cardPop = spring({
                    frame: frame - item.delay,
                    fps,
                    config: SPRING_BOUNCY,
                  });
                  return (
                    <div
                      key={item.num}
                      style={{
                        flex: 1,
                        padding: "40px 28px",
                        borderRadius: 36,
                        background: "rgba(10, 14, 22, 0.92)",
                        border: `3px solid ${item.col}`,
                        textAlign: "center",
                        transform: `translateY(${idx === 1 ? -48 : 0}px) scale(${Math.max(0.75, cardPop)})`,
                        boxShadow: `0 22px 60px ${item.col}33`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: MONO_FONT,
                          fontSize: 44,
                          fontWeight: 900,
                          color: item.col,
                        }}
                      >
                        HIT #{item.num}
                      </div>
                      <div
                        style={{
                          fontFamily: JAKARTA_FONT,
                          fontSize: 80,
                          fontWeight: 900,
                          color: "#FFFFFF",
                          marginTop: 6,
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontFamily: MONO_FONT,
                          fontSize: 46,
                          fontWeight: 800,
                          color: "#E2E8F0",
                          marginTop: 6,
                        }}
                      >
                        {item.sub}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </WhipBeatStage>
        )}

        {/* BEAT 3B: SEPT — Kevin Warsh Portrait + Orbital Halo Rings */}
        {phase === 1 && (
          <WhipBeatStage startFrame={bSept} direction="right">
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 56,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 20,
                  flexShrink: 0,
                  position: "relative",
                }}
              >
                <svg
                  width={540}
                  height={540}
                  viewBox="0 0 540 540"
                  style={{ position: "absolute", top: -35, pointerEvents: "none" }}
                >
                  <circle
                    cx={270}
                    cy={270}
                    r={258}
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth={3}
                    strokeDasharray="28 18"
                    transform={`rotate(${frame * 2.4} 270 270)`}
                    opacity={0.55}
                  />
                </svg>
                <div
                  style={{
                    width: 470,
                    height: 470,
                    borderRadius: 999,
                    border: "7px solid #F59E0B",
                    boxShadow: "0 0 80px rgba(245, 158, 11, 0.48)",
                    overflow: "hidden",
                    background: "#090B10",
                  }}
                >
                  <Img
                    src={staticFile("images/video8/fed-chair-briefing.jpg")}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center top",
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FBBF24",
                    letterSpacing: 3,
                  }}
                >
                  FED CHAIR • KEVIN WARSH
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  padding: "48px 54px",
                  borderRadius: 40,
                  background: "rgba(12, 14, 22, 0.9)",
                  border: "3px solid rgba(245, 158, 11, 0.7)",
                  boxShadow: "0 24px 80px rgba(0,0,0,0.85)",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    padding: "12px 28px",
                    borderRadius: 14,
                    background: "rgba(245, 158, 11, 0.2)",
                    fontFamily: MONO_FONT,
                    fontSize: 44,
                    fontWeight: 900,
                    color: "#FBBF24",
                    letterSpacing: 3,
                  }}
                >
                  SEPTEMBER 2026
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 78,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 1.12,
                    marginTop: 24,
                  }}
                >
                  First Fed Rate Hike in 3 Years ↑
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 800,
                    color: "#FCA5A5",
                    marginTop: 22,
                  }}
                >
                  GOLD STARTS SLIPPING FROM PEAK ↓
                </div>
              </div>
            </div>
          </WhipBeatStage>
        )}

        {/* BEAT 3C: OCT — Bond Yield & Dollar Pillars + Animated Capital Outflow Sparks */}
        {phase === 2 && (
          <WhipBeatStage startFrame={bOct} direction="right">
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 64,
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 64,
                  height: 620,
                  paddingLeft: 20,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 52,
                      fontWeight: 900,
                      color: "#38BDF8",
                      marginBottom: 16,
                    }}
                  >
                    YIELD ↑
                  </div>
                  <div
                    style={{
                      width: 190,
                      height: 440,
                      borderRadius: 26,
                      background: "rgba(255,255,255,0.06)",
                      border: "2.5px solid rgba(56, 189, 248, 0.6)",
                      display: "flex",
                      alignItems: "flex-end",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: `${yieldFill * 100}%`,
                        background: "linear-gradient(180deg, #38BDF8 0%, #0369A1 100%)",
                        boxShadow: "0 0 36px rgba(56, 189, 248, 0.55)",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 48,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      marginTop: 18,
                    }}
                  >
                    US BOND
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 52,
                      fontWeight: 900,
                      color: "#34D399",
                      marginBottom: 16,
                    }}
                  >
                    USD ↑
                  </div>
                  <div
                    style={{
                      width: 190,
                      height: 440,
                      borderRadius: 26,
                      background: "rgba(255,255,255,0.06)",
                      border: "2.5px solid rgba(52, 211, 153, 0.6)",
                      display: "flex",
                      alignItems: "flex-end",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: `${usdFill * 100}%`,
                        background: "linear-gradient(180deg, #34D399 0%, #065F46 100%)",
                        boxShadow: "0 0 36px rgba(52, 211, 153, 0.55)",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 48,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      marginTop: 18,
                    }}
                  >
                    DOLLAR
                  </div>
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  padding: "48px 54px",
                  borderRadius: 40,
                  background: "rgba(42, 10, 12, 0.88)",
                  border: "3px solid #FF453A",
                  boxShadow: "0 24px 80px rgba(255, 69, 58, 0.28)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Flowing Capital Outflow Dots */}
                {outflowDots.map((off, idx) => {
                  const t = ((frame * 0.03 + off) % 1 + 1) % 1;
                  return (
                    <div
                      key={idx}
                      style={{
                        position: "absolute",
                        left: `${10 + t * 80}%`,
                        bottom: 18,
                        width: 16,
                        height: 16,
                        borderRadius: 999,
                        background: "#FF453A",
                        boxShadow: "0 0 18px #FF453A",
                        opacity: Math.sin(t * Math.PI),
                      }}
                    />
                  );
                })}
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FCA5A5",
                    letterSpacing: 3,
                  }}
                >
                  OCTOBER OUTFLOW
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 82,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 1.12,
                    marginTop: 16,
                  }}
                >
                  Capital Pulls Out of Gold
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 800,
                    color: "#FF6B5B",
                    marginTop: 22,
                  }}
                >
                  MONEY CHASES HIGHER YIELDS →
                </div>
              </div>
            </div>
          </WhipBeatStage>
        )}

        {/* BEAT 3D: NOV — AI Tech Crash Candles + Sliding Red Ticker */}
        {phase === 3 && (
          <WhipBeatStage startFrame={bNov} direction="right">
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 56,
              }}
            >
              <div
                style={{
                  width: 680,
                  height: 550,
                  padding: 36,
                  borderRadius: 36,
                  background: "rgba(18, 8, 12, 0.92)",
                  border: "3px solid rgba(255, 59, 48, 0.72)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 44,
                    fontWeight: 900,
                    color: "#FCA5A5",
                  }}
                >
                  AI STOCKS • NOV SELL-OFF
                </div>
                <svg width={600} height={350} viewBox="0 0 600 350">
                  {[
                    { x: 65, y: 20, h: 60 },
                    { x: 165, y: 75, h: 80 },
                    { x: 265, y: 135, h: 90 },
                    { x: 365, y: 190, h: 95 },
                    { x: 465, y: 240, h: 95 },
                  ].map((c, idx) => {
                    const p = interpolate(aiDropProgress, [idx * 0.14, idx * 0.14 + 0.35], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });
                    return (
                      <g key={idx} opacity={p}>
                        <line
                          x1={c.x}
                          y1={c.y - 20}
                          x2={c.x}
                          y2={c.y + c.h + 20}
                          stroke="#FF3B30"
                          strokeWidth={7}
                        />
                        <rect
                          x={c.x - 24}
                          y={c.y}
                          width={48}
                          height={c.h * p}
                          rx={8}
                          fill="#FF3B30"
                        />
                      </g>
                    );
                  })}
                </svg>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                    color: "#FF453A",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                >
                  NASDAQ -7.4% • TECH FUNDS MARGIN CALL
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  padding: "48px 54px",
                  borderRadius: 40,
                  background: "rgba(12, 14, 22, 0.9)",
                  border: "3px solid rgba(245, 158, 11, 0.7)",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FBBF24",
                    letterSpacing: 3,
                  }}
                >
                  NOVEMBER MARGIN CALL
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 80,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 1.12,
                    marginTop: 18,
                  }}
                >
                  Big Funds Sell Gold for Instant Cash
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FF453A",
                    marginTop: 22,
                  }}
                >
                  FORCED LIQUIDATION WAVE ↓
                </div>
              </div>
            </div>
          </WhipBeatStage>
        )}

        {/* BEAT 3E: NATIJA — -38% Crash + ₹1,80,000 -> ₹1,28,000 + Financial Times Clipping */}
        {phase === 4 && (
          <WhipBeatStage startFrame={bNatija} direction="right">
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 36,
              }}
            >
              <div style={{ width: "100%" }}>
                <ArticleScreenshot
                  outletName="FINANCIAL TIMES • MARKETS"
                  outletInitials="FT"
                  outletColor="#B45309"
                  dateLabel="NOV 2026 • BULLION"
                  headlinePrefix="Gold tumbles "
                  highlightedPhrase="38% from yearly peak"
                  headlineSuffix=" after Fed shock & margin sell-off"
                  leadSnippet="Domestic Indian prices reset from ₹1.80L peak down toward ₹1.28L zone."
                  highlightColor="rgba(255, 59, 48, 0.35)"
                  scaleFactor={1.68}
                  instant
                  focusMode
                />
              </div>

              <div
                style={{
                  width: "100%",
                  padding: "36px 56px",
                  borderRadius: 40,
                  background: "rgba(38, 10, 12, 0.9)",
                  border: "3.5px solid #FF3B30",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 46,
                      fontWeight: 900,
                      color: "#FCA5A5",
                    }}
                  >
                    FROM YEAR PEAK
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 162,
                      fontWeight: 900,
                      color: "#FF3B30",
                      lineHeight: 0.95,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    -{crashPct}%
                  </div>
                </div>

                <div
                  style={{
                    textAlign: "right",
                    transform: `scale(${
                      show128 ? interpolate(burst128, [0, 1], [1.1, 1]) : 1
                    })`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 54,
                      fontWeight: 800,
                      color: "#94A3B8",
                      textDecoration: "line-through",
                    }}
                  >
                    ₹1,80,000
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 120,
                      fontWeight: 900,
                      color: show128 ? "#FFFFFF" : "#64748B",
                      lineHeight: 1.0,
                      marginTop: 8,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    → ₹1,28,000
                  </div>
                </div>
              </div>
            </div>
          </WhipBeatStage>
        )}
      </AbsoluteFill>

      <SlidingTimelineRail
        milestones={THREE_MONTH_MILESTONES}
        activeIndex={timelineIndex}
        showStem
      />
    </AbsoluteFill>
  );
};
