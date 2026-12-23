import React from "react";
import { CheckCircle2, Flame, XCircle } from "lucide-react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BlackExplainerScene,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
} from "../../components";
import { INTER_FONT, MONO_FONT } from "../../theme";
import { DarkCard } from "../video2/Video2Shared";
import { ThreeCreditCard3D, Video6PhotoBackdrop } from "./Video6Visuals";

const OFFER_HOOKS = [
  { label: "LIFETIME FREE", enterFrame: 2 },
  { label: "₹0 JOINING FEE", enterFrame: 46 },
  { label: "INSTANT APPROVAL", enterFrame: 86 },
];

/**
 * Scene 1 (0..406f): Explosive Full-Height Cold Open — "Lifetime Free" Bait -> "CREDIT CARD TRAP ×" -> ₹3.10L Cr+.
 * Zero blank vertical space: 3D metallic credit card spans the upper-middle stage while
 * dynamic offer pills / stamped warning / giant odometer fill the lower stage.
 */
export const Scene1CardTrapHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isTrap = frame >= 128;
  const isDebtHero = frame >= 263;

  // Violent 8-frame micro-shake right when offer cracks into TRAP at frame 128
  const shakeX = frame >= 128 && frame <= 142 ? Math.sin(frame * 2.4) * 20 : 0;
  const redFlash =
    frame >= 128 && frame <= 148
      ? Math.max(0, Math.sin((frame - 128) * 0.4)) * 0.25
      : 0;

  const stampEnter = spring({
    frame: frame - 148,
    fps,
    config: SPRING_BOUNCY,
  });
  const debtEnter = spring({
    frame: frame - 263,
    fps,
    config: SPRING_BOUNCY,
  });

  const debtCounter = Math.round(
    interpolate(frame, [266, 336], [40000, 310000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Video6PhotoBackdrop
        assetPath="videos/video-6/assets/vault-drain.jpg"
        opacity={isTrap ? 0.36 : 0.28}
        startScale={1.0}
        endScale={1.1}
        durationFrames={406}
        tintOverlay={
          redFlash > 0
            ? `rgba(255, 59, 48, ${redFlash.toFixed(3)})`
            : undefined
        }
      />

      <BlackExplainerScene
        paddingTop={970}
        paddingBottom={340}
        paddingHorizontal={150}
        accentGlow={
          isTrap
            ? "radial-gradient(circle at 50% 48%, rgba(255, 59, 48, 0.22) 0%, rgba(0, 0, 0, 0) 68%)"
            : "radial-gradient(circle at 50% 45%, rgba(245, 158, 11, 0.22) 0%, rgba(0, 0, 0, 0) 68%)"
        }
        style={{ backgroundColor: "transparent" }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 28,
            transform: `translateX(${shakeX.toFixed(1)}px)`,
          }}
        >
          {/* UPPER HERO STAGE: Live 3D PBR Rotating Black Credit Card */}
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ThreeCreditCard3D
              width={1680}
              height={920}
              trapStartFrame={128}
            />
          </div>

          {/* LOWER HERO STAGE: Fills full bottom Zone 3 cleanly */}
          {!isDebtHero ? (
            <div
              style={{
                width: "100%",
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 26,
              }}
            >
              {/* 3 Full-Width Bait Pills flipping Gold/Green -> Crimson X */}
              {OFFER_HOOKS.map((offer) => {
                const enter = spring({
                  frame: frame - offer.enterFrame,
                  fps,
                  config: SPRING_SNAPPY,
                });
                return (
                  <div
                    key={offer.label}
                    style={{
                      flex: 1,
                      padding: "36px 52px",
                      borderRadius: 32,
                      backgroundColor: isTrap
                        ? "rgba(32, 10, 12, 0.92)"
                        : "rgba(12, 16, 14, 0.9)",
                      border: `3.5px solid ${
                        isTrap ? "#FF3B30" : "rgba(16, 185, 129, 0.78)"
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      opacity: interpolate(enter, [0, 0.35], [0, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                      transform: `translateY(${interpolate(enter, [0, 1], [40, 0]).toFixed(1)}px)`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: INTER_FONT,
                        fontSize: 70,
                        fontWeight: 900,
                        color: isTrap ? "#FCA5A5" : "#FFFFFF",
                        textDecoration: isTrap ? "line-through" : "none",
                      }}
                    >
                      {offer.label}
                    </span>

                    {isTrap ? (
                      <XCircle size={74} color="#FF3B30" strokeWidth={2.4} />
                    ) : (
                      <CheckCircle2
                        size={74}
                        color="#10B981"
                        strokeWidth={2.4}
                      />
                    )}
                  </div>
                );
              })}

              {/* Bold Crimson Stamp Banner at Frame 148 */}
              {isTrap ? (
                <div
                  style={{
                    padding: "42px 50px",
                    borderRadius: 32,
                    backgroundColor: "rgba(255, 59, 48, 0.24)",
                    border: "4.5px solid #FF3B30",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 24,
                    boxShadow: "0 20px 60px rgba(255, 59, 48, 0.35)",
                    opacity: interpolate(stampEnter, [0, 0.4], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    transform: `scale(${interpolate(stampEnter, [0, 1], [1.14, 1]).toFixed(3)})`,
                  }}
                >
                  <Flame size={64} color="#FF3B30" />
                  <span
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 74,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      letterSpacing: "0.02em",
                    }}
                  >
                    CREDIT CARD TRAP ×
                  </span>
                </div>
              ) : null}
            </div>
          ) : (
            /* Beat 3: Massive Full-Width Debt Explosion Lockup */
            <div
              style={{
                width: "100%",
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                opacity: interpolate(debtEnter, [0, 0.35], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `scale(${interpolate(debtEnter, [0, 1], [0.92, 1]).toFixed(3)})`,
              }}
            >
              <DarkCard
                borderColor="rgba(255, 59, 48, 0.85)"
                bg="rgba(14, 8, 10, 0.94)"
                padding="64px 56px"
                style={{
                  minHeight: 740,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 46,
                    fontWeight: 900,
                    color: "#FF6961",
                    letterSpacing: "0.05em",
                  }}
                >
                  INDIA CARD DEBT OUTSTANDING
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 192,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      lineHeight: 0.9,
                      letterSpacing: "-0.03em",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    ₹{debtCounter.toLocaleString("en-IN")}
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      fontFamily: INTER_FONT,
                      fontSize: 96,
                      fontWeight: 900,
                      color: "#FF3B30",
                    }}
                  >
                    CRORE+
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#FCA5A5",
                  }}
                >
                  3.10 LAKH CRORE CROSSED • 2026
                </div>
              </DarkCard>
            </div>
          )}
        </div>
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
