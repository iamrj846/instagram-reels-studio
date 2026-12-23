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
  Video7AmbientParticles,
  Video7PhotoBackdrop,
} from "./Video7Visuals";

/**
 * Scene 2 / Bridge (374 -> 514f): Photorealistic Jet Takeoff + Center-Zone Follow & Share CTA.
 * Zero toy 3D plane, zero tiny pills, and zero bottom placement blocked by Instagram UI.
 */
export const Scene2BridgeFollow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRING_SNAPPY });
  const clickFrame = 52;
  const shareStart = 76;

  const isFollowed = frame >= clickFrame;
  const followBurst = spring({
    frame: frame - clickFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  const cursorX = interpolate(
    frame,
    [8, clickFrame - 4, clickFrame + 16, 130],
    [320, 0, -30, 240],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const cursorY = interpolate(
    frame,
    [8, clickFrame - 4, clickFrame + 16, 130],
    [280, 20, 35, 220],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const cursorPress =
    frame >= clickFrame - 3 && frame <= clickFrame + 4 ? 0.82 : 1;

  const shareSlide = spring({
    frame: frame - shareStart,
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pureBlack, overflow: "hidden" }}>
      <Video7PhotoBackdrop
        assetPath="images/video7/s1-bridge-jet-takeoff.jpg"
        opacity={0.72}
        startScale={1.0}
        endScale={1.1}
        durationFrames={150}
      />
      <Video7AmbientParticles color="#10B981" count={20} />

      {/* STRICTLY CENTER ZONE (y: 980..2700, paddingHorizontal: 220) */}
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
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 54,
            opacity: enter,
          }}
        >
          {/* Large Clean Box-Free Kinetic Headline */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 56,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: "#FBBF24",
                textShadow: "0 10px 32px rgba(0,0,0,0.95)",
              }}
            >
              AIRPORT LOUNGE TRUTH
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 118,
                fontWeight: 800,
                color: "#FFFFFF",
                marginTop: 12,
                textShadow: "0 14px 44px rgba(0,0,0,0.95)",
              }}
            >
              ₹2 KA ASLI GAME
            </div>
          </div>

          {/* Massive Interactive + FOLLOW -> FOLLOWING ✓ Button */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                padding: "40px 104px",
                borderRadius: 999,
                backgroundColor: isFollowed ? "#10B981" : "#FFFFFF",
                boxShadow: isFollowed
                  ? "0 0 110px rgba(16, 185, 129, 0.65)"
                  : "0 0 70px rgba(255, 255, 255, 0.35)",
                transform: `scale(${
                  isFollowed
                    ? interpolate(followBurst, [0, 0.5, 1], [0.92, 1.09, 1])
                    : cursorPress
                })`,
              }}
            >
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 78,
                  fontWeight: 800,
                  color: "#000000",
                }}
              >
                {isFollowed ? "FOLLOWING ✓" : "+ FOLLOW"}
              </span>
            </div>

            <svg
              width={96}
              height={96}
              viewBox="0 0 36 36"
              style={{
                position: "absolute",
                left: "55%",
                top: "52%",
                transform: `translate(${cursorX}px, ${cursorY}px) scale(${cursorPress})`,
                filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.85))",
                pointerEvents: "none",
              }}
            >
              <path
                d="M7 4 L7 28 L13 22 L18 32 L22 30 L17 20 L26 20 Z"
                fill="#FFFFFF"
                stroke="#000000"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Giant Crisp Share Prompt in Center Zone (no tiny pill!) */}
          <div
            style={{
              padding: "28px 64px",
              borderRadius: 999,
              backgroundColor: "rgba(6, 26, 36, 0.88)",
              border: "4px solid #06B6D4",
              boxShadow: "0 0 60px rgba(6, 182, 212, 0.35)",
              opacity: shareSlide,
              transform: `translateX(${interpolate(shareSlide, [0, 1], [-80, 0])}px)`,
              display: "flex",
              alignItems: "center",
              gap: 24,
            }}
          >
            <svg width={52} height={52} viewBox="0 0 24 24" fill="none">
              <path
                d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z"
                stroke="#38BDF8"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
            <span
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 54,
                fontWeight: 800,
                color: "#38BDF8",
              }}
            >
              SHARE WITH TRAVELERS
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
