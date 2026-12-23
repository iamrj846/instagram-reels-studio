import React from "react";
import { BellPlus, Home, TrendingUp } from "lucide-react";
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
import { SceneBackdropPhoto } from "./Video4Visuals";

/**
 * Scene 8 (3787..4356f, dur 569f):
 *   Beat 1 (0..154f): Salaried Middle Class Priced Out (Mobile-first massive visuals)
 *   Beat 2 (154..413f): Interactive Poll — Heavy EMI vs Rent + SIP/Stocks
 *   Beat 3 (413..569f): Pure Dark Epilogue ("Don't Miss the Next One" + FOLLOW button)
 */
export const Scene8OutroRealEstate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 154 ? 1 : frame < 413 ? 2 : 3;

  const squeezeEnter = spring({
    frame: frame - 8,
    fps,
    config: SPRING_SNAPPY,
  });
  const pollEnter = spring({
    frame: frame - 154,
    fps,
    config: SPRING_SNAPPY,
  });
  const epilogueEnter = spring({
    frame: frame - 413,
    fps,
    config: SPRING_SNAPPY,
  });

  const followClickFrame = 516;
  const isFollowed = frame >= followClickFrame;
  const followPop = spring({
    frame: frame - followClickFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  const photoOpacity = beat === 1 ? 0.5 : beat === 2 ? 0.25 : 0;

  const zone3Node =
    beat < 3 ? (
      <Zone3Dock
        character="buddy"
        mood={beat === 1 ? "panic" : "think"}
        companionSide="right"
        dark
        accentColor={beat === 1 ? "#FF3B30" : "#10B981"}
        delayFrames={4}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow={beat === 1 ? "THE REAL SQUEEZE" : "2026 WEALTH POLL"}
          pill={beat === 1 ? "PRICED OUT" : "COMMENT A OR B"}
          pillColor={beat === 1 ? "#FF3B30" : "#10B981"}
          title={
            beat === 1
              ? "Salaried Middle Class Priced Out"
              : "Heavy EMI Home vs Rent + SIP / Stocks?"
          }
          detail={
            beat === 1
              ? "Home prices surged +43% while salaries stalled"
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
        <SceneBackdropPhoto
          assetPath="videos/video-4/assets/s8-01-middle-class-window.jpg"
          opacity={photoOpacity}
          startScale={1.0}
          endScale={1.06}
          durationFrames={413}
        />
      ) : null}

      <BlackExplainerScene
        paddingTop={beat === 3 ? 980 : 1040}
        paddingBottom={340}
        style={{ backgroundColor: "transparent" }}
        zone3={zone3Node}
        accentGlow={
          beat === 3
            ? "radial-gradient(circle at 50% 56%, rgba(16, 185, 129, 0.14) 0%, rgba(0, 0, 0, 0) 64%)"
            : beat === 2
              ? "radial-gradient(circle at 50% 64%, rgba(16, 185, 129, 0.16) 0%, rgba(0, 0, 0, 0) 64%)"
              : "radial-gradient(circle at 50% 64%, rgba(255, 59, 48, 0.18) 0%, rgba(0, 0, 0, 0) 64%)"
        }
      >
        {/* BEAT 1: Salaried Middle Class Priced Out */}
        {beat === 1 ? (
          <DarkCard
            borderColor="rgba(255, 59, 48, 0.78)"
            bg="rgba(12, 10, 14, 0.92)"
            padding="60px 58px"
            style={{
              opacity: interpolate(squeezeEnter, [0, 0.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 42,
                fontWeight: 900,
                color: "#FCA5A5",
                letterSpacing: "0.05em",
              }}
            >
              MIDDLE CLASS SQUEEZE
            </div>
            <div
              style={{
                marginTop: 18,
                fontFamily: INTER_FONT,
                fontSize: 132,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.98,
              }}
            >
              PRICED OUT
            </div>

            <div
              style={{
                marginTop: 48,
                paddingTop: 38,
                borderTop: "3px solid #2A1619",
                display: "flex",
                flexDirection: "column",
                gap: 28,
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: MONO_FONT,
                    fontSize: 44,
                    fontWeight: 900,
                    color: "#34D399",
                    marginBottom: 14,
                  }}
                >
                  <span>FLAT PRICES</span>
                  <span>+43% UP</span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 44,
                    borderRadius: 999,
                    backgroundColor: "#1A1216",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "92%",
                      height: "100%",
                      borderRadius: 999,
                      background:
                        "linear-gradient(90deg, #F59E0B 0%, #FF3B30 100%)",
                    }}
                  />
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: MONO_FONT,
                    fontSize: 44,
                    fontWeight: 900,
                    color: "#CBD5E1",
                    marginBottom: 14,
                  }}
                >
                  <span>SALARIED PAY</span>
                  <span>SLOWDOWN</span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 44,
                    borderRadius: 999,
                    backgroundColor: "#1A1216",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "26%",
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: "#64748B",
                    }}
                  />
                </div>
              </div>
            </div>
          </DarkCard>
        ) : null}

        {/* BEAT 2: Giant Stacked Option A vs Option B Cards */}
        {beat === 2 ? (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 36,
              opacity: interpolate(pollEnter, [0, 0.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(pollEnter, [0, 1], [48, 0]).toFixed(1)}px)`,
            }}
          >
            {/* Option A */}
            <DarkCard
              borderColor="rgba(255, 59, 48, 0.72)"
              bg="rgba(16, 11, 13, 0.94)"
              padding="52px 54px"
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
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#FF6961",
                  }}
                >
                  OPTION A
                </span>
                <Home size={64} color="#FF3B30" />
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: INTER_FONT,
                  fontSize: 78,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.06,
                }}
              >
                Buy on Heavy EMI
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: INTER_FONT,
                  fontSize: 44,
                  fontWeight: 700,
                  color: "#CBD5E1",
                }}
              >
                Lock into long-term loan payments
              </div>
            </DarkCard>

            {/* Option B */}
            <DarkCard
              borderColor="rgba(16, 185, 129, 0.78)"
              bg="rgba(10, 16, 14, 0.94)"
              padding="52px 54px"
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
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#34D399",
                  }}
                >
                  OPTION B
                </span>
                <TrendingUp size={64} color="#10B981" />
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: INTER_FONT,
                  fontSize: 78,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.06,
                }}
              >
                Rent + SIP / Stocks
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: INTER_FONT,
                  fontSize: 44,
                  fontWeight: 700,
                  color: "#CBD5E1",
                }}
              >
                Compound equity while staying liquid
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
                fontSize: 46,
                fontWeight: 800,
                color: "#34D399",
                letterSpacing: "0.08em",
              }}
            >
              DATA-BACKED FINANCE UPDATES
            </div>

            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 128,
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
                padding: "60px 136px",
                borderRadius: 999,
                backgroundColor: isFollowed ? COLORS.green : "#FFFFFF",
                color: isFollowed ? "#FFFFFF" : "#000000",
                fontFamily: JAKARTA_FONT,
                fontSize: 96,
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
                size={88}
                color={isFollowed ? "#FFFFFF" : COLORS.amber}
              />
              {isFollowed ? "FOLLOWING ✓" : "FOLLOW"}
            </div>

            <AnimatedCursor
              fromX={480}
              fromY={720}
              toX={980}
              toY={490}
              moveStartFrame={468}
              moveDurationFrames={38}
              clickFrame={followClickFrame}
              size={88}
            />
          </div>
        ) : null}
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
