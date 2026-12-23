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
import { COLORS, JAKARTA_FONT, MONO_FONT, SERIF_FONT } from "../../theme";
import { SPRING_BOUNCY } from "../../components/Motion";
import {
  SlidingTimelineRail,
  TimelineMilestone,
  Video8AmbientParticles,
  Video8PhotoBackdrop,
  WhipBeatStage,
} from "./Video8Visuals";

const INTRADAY_MILESTONES: readonly TimelineMilestone[] = [
  { id: "1230", tag: "12:30 AM", subtag: "FED HIKE", accent: "#FF3B30" },
  { id: "0100", tag: "1:00 AM", subtag: "THE TWIST", accent: "#38BDF8" },
  { id: "0245", tag: "2:45 AM", subtag: "+2% ROCKET", accent: "#34D399" },
  { id: "0900", tag: "9:00 AM", subtag: "MCX ₹1.30L", accent: "#F59E0B" },
];

/**
 * Scene 4 (1500 -> 2263f): Last Night Minute-by-Minute Thriller with WhipBeatStage motion pans
 * & glowing voice audio pulse around Kevin Warsh's 1:00 AM reversal.
 */
export const Scene4LastNightThriller: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b0100 = 265; // global 1765 ("twist aaya raat 1 baje")
  const b0245 = 405; // global 1905 ("bond yield giri ... paune 3 baje")
  const b0900 = 575; // global 2075 ("subah 9 baje Bharatiya bazar")

  const phase =
    frame < b0100 ? 0 : frame < b0245 ? 1 : frame < b0900 ? 2 : 3;

  const timelineIndex =
    frame < b0100
      ? 0
      : frame < b0245
        ? interpolate(frame, [b0100 - 8, b0100 + 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : frame < b0900
          ? interpolate(frame, [b0245 - 8, b0245 + 16], [1, 2], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : interpolate(frame, [b0900 - 8, b0900 + 16], [2, 3], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

  const urgentSlam = spring({
    frame: frame - 115,
    fps,
    config: SPRING_BOUNCY,
  });

  const quoteSweep = interpolate(frame, [b0100 + 75, b0100 + 115], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rocketLift = spring({
    frame: frame - (b0245 + 75),
    fps,
    config: SPRING_BOUNCY,
  });

  const stabilizedPop = spring({
    frame: frame - (b0900 + 95),
    fps,
    config: SPRING_BOUNCY,
  });

  const wavePulse = 0.5 + 0.5 * Math.sin(frame * 0.25);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pureBlack, overflow: "hidden" }}>
      <Video8PhotoBackdrop
        assetPath={
          phase <= 1
            ? "images/video8/fed-columns-midnight.jpg"
            : "images/video8/gold-bar-obsidian.jpg"
        }
        opacity={0.44}
        startScale={1.03}
        endScale={1.12}
        durationFrames={763}
        tintOverlay={
          phase === 0
            ? "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(56,10,12,0.42) 45%, rgba(0,0,0,0.94) 100%)"
            : phase === 1
              ? "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(10,32,48,0.42) 45%, rgba(0,0,0,0.94) 100%)"
              : "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(8,36,24,0.42) 45%, rgba(0,0,0,0.94) 100%)"
        }
      />

      <Video8AmbientParticles
        color={
          phase === 0
            ? "#FF3B30"
            : phase === 1
              ? "#38BDF8"
              : phase === 2
                ? "#34D399"
                : "#F59E0B"
        }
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
        {/* BEAT 4A (12:30 AM): FOMC Official Press Document + URGENT Stamp */}
        {phase === 0 && (
          <WhipBeatStage startFrame={0} direction="right">
            <div
              style={{
                width: 1360,
                padding: "56px 68px",
                borderRadius: 28,
                background: "linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%)",
                color: "#0F172A",
                boxShadow:
                  "0 28px 90px rgba(0,0,0,0.9), 0 0 80px rgba(255, 59, 48, 0.25)",
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "3px solid #CBD5E1",
                  paddingBottom: 22,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 40,
                      fontWeight: 900,
                      color: "#334155",
                      letterSpacing: 4,
                    }}
                  >
                    BOARD OF GOVERNORS • FEDERAL RESERVE
                  </div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 38,
                      fontWeight: 700,
                      color: "#64748B",
                      marginTop: 6,
                    }}
                  >
                    FOMC PRESS RELEASE • 12:30 AM IST
                  </div>
                </div>
                <div
                  style={{
                    padding: "16px 34px",
                    border: "5px solid #DC2626",
                    borderRadius: 12,
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#DC2626",
                    transform: `scale(${frame >= 115 ? Math.max(0.88, urgentSlam) : 0.7})`,
                    opacity: frame >= 115 ? 1 : 0.25,
                  }}
                >
                  URGENT
                </div>
              </div>

              <div
                style={{
                  fontFamily: SERIF_FONT,
                  fontSize: 76,
                  fontWeight: 700,
                  color: "#090D16",
                  lineHeight: 1.15,
                  marginTop: 32,
                }}
              >
                Fed Raises Interest Rates Again; Signals{" "}
                <span
                  style={{
                    background: "rgba(220, 38, 38, 0.22)",
                    color: "#991B1B",
                    padding: "0 14px",
                    borderRadius: 8,
                  }}
                >
                  +2 More Hikes Ahead
                </span>
              </div>

              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 48,
                  fontWeight: 800,
                  color: "#DC2626",
                  marginTop: 28,
                }}
              >
                → GOLD DROPS IMMEDIATELY ON HAWKISH WARNING ↓
              </div>
            </div>
          </WhipBeatStage>
        )}

        {/* BEAT 4B (1:00 AM TWIST): Kevin Warsh Press Briefing + Live Broadcast Halo */}
        {phase === 1 && (
          <WhipBeatStage startFrame={b0100} direction="right">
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
                  gap: 18,
                  flexShrink: 0,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: -18 - wavePulse * 14,
                    width: 496 + wavePulse * 28,
                    height: 496 + wavePulse * 28,
                    borderRadius: 999,
                    border: "3px solid rgba(56, 189, 248, 0.45)",
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    width: 460,
                    height: 460,
                    borderRadius: 999,
                    border: "7px solid #38BDF8",
                    boxShadow: "0 0 84px rgba(56, 189, 248, 0.55)",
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
                    color: "#7DD3FC",
                    letterSpacing: 3,
                  }}
                >
                  01:00 AM • THE TWIST
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  padding: "52px 58px",
                  borderRadius: 42,
                  background: "rgba(10, 16, 28, 0.92)",
                  border: "3.5px solid #38BDF8",
                  boxShadow: "0 24px 80px rgba(56, 189, 248, 0.25)",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 44,
                    fontWeight: 900,
                    color: "#38BDF8",
                    letterSpacing: 3,
                  }}
                >
                  KEVIN WARSH STATEMENT
                </div>
                <div
                  style={{
                    fontFamily: SERIF_FONT,
                    fontSize: 84,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    lineHeight: 1.18,
                    marginTop: 22,
                  }}
                >
                  “Inflation is now{" "}
                  <span
                    style={{
                      position: "relative",
                      display: "inline-block",
                      padding: "2px 14px",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 6,
                        bottom: 4,
                        width: `${quoteSweep * 100}%`,
                        background: "rgba(52, 211, 153, 0.34)",
                        borderRadius: 10,
                      }}
                    />
                    <span style={{ position: "relative", color: "#6EE7B7" }}>
                      under control.
                    </span>
                  </span>
                  ”
                </div>
              </div>
            </div>
          </WhipBeatStage>
        )}

        {/* BEAT 4C (2:45 AM): Bond Yield Drops -> Gold Rockets +2% */}
        {phase === 2 && (
          <WhipBeatStage startFrame={b0245} direction="right">
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 54,
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: "54px 48px",
                  borderRadius: 40,
                  background: "rgba(14, 18, 28, 0.9)",
                  border: "3px solid rgba(56, 189, 248, 0.65)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#7DD3FC",
                    letterSpacing: 3,
                  }}
                >
                  REACTION • STEP 1
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 82,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    marginTop: 18,
                  }}
                >
                  BOND YIELD
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 150,
                    fontWeight: 900,
                    color: "#38BDF8",
                    lineHeight: 0.95,
                    marginTop: 14,
                  }}
                >
                  FALLS ↓
                </div>
              </div>

              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 96,
                  fontWeight: 900,
                  color: "#34D399",
                }}
              >
                →
              </div>

              <div
                style={{
                  flex: 1.15,
                  padding: "54px 48px",
                  borderRadius: 40,
                  background: "rgba(6, 42, 28, 0.92)",
                  border: "4px solid #34D399",
                  textAlign: "center",
                  boxShadow: "0 0 80px rgba(52, 211, 153, 0.36)",
                  transform: `translateY(${interpolate(rocketLift, [0, 1], [32, 0])}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#6EE7B7",
                    letterSpacing: 3,
                  }}
                >
                  02:45 AM • REVERSAL
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 176,
                    fontWeight: 900,
                    color: "#34D399",
                    lineHeight: 0.95,
                    marginTop: 12,
                  }}
                >
                  +2% ↑
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 70,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    marginTop: 12,
                  }}
                >
                  GOLD ROCKETS!
                </div>
              </div>
            </div>
          </WhipBeatStage>
        )}

        {/* BEAT 4D (9:00 AM): Indian Markets Open & Stabilize at ₹1,30,000 */}
        {phase === 3 && (
          <WhipBeatStage startFrame={b0900} direction="right">
            <div
              style={{
                width: "100%",
                padding: "56px 72px",
                borderRadius: 44,
                background: "rgba(12, 16, 22, 0.92)",
                border: "3.5px solid #F59E0B",
                boxShadow: "0 24px 86px rgba(245, 158, 11, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FBBF24",
                    letterSpacing: 4,
                  }}
                >
                  09:00 AM IST • INDIAN MARKETS OPEN
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 82,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    marginTop: 14,
                  }}
                >
                  PROFIT BOOKING → STEADY SUPPORT
                </div>
              </div>

              <div
                style={{
                  textAlign: "right",
                  transform: `scale(${Math.max(0.85, stabilizedPop)})`,
                }}
              >
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 148,
                    fontWeight: 900,
                    color: "#34D399",
                    lineHeight: 0.95,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  ₹1,30,000
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#6EE7B7",
                    marginTop: 12,
                  }}
                >
                  MCX 10G • STABILIZED ✓
                </div>
              </div>
            </div>
          </WhipBeatStage>
        )}
      </AbsoluteFill>

      <SlidingTimelineRail
        milestones={INTRADAY_MILESTONES}
        activeIndex={timelineIndex}
        showStem
      />
    </AbsoluteFill>
  );
};
