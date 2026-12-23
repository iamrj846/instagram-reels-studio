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
import { AnalystBuddy } from "../../components/AnalystBuddy";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { SPRING_BOUNCY } from "../../components/Motion";
import {
  Video8AmbientParticles,
  Video8PhotoBackdrop,
  WhipBeatStage,
} from "./Video8Visuals";

/**
 * Scene 5 (2255 -> 2868f): Why Didn't Gold Crash? -> China 25-Month Buying + India Wedding Season ->
 * Retailers Trapped vs Big Players Accumulated (with flowing gold coins) -> Interactive Poll & Follow CTA.
 */
export const Scene5CentralBankFloorOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bSupport = 115; // global 2370 ("Kyunki Cheen...")
  const bWhales = 325; // global 2580 ("Darkar saste mein...")
  const bOutro = 455; // global 2710 ("Comment mein sach batao...")
  const clickFollowFrame = 570; // global 2825

  const phase =
    frame < bSupport ? 0 : frame < bWhales ? 1 : frame < bOutro ? 2 : 3;

  const chinaMonths = Math.round(
    interpolate(frame, [bSupport + 8, bSupport + 70], [1, 25], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const isFollowed = frame >= clickFollowFrame;
  const followBurst = spring({
    frame: frame - clickFollowFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  const cursorX = interpolate(
    frame,
    [bOutro + 16, clickFollowFrame - 4, clickFollowFrame + 16],
    [320, 0, -24],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const cursorY = interpolate(
    frame,
    [bOutro + 16, clickFollowFrame - 4, clickFollowFrame + 16],
    [160, 14, 24],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const radarSpin = frame * 2.5;
  const goldFlowSparks = [0, 0.33, 0.66];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pureBlack, overflow: "hidden" }}>
      <Video8PhotoBackdrop
        assetPath={
          phase === 1
            ? "images/video8/china-gold-vault.jpg"
            : phase === 3
              ? "images/video8/gold-bar-obsidian.jpg"
              : "images/video8/india-wedding-gold.jpg"
        }
        opacity={0.48}
        startScale={1.03}
        endScale={1.12}
        durationFrames={613}
        tintOverlay={
          phase === 2
            ? "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(12,24,20,0.45) 45%, rgba(0,0,0,0.95) 100%)"
            : "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(20,16,8,0.42) 45%, rgba(0,0,0,0.95) 100%)"
        }
      />

      <Video8AmbientParticles
        color={phase === 2 ? "#34D399" : "#F59E0B"}
        count={26}
      />

      <AbsoluteFill
        style={{
          paddingTop: 880,
          paddingBottom: 1900,
          paddingLeft: 180,
          paddingRight: 180,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* BEAT 5A: Paradox Question */}
        {phase === 0 && (
          <WhipBeatStage startFrame={0} direction="up">
            <div
              style={{
                width: "100%",
                padding: "64px 72px",
                borderRadius: 44,
                background: "rgba(10, 12, 18, 0.9)",
                border: "3.5px solid #F59E0B",
                textAlign: "center",
                position: "relative",
                boxShadow: "0 28px 90px rgba(245, 158, 11, 0.25)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 24,
                  marginBottom: 18,
                }}
              >
                <svg width={64} height={64} viewBox="0 0 64 64">
                  <circle
                    cx={32}
                    cy={32}
                    r={26}
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth={4}
                    strokeDasharray="24 14"
                    transform={`rotate(${radarSpin} 32 32)`}
                  />
                  <circle cx={32} cy={32} r={8} fill="#34D399" />
                </svg>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 52,
                    fontWeight: 900,
                    color: "#FBBF24",
                    letterSpacing: 4,
                  }}
                >
                  THE REAL REASON
                </span>
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 94,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.12,
                }}
              >
                Why Didn’t Gold Crash Despite 4 Massive Shocks?
              </div>
            </div>
          </WhipBeatStage>
        )}

        {/* BEAT 5B: Twin Support Pillars — China 25 Months + India Wedding Season */}
        {phase === 1 && (
          <WhipBeatStage startFrame={bSupport} direction="right">
            <div
              style={{
                width: "100%",
                display: "flex",
                gap: 44,
                alignItems: "stretch",
                height: 820,
              }}
            >
              <div
                style={{
                  flex: 1,
                  borderRadius: 42,
                  overflow: "hidden",
                  position: "relative",
                  border: "3.5px solid #F59E0B",
                  boxShadow: "0 24px 80px rgba(0,0,0,0.85)",
                }}
              >
                <Img
                  src={staticFile("images/video8/china-gold-vault.jpg")}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: 0.65,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(6,6,8,0.88) 0%, rgba(10,10,12,0.5) 50%, rgba(6,6,8,0.92) 100%)",
                    padding: "44px 42px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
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
                    CHINA CENTRAL BANK
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: JAKARTA_FONT,
                        fontSize: 176,
                        fontWeight: 900,
                        color: "#FFFFFF",
                        lineHeight: 0.92,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {chinaMonths}{" "}
                      <span style={{ fontSize: 64, color: "#F59E0B" }}>MOS</span>
                    </div>
                    <div
                      style={{
                        fontFamily: JAKARTA_FONT,
                        fontSize: 54,
                        fontWeight: 900,
                        color: "#FDE68A",
                        marginTop: 14,
                      }}
                    >
                      NON-STOP GOLD BUYING
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  borderRadius: 42,
                  overflow: "hidden",
                  position: "relative",
                  border: "3.5px solid #34D399",
                  boxShadow: "0 24px 80px rgba(0,0,0,0.85)",
                }}
              >
                <Img
                  src={staticFile("images/video8/india-wedding-gold.jpg")}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: 0.72,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(6,6,8,0.88) 0%, rgba(6,18,14,0.45) 50%, rgba(6,6,8,0.92) 100%)",
                    padding: "44px 42px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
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
                    INDIA DEMAND SHIELD
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: JAKARTA_FONT,
                        fontSize: 96,
                        fontWeight: 900,
                        color: "#FFFFFF",
                        lineHeight: 1.05,
                      }}
                    >
                      WEDDING SEASON
                    </div>
                    <div
                      style={{
                        fontFamily: JAKARTA_FONT,
                        fontSize: 54,
                        fontWeight: 900,
                        color: "#34D399",
                        marginTop: 16,
                      }}
                    >
                      STRONG FLOOR SUPPORT ✓
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </WhipBeatStage>
        )}

        {/* BEAT 5C: Fearful Retailers vs Institutional Whales + Flowing Gold Transfer */}
        {phase === 2 && (
          <WhipBeatStage startFrame={bWhales} direction="right">
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 44,
                position: "relative",
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: "44px 40px",
                  borderRadius: 40,
                  background: "rgba(60, 12, 14, 0.9)",
                  border: "3.5px solid #FF3B30",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 18,
                }}
              >
                <AnalystBuddy mood="shocked" accentColor="#FF3B30" size={320} instant />
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FCA5A5",
                  }}
                >
                  RETAILERS
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 64,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  SOLD IN PANIC ✕
                </div>
              </div>

              {/* Animated Gold Coin Transfer Bridge */}
              <div
                style={{
                  width: 240,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 18,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: 36,
                    position: "relative",
                  }}
                >
                  {goldFlowSparks.map((off, idx) => {
                    const t = ((frame * 0.035 + off) % 1 + 1) % 1;
                    return (
                      <div
                        key={idx}
                        style={{
                          position: "absolute",
                          left: `${t * 88}%`,
                          top: 8,
                          width: 22,
                          height: 22,
                          borderRadius: 999,
                          background: "#F59E0B",
                          boxShadow: "0 0 24px #F59E0B",
                          opacity: Math.sin(t * Math.PI),
                        }}
                      />
                    );
                  })}
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 40,
                    fontWeight: 900,
                    color: "#FBBF24",
                    whiteSpace: "nowrap",
                  }}
                >
                  GOLD FLOW →
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  padding: "44px 40px",
                  borderRadius: 40,
                  background: "rgba(6, 44, 30, 0.9)",
                  border: "3.5px solid #34D399",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 18,
                  boxShadow: "0 0 70px rgba(52, 211, 153, 0.28)",
                }}
              >
                <AnalystBuddy mood="thumbsUp" accentColor="#34D399" size={320} instant />
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#6EE7B7",
                  }}
                >
                  BIG PLAYERS
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 64,
                    fontWeight: 900,
                    color: "#34D399",
                  }}
                >
                  SCOOPED THE DIP ✓
                </div>
              </div>
            </div>
          </WhipBeatStage>
        )}

        {/* BEAT 5D: Comment Poll + Follow CTA cleanly above Running Gold Chart */}
        {phase === 3 && (
          <WhipBeatStage startFrame={bOutro} direction="up">
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 40,
              }}
            >
              <div
                style={{
                  width: "100%",
                  padding: "46px 56px",
                  borderRadius: 40,
                  background: "rgba(10, 14, 22, 0.9)",
                  border: "3.5px solid rgba(245, 158, 11, 0.72)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FBBF24",
                    letterSpacing: 4,
                  }}
                >
                  COMMENT YOUR MOVE 👇
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 74,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    marginTop: 12,
                  }}
                >
                  Kya Aap Is Giravat Mein Gold Kharid Rahe Ho?
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 36,
                    marginTop: 34,
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      padding: "26px 24px",
                      borderRadius: 26,
                      background: "rgba(16, 185, 129, 0.2)",
                      border: "3px solid #34D399",
                      fontFamily: JAKARTA_FONT,
                      fontSize: 56,
                      fontWeight: 900,
                      color: "#6EE7B7",
                    }}
                  >
                    BUYING THE DIP ✓
                  </div>
                  <div
                    style={{
                      flex: 1,
                      padding: "26px 24px",
                      borderRadius: 26,
                      background: "rgba(255, 59, 48, 0.18)",
                      border: "3px solid #FF3B30",
                      fontFamily: JAKARTA_FONT,
                      fontSize: 56,
                      fontWeight: 900,
                      color: "#FCA5A5",
                    }}
                  >
                    WAITING FOR LOWER ↓
                  </div>
                </div>
              </div>

              <div style={{ position: "relative" }}>
                <div
                  style={{
                    padding: "30px 92px",
                    borderRadius: 999,
                    background: isFollowed
                      ? "#10B981"
                      : "linear-gradient(135deg, #F59E0B, #D97706)",
                    boxShadow: isFollowed
                      ? "0 0 80px rgba(16, 185, 129, 0.72)"
                      : "0 0 60px rgba(245, 158, 11, 0.55)",
                    transform: `scale(${
                      isFollowed ? interpolate(followBurst, [0, 1], [1.14, 1]) : 1
                    })`,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 76,
                    fontWeight: 900,
                    color: isFollowed ? "#042F2E" : "#000000",
                    letterSpacing: 3,
                  }}
                >
                  {isFollowed ? "FOLLOWING ✓" : "+ FOLLOW FOR TIMELINES"}
                </div>

                {!isFollowed && (
                  <svg
                    width={84}
                    height={84}
                    viewBox="0 0 24 24"
                    style={{
                      position: "absolute",
                      left: "54%",
                      top: "30%",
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
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
