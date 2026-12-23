import React from "react";
import { CheckCircle2, Lock } from "lucide-react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ArticleScreenshot,
  BlackExplainerScene,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { INTER_FONT, MONO_FONT } from "../../theme";
import { DarkCard, SCALE_4K } from "../video2/Video2Shared";
import { SceneBackdropPhoto } from "./Video4Visuals";

const HIDDEN_PERKS = [
  {
    id: "parking",
    title: "FREE CAR PARKING",
    tag: "PERK 01",
    enterFrame: 238,
  },
  {
    id: "stamp",
    title: "STAMP DUTY WAIVER",
    tag: "PERK 02",
    enterFrame: 274,
  },
  {
    id: "flexi",
    title: "FLEXI PAYMENT PLAN",
    tag: "PERK 03",
    enterFrame: 312,
  },
];

/**
 * Scene 5 (1984..2431f, dur 455f): Reason 02 — Hidden Freebies Keep Sticker Price High.
 * Flat stacked rows (zero cramped nested boxes-inside-boxes) with giant typography.
 */
export const Scene5HiddenDiscounts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEnter = spring({
    frame: frame - 8,
    fps,
    config: SPRING_SNAPPY,
  });
  const lockPulse = spring({
    frame: frame - 84,
    fps,
    config: SPRING_BOUNCY,
  });
  const stampEnter = spring({
    frame: frame - 367,
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <SceneBackdropPhoto
        assetPath="videos/video-4/assets/bank-padlock.jpg"
        opacity={0.18}
        startScale={1.0}
        endScale={1.06}
        durationFrames={455}
      />

      <BlackExplainerScene
        paddingTop={1040}
        paddingBottom={340}
        accentGlow="radial-gradient(circle at 50% 62%, rgba(6, 182, 212, 0.16) 0%, rgba(0, 0, 0, 0) 68%)"
        style={{ backgroundColor: "transparent" }}
        zone3={
          <Zone3Dock
            character="buddy"
            mood="think"
            companionSide="left"
            dark
            accentColor="#06B6D4"
            scaleFactor={SCALE_4K}
            delayFrames={6}
          >
            <ArticleScreenshot
              outletName="MONEYCONTROL"
              outletInitials="MC"
              outletColor="#06B6D4"
              dateLabel="PRICING TACTICS"
              headlinePrefix="Builders lock rates, "
              highlightedPhrase="swap cuts for freebies"
              leadSnippet="IT layoffs fail to lower official flat rate cards."
              sparklinePath="M6 26 L60 26 L114 26 L168 24"
              sparklineColor="#06B6D4"
              highlightColor="rgba(6, 182, 212, 0.34)"
              highlightDelayFrames={240}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 28,
            opacity: interpolate(cardEnter, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {/* Row 1: Locked Rate Card Strip */}
          <DarkCard
            borderColor="rgba(255, 59, 48, 0.72)"
            bg="rgba(18, 10, 14, 0.94)"
            padding="42px 50px"
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                    color: "#FF6961",
                    letterSpacing: "0.04em",
                  }}
                >
                  OFFICIAL RATE CARD
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: INTER_FONT,
                    fontSize: 64,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  NO PRICE CUT
                </div>
              </div>

              <div
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: 28,
                  backgroundColor: "rgba(255, 59, 48, 0.18)",
                  border: "3px solid #FF3B30",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${interpolate(lockPulse, [0, 0.5, 1], [0.9, 1.08, 1]).toFixed(3)})`,
                }}
              >
                <Lock size={58} color="#FF3B30" />
              </div>
            </div>
          </DarkCard>

          {/* Row 2..4: Clean Full-Width Standalone Perk Strips (No nested box-in-box!) */}
          {HIDDEN_PERKS.map((perk) => {
            const enter = spring({
              frame: frame - perk.enterFrame,
              fps,
              config: SPRING_SNAPPY,
            });
            return (
              <div
                key={perk.id}
                style={{
                  opacity: interpolate(enter, [0, 0.4], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  transform: `translateY(${interpolate(enter, [0, 1], [36, 0]).toFixed(1)}px)`,
                }}
              >
                <DarkCard
                  borderColor="rgba(6, 182, 212, 0.62)"
                  bg="rgba(9, 15, 20, 0.94)"
                  padding="38px 50px"
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 24,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 28,
                      }}
                    >
                      <CheckCircle2 size={60} color="#10B981" />
                      <span
                        style={{
                          fontFamily: INTER_FONT,
                          fontSize: 60,
                          fontWeight: 900,
                          color: "#FFFFFF",
                        }}
                      >
                        {perk.title}
                      </span>
                    </div>

                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: 36,
                        fontWeight: 900,
                        color: "#67E8F9",
                      }}
                    >
                      {perk.tag}
                    </span>
                  </div>
                </DarkCard>
              </div>
            );
          })}

          {/* Final Paper Price Outcome Strip */}
          <div
            style={{
              opacity: interpolate(stampEnter, [0, 0.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `scale(${interpolate(stampEnter, [0, 1], [0.94, 1]).toFixed(3)})`,
            }}
          >
            <DarkCard
              borderColor="rgba(245, 158, 11, 0.8)"
              bg="rgba(22, 16, 7, 0.95)"
              padding="40px 50px"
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
                    color: "#FDE68A",
                  }}
                >
                  ON PAPER:
                </span>
                <span
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 58,
                    fontWeight: 900,
                    color: "#FBBF24",
                  }}
                >
                  PRICES STAY HIGH
                </span>
              </div>
            </DarkCard>
          </div>
        </div>
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
