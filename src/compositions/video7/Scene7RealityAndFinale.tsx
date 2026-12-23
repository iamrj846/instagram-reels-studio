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
  ThreeCreditCardDark3D,
  Video7AmbientParticles,
  Video7PhotoBackdrop,
} from "./Video7Visuals";

/**
 * Scene 7 (3170 -> 3630f): Reality Check Scale (`₹1K vs ₹75K`) + App Eligibility Checklist + Follow Epilogue.
 * Strictly Center-Zone locked (`paddingTop: 940, paddingBottom: 1080, paddingHorizontal: 220`),
 * zero toy 3D models, instant snappy cuts, `48px+` readable typography.
 */
export const Scene7RealityAndFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const checklistStart = 168;
  const epilogueStart = 330;
  const clickFollowFrame = 426;

  const isPhase1 = frame < checklistStart;
  const isPhase2 = frame >= checklistStart && frame < epilogueStart;
  const isPhase3 = frame >= epilogueStart;

  const scaleTiltDeg = interpolate(frame, [4, 55], [0, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tick1 = spring({
    frame: frame - (checklistStart + 14),
    fps,
    config: SPRING_BOUNCY,
  });
  const tick2 = spring({
    frame: frame - (checklistStart + 72),
    fps,
    config: SPRING_BOUNCY,
  });

  const isFollowed = frame >= clickFollowFrame;
  const followBurst = spring({
    frame: frame - clickFollowFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  const cursorX = interpolate(
    frame,
    [epilogueStart + 16, clickFollowFrame - 4, clickFollowFrame + 16],
    [340, 0, -24],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const cursorY = interpolate(
    frame,
    [epilogueStart + 16, clickFollowFrame - 4, clickFollowFrame + 16],
    [240, 18, 28],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const pollEnter = spring({
    frame: frame - epilogueStart,
    fps,
    config: SPRING_SNAPPY,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pureBlack, overflow: "hidden" }}>
      <Video7PhotoBackdrop
        assetPath={
          isPhase3
            ? "images/video7/s2-coin-nfc-macro.jpg"
            : "images/video7/s6-01-plane-window-night.jpg"
        }
        opacity={isPhase3 ? 0.56 : 0.6}
        startScale={1.04}
        endScale={1.12}
        durationFrames={460}
        tintOverlay={
          isPhase2
            ? "linear-gradient(180deg, rgba(6,6,8,0.84) 0%, rgba(8,28,22,0.36) 50%, rgba(6,6,8,0.88) 100%)"
            : "linear-gradient(180deg, rgba(6,6,8,0.84) 0%, rgba(16,18,28,0.38) 50%, rgba(6,6,8,0.88) 100%)"
        }
      />

      <Video7AmbientParticles
        color={isPhase2 ? "#10B981" : "#38BDF8"}
        count={24}
      />

      {/* PHASE 1: Reality Balance Scale (₹1,000 Buffet vs ₹75,000 Forced Spend) */}
      {isPhase1 && (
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
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 50,
                fontWeight: 900,
                color: "#7DD3FC",
                letterSpacing: 5,
              }}
            >
              LOUNGE MATH CHECK
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 82,
                fontWeight: 900,
                color: "#FFFFFF",
                marginTop: 10,
              }}
            >
              IS IT REALLY “FREE”?
            </div>
          </div>

          {/* Center Tilting Beam */}
          <div
            style={{
              width: "100%",
              height: 920,
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Central Fulcrum Pillar */}
            <div
              style={{
                position: "absolute",
                bottom: 120,
                width: 24,
                height: 360,
                borderRadius: 12,
                background: "linear-gradient(180deg, #94A3B8, #1E293B)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 105,
                width: 340,
                height: 28,
                borderRadius: 14,
                background: "#334155",
              }}
            />

            {/* Tilted Beam holding both pans */}
            <div
              style={{
                width: 1440,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                position: "relative",
                transform: `rotate(${scaleTiltDeg}deg)`,
                transformOrigin: "center center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 140,
                  right: 140,
                  height: 16,
                  borderRadius: 8,
                  background: "linear-gradient(90deg, #10B981, #94A3B8, #FF3B30)",
                  zIndex: 0,
                }}
              />

              {/* Light Pan: ₹1,000 Buffet */}
              <div
                style={{
                  zIndex: 1,
                  width: 580,
                  padding: "46px 36px",
                  borderRadius: 40,
                  background: "rgba(6, 40, 28, 0.9)",
                  border: "4px solid #10B981",
                  textAlign: "center",
                  transform: `rotate(${-scaleTiltDeg}deg)`,
                  boxShadow: "0 24px 60px rgba(0,0,0,0.8)",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#6EE7B7",
                  }}
                >
                  FREE BUFFET
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 124,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    marginTop: 8,
                  }}
                >
                  ₹1,000
                </div>
              </div>

              {/* Heavy Pan: ₹75,000 Forced Spend */}
              <div
                style={{
                  zIndex: 1,
                  width: 580,
                  padding: "46px 36px",
                  borderRadius: 40,
                  background: "rgba(68, 12, 14, 0.92)",
                  border: "4px solid #FF3B30",
                  textAlign: "center",
                  transform: `rotate(${-scaleTiltDeg}deg)`,
                  boxShadow: "0 24px 60px rgba(255, 59, 48, 0.36)",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FCA5A5",
                  }}
                >
                  FORCED SPEND
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 124,
                    fontWeight: 900,
                    color: "#FF6B5B",
                    marginTop: 8,
                  }}
                >
                  ₹75,000
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 54,
              fontWeight: 800,
              color: "#E2E8F0",
              textAlign: "center",
            }}
          >
            NEVER OVERSPEND JUST FOR ONE BUFFET PLATE
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 2: 3D Metallic Card + Center-Zone Emerald Checklist */}
      {isPhase2 && (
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
          <ThreeCreditCardDark3D width={940} height={580} tapFrame={0} />

          <div
            style={{
              width: "100%",
              padding: "48px 58px",
              borderRadius: 44,
              background: "rgba(8, 22, 18, 0.88)",
              border: "4px solid rgba(16, 185, 129, 0.72)",
              boxShadow: "0 28px 80px rgba(0,0,0,0.82)",
              display: "flex",
              flexDirection: "column",
              gap: 36,
            }}
          >
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 50,
                fontWeight: 900,
                color: "#6EE7B7",
                letterSpacing: 4,
              }}
            >
              PRE-FLIGHT CHECK ✓
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
              <div
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 22,
                  background: "#10B981",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 52,
                  fontWeight: 900,
                  color: "#042F2E",
                  transform: `scale(${Math.max(0.7, tick1)})`,
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 64,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                CHECK BANK APP ELIGIBILITY FIRST
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
              <div
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 22,
                  background: tick2 > 0.2 ? "#10B981" : "rgba(255,255,255,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 52,
                  fontWeight: 900,
                  color: "#042F2E",
                  transform: `scale(${Math.max(0.75, tick2)})`,
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 64,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                SKIP FORCED QUARTER SHOPPING
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 3: Luminous Callback Epilogue + Comment Prompt + Center Follow CTA */}
      {isPhase3 && (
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
          <div
            style={{
              width: "100%",
              padding: "56px 64px",
              borderRadius: 44,
              background: "rgba(10, 12, 18, 0.86)",
              border: "3.5px solid rgba(56, 189, 248, 0.65)",
              boxShadow: "0 28px 80px rgba(0, 0, 0, 0.85)",
              textAlign: "center",
              transform: `scale(${interpolate(pollEnter, [0, 1], [0.94, 1])})`,
            }}
          >
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 50,
                fontWeight: 900,
                color: "#7DD3FC",
                letterSpacing: 4,
              }}
            >
              COMMENT BELOW 👇
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 78,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 1.15,
                marginTop: 18,
              }}
            >
              Kya Aapka Card Kabhi Lounge Gate Pe Decline Hua Hai?
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 44,
                marginTop: 42,
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: "30px 28px",
                  borderRadius: 28,
                  background: "rgba(255, 59, 48, 0.18)",
                  border: "3px solid #FF3B30",
                  fontFamily: JAKARTA_FONT,
                  fontSize: 58,
                  fontWeight: 900,
                  color: "#FCA5A5",
                }}
              >
                HAAN, DECLINED ✕
              </div>
              <div
                style={{
                  flex: 1,
                  padding: "30px 28px",
                  borderRadius: 28,
                  background: "rgba(16, 185, 129, 0.18)",
                  border: "3px solid #10B981",
                  fontFamily: JAKARTA_FONT,
                  fontSize: 58,
                  fontWeight: 900,
                  color: "#6EE7B7",
                }}
              >
                SMART CARD USER ✓
              </div>
            </div>
          </div>

          {/* Center-Zone Follow CTA */}
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                padding: "36px 96px",
                borderRadius: 999,
                background: isFollowed
                  ? "#10B981"
                  : "linear-gradient(135deg, #2563EB, #38BDF8)",
                boxShadow: isFollowed
                  ? "0 0 84px rgba(16, 185, 129, 0.72)"
                  : "0 0 64px rgba(56, 189, 248, 0.55)",
                transform: `scale(${
                  isFollowed ? interpolate(followBurst, [0, 1], [1.14, 1]) : 1
                })`,
                fontFamily: JAKARTA_FONT,
                fontSize: 80,
                fontWeight: 900,
                color: isFollowed ? "#042F2E" : "#FFFFFF",
                letterSpacing: 3,
              }}
            >
              {isFollowed ? "FOLLOWING ✓" : "+ FOLLOW FOR MORE"}
            </div>

            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 50,
                fontWeight: 800,
                color: "#CBD5E1",
                letterSpacing: 3,
              }}
            >
              SAVE & SHARE BEFORE YOUR NEXT FLIGHT
            </div>

            {!isFollowed && (
              <svg
                width={84}
                height={84}
                viewBox="0 0 24 24"
                style={{
                  position: "absolute",
                  left: "52%",
                  top: "26%",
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
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
