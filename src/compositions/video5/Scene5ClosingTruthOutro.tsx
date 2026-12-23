import React from "react";
import { BellPlus, GraduationCap, Wrench } from "lucide-react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AnimatedCursor,
  BlackExplainerScene,
  MicroStatCard,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, INTER_FONT, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { DarkCard, SCALE_4K } from "../video2/Video2Shared";
import { Video5PhotoBackdrop } from "./Video5Visuals";

/**
 * Scene 5 (2721..3076f, dur 355f):
 *   Beat 1 (0..118f): Bitter Truth — Expensive Degree ≠ Guaranteed Job
 *   Beat 2 (118..286f): Comment Poll — Private Degree vs Direct Skills
 *   Beat 3 (286..355f): Dark Epilogue ("Don't Miss the Next One" + FOLLOW button click)
 */
export const Scene5ClosingTruthOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 118 ? 1 : frame < 286 ? 2 : 3;

  const truthEnter = spring({
    frame: frame - 6,
    fps,
    config: SPRING_BOUNCY,
  });
  const slashProgress = interpolate(frame, [28, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pollEnter = spring({
    frame: frame - 118,
    fps,
    config: SPRING_SNAPPY,
  });
  const epilogueEnter = spring({
    frame: frame - 286,
    fps,
    config: SPRING_SNAPPY,
  });

  const followClickFrame = 326;
  const isFollowed = frame >= followClickFrame;
  const followPop = spring({
    frame: frame - followClickFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  const photoOpacity = beat === 1 ? 0.54 : beat === 2 ? 0.3 : 0;

  const zone3Node =
    beat < 3 ? (
      <Zone3Dock
        character="buddy"
        mood={beat === 1 ? "think" : "pointDown"}
        companionSide="left"
        dark
        accentColor={beat === 1 ? "#FF3B30" : "#10B981"}
        delayFrames={4}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow={beat === 1 ? "THE HARD TRUTH" : "2026 CAREER POLL"}
          pill={beat === 1 ? "SKILL FIRST" : "COMMENT A OR B"}
          pillColor={beat === 1 ? "#FF3B30" : "#10B981"}
          title={
            beat === 1
              ? "Costly Degree Alone Won't Hire"
              : "₹10L–25L Private Degree vs Direct Skills?"
          }
          detail={
            beat === 1
              ? "Companies now pay strictly for real execution"
              : "Vote A or B in the comments below"
          }
          pureBlack
          scaleFactor={SCALE_4K}
          focusMode
        />
      </Zone3Dock>
    ) : undefined;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {photoOpacity > 0 ? (
        <Video5PhotoBackdrop
          assetPath="videos/video-5/assets/s5-01-degree-laptop.jpg"
          opacity={photoOpacity}
          startScale={1.05}
          endScale={1.0}
          durationFrames={286}
        />
      ) : null}

      <BlackExplainerScene
        paddingTop={beat === 3 ? 980 : 1040}
        paddingBottom={340}
        paddingHorizontal={150}
        style={{ backgroundColor: "transparent" }}
        zone3={zone3Node}
        accentGlow={
          beat === 3
            ? "radial-gradient(circle at 50% 56%, rgba(16, 185, 129, 0.14) 0%, rgba(0, 0, 0, 0) 64%)"
            : beat === 2
              ? "radial-gradient(circle at 50% 64%, rgba(16, 185, 129, 0.18) 0%, rgba(0, 0, 0, 0) 64%)"
              : "radial-gradient(circle at 50% 64%, rgba(255, 59, 48, 0.18) 0%, rgba(0, 0, 0, 0) 64%)"
        }
      >
        {/* BEAT 1: Degree ≠ Job Guarantee */}
        {beat === 1 ? (
          <DarkCard
            borderColor="rgba(255, 59, 48, 0.8)"
            bg="rgba(12, 10, 14, 0.9)"
            padding="64px 58px"
            style={{
              opacity: interpolate(truthEnter, [0, 0.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `scale(${interpolate(truthEnter, [0, 1], [0.92, 1]).toFixed(3)})`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 32,
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 44,
                  fontWeight: 900,
                  color: "#FF6961",
                  letterSpacing: "0.05em",
                }}
              >
                PAPER DEGREE REALITY
              </span>

              <div style={{ position: "relative" }}>
                <GraduationCap size={88} color="#94A3B8" />
                <svg
                  width={100}
                  height={100}
                  viewBox="0 0 100 100"
                  style={{ position: "absolute", inset: -6 }}
                >
                  <line
                    x1={12}
                    y1={88}
                    x2={88}
                    y2={12}
                    stroke="#FF3B30"
                    strokeWidth={11}
                    strokeLinecap="round"
                    strokeDasharray={120}
                    strokeDashoffset={120 * (1 - slashProgress)}
                  />
                </svg>
              </div>
            </div>

            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 124,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.98,
                letterSpacing: "-0.02em",
              }}
            >
              DEGREE ≠ JOB
            </div>

            <div
              style={{
                marginTop: 26,
                fontFamily: INTER_FONT,
                fontSize: 52,
                fontWeight: 800,
                color: "#CBD5E1",
              }}
            >
              Only high-leverage skills win in 2026
            </div>
          </DarkCard>
        ) : null}

        {/* BEAT 2: Clean Large A vs B Poll Cards */}
        {beat === 2 ? (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 38,
              opacity: interpolate(pollEnter, [0, 0.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(pollEnter, [0, 1], [48, 0]).toFixed(1)}px)`,
            }}
          >
            {/* Option A */}
            <DarkCard
              borderColor="rgba(245, 158, 11, 0.78)"
              bg="rgba(16, 12, 8, 0.93)"
              padding="56px 54px"
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 44,
                    fontWeight: 900,
                    color: "#FBBF24",
                  }}
                >
                  OPTION A
                </span>
                <GraduationCap size={66} color="#F59E0B" />
              </div>

              <div
                style={{
                  marginTop: 20,
                  fontFamily: INTER_FONT,
                  fontSize: 80,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.05,
                }}
              >
                ₹10L–25L Degree
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: INTER_FONT,
                  fontSize: 46,
                  fontWeight: 700,
                  color: "#CBD5E1",
                }}
              >
                Crowded campus race
              </div>
            </DarkCard>

            {/* Option B */}
            <DarkCard
              borderColor="rgba(16, 185, 129, 0.82)"
              bg="rgba(8, 16, 14, 0.93)"
              padding="56px 54px"
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 44,
                    fontWeight: 900,
                    color: "#34D399",
                  }}
                >
                  OPTION B
                </span>
                <Wrench size={64} color="#10B981" />
              </div>

              <div
                style={{
                  marginTop: 20,
                  fontFamily: INTER_FONT,
                  fontSize: 80,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.05,
                }}
              >
                Direct Tech Skills
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: INTER_FONT,
                  fontSize: 46,
                  fontWeight: 700,
                  color: "#CBD5E1",
                }}
              >
                Learn AI + real execution
              </div>
            </DarkCard>
          </div>
        ) : null}

        {/* BEAT 3: Signature Dark-Mode Epilogue */}
        {beat === 3 ? (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 68,
              position: "relative",
              opacity: interpolate(epilogueEnter, [0, 0.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 44,
                fontWeight: 800,
                color: "#34D399",
                letterSpacing: "0.08em",
                textAlign: "center",
              }}
            >
              DATA-BACKED FINANCE UPDATES
            </div>

            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 122,
                fontWeight: 800,
                color: "#FFFFFF",
                textAlign: "center",
                lineHeight: 1.14,
              }}
            >
              Don&apos;t Miss the Next One
            </div>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 32,
                padding: "56px 120px",
                borderRadius: 999,
                backgroundColor: isFollowed ? COLORS.green : "#FFFFFF",
                color: isFollowed ? "#FFFFFF" : "#000000",
                fontFamily: JAKARTA_FONT,
                fontSize: 92,
                fontWeight: 800,
                boxShadow: isFollowed
                  ? "0 40px 100px rgba(34, 169, 71, 0.35)"
                  : "0 40px 100px rgba(255, 255, 255, 0.16)",
                scale: isFollowed
                  ? String(interpolate(followPop, [0, 0.5, 1], [1, 1.08, 1]))
                  : "1",
              }}
            >
              <BellPlus
                size={84}
                color={isFollowed ? "#FFFFFF" : COLORS.amber}
              />
              {isFollowed ? "FOLLOWING ✓" : "FOLLOW"}
            </div>

            <AnimatedCursor
              fromX={420}
              fromY={720}
              toX={910}
              toY={490}
              moveStartFrame={294}
              moveDurationFrames={28}
              clickFrame={followClickFrame}
              size={88}
            />
          </div>
        ) : null}
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
