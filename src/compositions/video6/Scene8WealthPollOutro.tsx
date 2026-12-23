import React from "react";
import { ArrowUp, BellPlus, CheckCircle2, Flame } from "lucide-react";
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
import { Video6PhotoBackdrop } from "./Video6Visuals";

/**
 * Scene 8 (3710..4138f, dur 428f):
 *   Beat 1 (0..219f): Bitter Wealth Transfer Truth (Middle Class 45% APR -> Rich Rewards)
 *   Beat 2 (219..366f): Comment Poll (Pay Full Bill vs Min Due & EMI Trap)
 *   Beat 3 (366..428f): Dark Epilogue ("Don't Miss the Next One" + FOLLOW click)
 */
export const Scene8WealthPollOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 219 ? 1 : frame < 366 ? 2 : 3;

  const truthEnter = spring({
    frame: frame - 4,
    fps,
    config: SPRING_SNAPPY,
  });
  const pollEnter = spring({
    frame: frame - 219,
    fps,
    config: SPRING_SNAPPY,
  });
  const epilogueEnter = spring({
    frame: frame - 366,
    fps,
    config: SPRING_SNAPPY,
  });

  const followClickFrame = 402;
  const isFollowed = frame >= followClickFrame;
  const followPop = spring({
    frame: frame - followClickFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  const photoOpacity = beat === 1 ? 0.38 : beat === 2 ? 0.24 : 0;

  const zone3Node =
    beat < 3 ? (
      <Zone3Dock
        character="buddy"
        mood={beat === 1 ? "think" : "pointDown"}
        companionSide="right"
        dark
        accentColor={beat === 1 ? "#F59E0B" : "#10B981"}
        delayFrames={4}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow={beat === 1 ? "THE BITTER TRUTH" : "COMMENT HONESTLY"}
          pill={beat === 1 ? "45% SUBSIDY" : "VOTE A OR B"}
          pillColor={beat === 1 ? "#FF3B30" : "#10B981"}
          title={
            beat === 1
              ? "Who Pays For Free Rewards?"
              : "Full Bill Every Month or Minimum Due Trap?"
          }
          detail={
            beat === 1
              ? "45% middle-class interest funds rich lounges"
              : "Drop A or B in the comments below"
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
        <Video6PhotoBackdrop
          assetPath="videos/video-6/assets/luxury-city.jpg"
          opacity={photoOpacity}
          startScale={1.04}
          endScale={1.0}
          durationFrames={366}
        />
      ) : null}

      <BlackExplainerScene
        paddingTop={beat === 3 ? 980 : 1020}
        paddingBottom={340}
        paddingHorizontal={150}
        style={{ backgroundColor: "transparent" }}
        zone3={zone3Node}
        accentGlow={
          beat === 3
            ? "radial-gradient(circle at 50% 56%, rgba(16, 185, 129, 0.14) 0%, rgba(0, 0, 0, 0) 64%)"
            : beat === 2
              ? "radial-gradient(circle at 50% 64%, rgba(16, 185, 129, 0.16) 0%, rgba(0, 0, 0, 0) 64%)"
              : "radial-gradient(circle at 50% 64%, rgba(245, 158, 11, 0.18) 0%, rgba(0, 0, 0, 0) 64%)"
        }
      >
        {/* BEAT 1: Wealth Transfer Funnel (Full 1520px Height!) */}
        {beat === 1 ? (
          <DarkCard
            borderColor="rgba(245, 158, 11, 0.78)"
            bg="rgba(11, 10, 15, 0.93)"
            padding="56px 54px"
            style={{
              height: 1520,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: interpolate(truthEnter, [0, 0.35], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {/* Top Recipient: Rich Cardholders */}
            <div
              style={{
                padding: "56px 50px",
                borderRadius: 30,
                backgroundColor: "rgba(245, 158, 11, 0.18)",
                border: "3.5px solid #F59E0B",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FBBF24",
                }}
              >
                WHO GETS THE PERKS
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: INTER_FONT,
                  fontSize: 78,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.05,
                }}
              >
                RICH GET FREE REWARDS
              </div>
            </div>

            {/* Huge Upward Transfer Track */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 18,
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 36,
                  alignItems: "center",
                }}
              >
                <ArrowUp size={108} color="#10B981" strokeWidth={3} />
                <ArrowUp size={128} color="#34D399" strokeWidth={3.5} />
                <ArrowUp size={108} color="#10B981" strokeWidth={3} />
              </div>
              <div
                style={{
                  padding: "22px 48px",
                  borderRadius: 999,
                  backgroundColor: "rgba(16, 185, 129, 0.16)",
                  border: "3px solid #10B981",
                  fontFamily: MONO_FONT,
                  fontSize: 52,
                  fontWeight: 900,
                  color: "#6EE7B7",
                }}
              >
                FUNDS RICH PERKS ↑
              </div>
            </div>

            {/* Bottom Source: Middle Class 45% APR */}
            <div
              style={{
                padding: "56px 50px",
                borderRadius: 30,
                backgroundColor: "rgba(255, 59, 48, 0.2)",
                border: "3.5px solid #FF3B30",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FF6961",
                }}
              >
                WHO PAYS FOR IT
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: INTER_FONT,
                  fontSize: 78,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.05,
                }}
              >
                MIDDLE CLASS: 45% APR
              </div>
            </div>
          </DarkCard>
        ) : null}

        {/* BEAT 2: Clean Full-Height A vs B Poll */}
        {beat === 2 ? (
          <div
            style={{
              width: "100%",
              height: 1520,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 38,
              opacity: interpolate(pollEnter, [0, 0.35], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <DarkCard
              borderColor="rgba(16, 185, 129, 0.85)"
              bg="rgba(9, 18, 14, 0.94)"
              padding="58px 54px"
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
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
                  OPTION A
                </span>
                <CheckCircle2 size={72} color="#10B981" />
              </div>
              <div
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 84,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.04,
                }}
              >
                Pay Full Bill Always
              </div>
              <div
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 48,
                  fontWeight: 700,
                  color: "#A7F3D0",
                }}
              >
                Zero interest • Beat the banks
              </div>
            </DarkCard>

            <DarkCard
              borderColor="rgba(255, 59, 48, 0.85)"
              bg="rgba(18, 10, 12, 0.94)"
              padding="58px 54px"
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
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
                    color: "#FF6961",
                  }}
                >
                  OPTION B
                </span>
                <Flame size={72} color="#FF3B30" />
              </div>
              <div
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 84,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.04,
                }}
              >
                Min Due &amp; EMI Trap
              </div>
              <div
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 48,
                  fontWeight: 700,
                  color: "#FCA5A5",
                }}
              >
                45% APR spiral
              </div>
            </DarkCard>
          </div>
        ) : null}

        {/* BEAT 3: Dark Epilogue Follow Card */}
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
              moveStartFrame={372}
              moveDurationFrames={26}
              clickFrame={followClickFrame}
              size={88}
            />
          </div>
        ) : null}
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
