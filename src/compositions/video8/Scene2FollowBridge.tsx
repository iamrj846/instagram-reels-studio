import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import {
  SlidingTimelineRail,
  Video8AmbientParticles,
  Video8PhotoBackdrop,
  WhipBeatStage,
} from "./Video8Visuals";

/**
 * Scene 2 (468 -> 632f): Dynamic 3-Month Fast-Forward Timeline Preview + Follow Particle Burst +
 * 3-Node Tracker Share Network ripples above the live Running Gold Price Graph Dock.
 */
export const Scene2FollowBridge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clickFollowFrame = 55; // global ~523f ("follow")
  const sharePulseFrame = 105; // global ~573f ("gold track karne wale doston ko share")

  const isFollowed = frame >= clickFollowFrame;
  const isShared = frame >= sharePulseFrame;

  const followBurst = spring({
    frame: frame - clickFollowFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  const shareSparkProg = interpolate(
    frame,
    [sharePulseFrame - 10, sharePulseFrame + 40],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Fast horizontal teaser sweep across timeline nodes during Scene 2
  const previewIndex = interpolate(frame, [0, 155], [0, 2.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cursorX = interpolate(
    frame,
    [8, clickFollowFrame - 4, clickFollowFrame + 16],
    [320, 0, -24],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const cursorY = interpolate(
    frame,
    [8, clickFollowFrame - 4, clickFollowFrame + 16],
    [150, 12, 24],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Dynamic rotating halo ring behind Follow CTA
  const ringDeg = frame * 3;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pureBlack, overflow: "hidden" }}>
      <Video8PhotoBackdrop
        assetPath="images/video8/gold-bar-obsidian.jpg"
        opacity={0.48}
        startScale={1.06}
        endScale={1.14}
        durationFrames={164}
      />

      <Video8AmbientParticles color="#F59E0B" count={26} />

      <AbsoluteFill
        style={{
          paddingTop: 880,
          paddingBottom: 2090,
          paddingLeft: 180,
          paddingRight: 180,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <WhipBeatStage startFrame={0} direction="right">
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* Header + Animated Micro-Ticker Ribbon */}
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 46,
                  fontWeight: 900,
                  color: "#FBBF24",
                  letterSpacing: 5,
                }}
              >
                SEPT → OCT → NOV → LAST NIGHT
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 94,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  marginTop: 6,
                }}
              >
                UNCOVER THE FULL GAME
              </div>
            </div>

            {/* Interactive Follow Button + Orbital Spark Ring */}
            <div
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 26,
              }}
            >
              <svg
                width={940}
                height={180}
                viewBox="0 0 940 180"
                style={{
                  position: "absolute",
                  top: -26,
                  pointerEvents: "none",
                }}
              >
                <rect
                  x={10}
                  y={10}
                  width={920}
                  height={160}
                  rx={80}
                  fill="none"
                  stroke={isFollowed ? "#34D399" : "#F59E0B"}
                  strokeWidth={3}
                  strokeDasharray="24 20"
                  strokeDashoffset={-ringDeg}
                  opacity={0.55}
                />
              </svg>

              <div
                style={{
                  padding: "30px 92px",
                  borderRadius: 999,
                  background: isFollowed
                    ? "#10B981"
                    : "linear-gradient(135deg, #F59E0B, #D97706)",
                  boxShadow: isFollowed
                    ? "0 0 84px rgba(16, 185, 129, 0.78)"
                    : "0 0 64px rgba(245, 158, 11, 0.54)",
                  transform: `scale(${
                    isFollowed ? interpolate(followBurst, [0, 1], [1.14, 1]) : 1
                  })`,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 78,
                  fontWeight: 900,
                  color: isFollowed ? "#042F2E" : "#000000",
                  letterSpacing: 3,
                }}
              >
                {isFollowed ? "FOLLOWING ✓" : "+ FOLLOW FOR TIMELINE"}
              </div>

              {/* Dynamic Share Network Ripple Row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  padding: "18px 46px",
                  borderRadius: 999,
                  background: isShared
                    ? "rgba(56, 189, 248, 0.22)"
                    : "rgba(15, 23, 42, 0.85)",
                  border: `2.5px solid ${
                    isShared ? "#38BDF8" : "rgba(148, 163, 184, 0.45)"
                  }`,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: isShared ? "#7DD3FC" : "#E2E8F0",
                    letterSpacing: 2,
                  }}
                >
                  SHARE WITH GOLD TRACKERS ↗
                </span>
                {["#38BDF8", "#F59E0B", "#34D399"].map((col, idx) => {
                  const pop = spring({
                    frame: frame - (sharePulseFrame + idx * 6),
                    fps,
                    config: SPRING_SNAPPY,
                  });
                  return (
                    <div
                      key={idx}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 999,
                        background: col,
                        transform: `scale(${0.6 + pop * 0.6})`,
                        opacity: 0.4 + shareSparkProg * 0.6,
                        boxShadow: `0 0 16px ${col}`,
                      }}
                    />
                  );
                })}
              </div>

              {!isFollowed && (
                <svg
                  width={84}
                  height={84}
                  viewBox="0 0 24 24"
                  style={{
                    position: "absolute",
                    left: "54%",
                    top: "18%",
                    transform: `translate(${cursorX}px, ${cursorY}px)`,
                    filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.85))",
                  }}
                >
                  <path
                    d="M4 2 L19 13 L12 14 L15 21 L12 22 L9 15 L4 18 Z"
                    fill="#FFFFFF"
                    stroke="#020617"
                    strokeWidth="1.5"
                  />
                </svg>
              )}
            </div>
          </div>
        </WhipBeatStage>
      </AbsoluteFill>

      {/* Fast-gliding preview timeline rail showing upcoming events */}
      <SlidingTimelineRail
        milestones={[
          { id: "peak", tag: "PEAK", subtag: "₹1,80,000", accent: "#34D399" },
          { id: "sept", tag: "SEPT", subtag: "FED HIKE", accent: "#F59E0B" },
          { id: "oct", tag: "OCT", subtag: "YIELD ↑", accent: "#FF453A" },
          { id: "nov", tag: "NOV", subtag: "AI CRASH", accent: "#FF3B30" },
        ]}
        activeIndex={previewIndex}
        showStem
      />
    </AbsoluteFill>
  );
};
