import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { SPRING_BOUNCY } from "../../components/Motion";
import {
  ThreeCreditCardDark3D,
  Video7AmbientParticles,
  Video7PhotoBackdrop,
} from "./Video7Visuals";

/**
 * Scene 1 (0 -> 382f): Instagram Center-Zone POV Hook (`y: 980-2720`, `paddingHorizontal: 220`).
 * - Instant Frame-0 entrance: 3D metallic card + centered `AIRPORT LOUNGE POS ₹2.00` badge (NOT at bottom!)
 * - Clean optical sweep at 96f into VIP buffet (`UNLIMITED VIP BUFFET` 58px, `₹2,500 -> ₹2`, `SYSTEM HACKED?` 62px)
 * - Explosive crimson shake + `ILLUSION ×` slam at 304f (`Galat.`).
 */
export const Scene1PosBuffetHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const swipeFrame = 52;
  const buffetCutFrame = 96;
  const hackQuestionFrame = 248;
  const twistFrame = 304;

  const isBuffet = frame >= buffetCutFrame;
  const isTwist = frame >= twistFrame;

  const shakeActive = frame >= twistFrame && frame <= twistFrame + 8;
  const shakeX = shakeActive ? Math.sin(frame * 2.8) * 20 : 0;
  const shakeY = shakeActive ? Math.cos(frame * 3.4) * 14 : 0;

  const approvedProgress = spring({
    frame: frame - swipeFrame,
    fps,
    config: SPRING_BOUNCY,
  });
  const buffetEnter = spring({
    frame: frame - buffetCutFrame,
    fps,
    config: SPRING_BOUNCY,
  });
  const slashProgress = interpolate(
    frame,
    [buffetCutFrame + 55, buffetCutFrame + 72],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const illusionScale = spring({
    frame: frame - twistFrame,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.7 },
  });

  const cameraScale = interpolate(
    frame,
    [0, twistFrame, 382],
    [1.0, 1.05, 1.11],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.pureBlack,
        overflow: "hidden",
        transform: `translate(${shakeX}px, ${shakeY}px) scale(${cameraScale.toFixed(4)})`,
      }}
    >
      {/* Crisp photographic swap (no ghostly sluggish smear) */}
      <Video7PhotoBackdrop
        assetPath={
          isBuffet
            ? "images/video7/s1-02-luxury-lounge-buffet.jpg"
            : "images/video7/s1-01-pos-tap-lounge.jpg"
        }
        opacity={isTwist ? 0.44 : 0.76}
        startScale={1.0}
        endScale={1.08}
        durationFrames={382}
        tintOverlay={isTwist ? "rgba(255, 59, 48, 0.24)" : undefined}
      />
      <Video7AmbientParticles
        color={isTwist ? "#FF3B30" : "#F59E0B"}
        count={22}
      />

      {/* BEAT 1 (0..96f): CENTER ZONE 3D Card + Centered ₹2.00 POS Pill */}
      {!isBuffet ? (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingTop: 940,
            paddingBottom: 1080,
            paddingLeft: 220,
            paddingRight: 220,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 36,
            }}
          >
            <ThreeCreditCardDark3D
              width={1140}
              height={660}
              tapFrame={swipeFrame}
              alarmFrame={999}
            />

            <div
              style={{
                padding: "36px 76px",
                borderRadius: 44,
                backgroundColor: "rgba(9, 12, 18, 0.92)",
                border: `5px solid ${
                  approvedProgress > 0.4 ? "#10B981" : "#F59E0B"
                }`,
                boxShadow:
                  approvedProgress > 0.4
                    ? "0 0 95px rgba(16, 185, 129, 0.48)"
                    : "0 0 70px rgba(245, 158, 11, 0.35)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 48,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: approvedProgress > 0.4 ? "#34D399" : "#FCD34D",
                }}
              >
                {approvedProgress > 0.4 ? "✓ APPROVED" : "AIRPORT LOUNGE POS"}
              </span>
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 196,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.96,
                }}
              >
                ₹2.00
              </span>
            </div>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* BEAT 2 (96..304f): LARGE CENTER-ZONE VIP BUFFET REVEAL */}
      {isBuffet && !isTwist ? (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingTop: 940,
            paddingBottom: 1080,
            paddingLeft: 220,
            paddingRight: 220,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 44,
              transform: `scale(${interpolate(buffetEnter, [0, 1], [0.88, 1])})`,
              opacity: buffetEnter,
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 58,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: "#FBBF24",
                textShadow: "0 8px 30px rgba(0,0,0,0.95)",
              }}
            >
              UNLIMITED VIP BUFFET
            </span>

            <div style={{ position: "relative", display: "inline-block" }}>
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 256,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.95,
                  textShadow: "0 20px 60px rgba(0,0,0,0.95)",
                }}
              >
                ₹2,500
              </span>
              <div
                style={{
                  position: "absolute",
                  left: -28,
                  right: -28,
                  top: "52%",
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: "#FF3B30",
                  transformOrigin: "left center",
                  transform: `scaleX(${slashProgress})`,
                  boxShadow: "0 0 36px rgba(255, 59, 48, 0.9)",
                }}
              />
            </div>

            <div
              style={{
                padding: "28px 72px",
                borderRadius: 42,
                backgroundColor: "rgba(10, 26, 20, 0.9)",
                border: "5px solid #10B981",
                boxShadow: "0 0 90px rgba(16, 185, 129, 0.45)",
                display: "flex",
                alignItems: "baseline",
                gap: 32,
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 56,
                  fontWeight: 800,
                  color: "#6EE7B7",
                }}
              >
                YOU PAID
              </span>
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 164,
                  fontWeight: 800,
                  color: "#10B981",
                  lineHeight: 1.0,
                }}
              >
                ₹2
              </span>
            </div>

            {frame >= hackQuestionFrame ? (
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 66,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  textShadow: "0 8px 30px rgba(0,0,0,0.95)",
                }}
              >
                SYSTEM HACKED?
              </span>
            ) : null}
          </div>
        </AbsoluteFill>
      ) : null}

      {/* BEAT 3 (304..382f): EXPLOSIVE CENTER-ZONE ILLUSION × SLAM */}
      {isTwist ? (
        <>
          {frame <= twistFrame + 14 ? (
            <AbsoluteFill
              style={{
                border: "36px solid #FF3B30",
                opacity: interpolate(
                  frame,
                  [twistFrame, twistFrame + 4, twistFrame + 14],
                  [0, 0.95, 0],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                ),
                pointerEvents: "none",
              }}
            />
          ) : null}

          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingTop: 940,
              paddingBottom: 1080,
              paddingLeft: 220,
              paddingRight: 220,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 38,
                transform: `scale(${interpolate(illusionScale, [0, 1], [1.35, 1])})`,
              }}
            >
              <div
                style={{
                  padding: "44px 92px",
                  borderRadius: 42,
                  border: "8px solid #FF3B30",
                  backgroundColor: "rgba(32, 8, 10, 0.9)",
                  boxShadow: "0 0 120px rgba(255, 59, 48, 0.65)",
                }}
              >
                <span
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 184,
                    fontWeight: 800,
                    color: "#FF3B30",
                  }}
                >
                  ILLUSION ×
                </span>
              </div>

              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 54,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: "#FCA5A5",
                  textAlign: "center",
                  textShadow: "0 10px 30px rgba(0,0,0,0.95)",
                }}
              >
                ASLI KHEL AB SHURU HOTA HAI
              </span>
            </div>
          </AbsoluteFill>
        </>
      ) : null}
    </AbsoluteFill>
  );
};
