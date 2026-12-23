import React from "react";
import { Ban } from "lucide-react";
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
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { INTER_FONT, MONO_FONT } from "../../theme";
import { DarkCard, SCALE_4K } from "../video2/Video2Shared";
import { SceneBackdropPhoto } from "./Video4Visuals";

/**
 * Scene 4 (1480..1984f, dur 512f): Reason 01 — Budget Homes Vanishing & Luxury Takeover.
 */
export const Scene4LuxuryTakeover: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shareEnter = spring({
    frame: frame - 102,
    fps,
    config: SPRING_SNAPPY,
  });
  const zeroEnter = spring({
    frame: frame - 268,
    fps,
    config: SPRING_SNAPPY,
  });
  const speedEnter = spring({
    frame: frame - 361,
    fps,
    config: SPRING_SNAPPY,
  });

  const luxPct = Math.round(
    interpolate(frame, [106, 175], [0, 62], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const luxBar = interpolate(frame, [368, 428], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const budgetBar = interpolate(frame, [385, 480], [0, 0.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <SceneBackdropPhoto
        assetPath="videos/video-4/assets/s4-01-bengaluru-luxury.jpg"
        opacity={0.44}
        startScale={1.0}
        endScale={1.07}
        durationFrames={512}
      />

      <BlackExplainerScene
        paddingTop={1040}
        paddingBottom={340}
        accentGlow="radial-gradient(circle at 50% 62%, rgba(139, 92, 246, 0.18) 0%, rgba(0, 0, 0, 0) 68%)"
        style={{ backgroundColor: "transparent" }}
        zone3={
          <Zone3Dock
            character="buddy"
            mood="pointDown"
            companionSide="right"
            dark
            accentColor="#8B5CF6"
            scaleFactor={SCALE_4K}
            delayFrames={6}
          >
            <ArticleScreenshot
              outletName="ECONOMIC TIMES"
              outletInitials="ET"
              outletColor="#8B5CF6"
              dateLabel="BENGALURU 2026"
              headlinePrefix="62% new launches ₹1.5 Cr+, "
              highlightedPhrase="ZERO below ₹40L"
              leadSnippet="Reason 01: Builders abandoned budget housing."
              sparklinePath="M6 16 L60 22 L114 36 L168 48"
              sparklineColor="#8B5CF6"
              highlightColor="rgba(139, 92, 246, 0.34)"
              highlightDelayFrames={272}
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
            alignItems: "center",
            gap: 36,
          }}
        >
          {/* Large Side-by-Side Bengaluru Segment Cards */}
          <div style={{ width: "100%", display: "flex", gap: 34 }}>
            <div
              style={{
                flex: 1.15,
                opacity: interpolate(shareEnter, [0, 0.4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(shareEnter, [0, 1], [48, 0]).toFixed(1)}px)`,
              }}
            >
              <DarkCard
                borderColor="rgba(139, 92, 246, 0.78)"
                bg="rgba(12, 11, 20, 0.92)"
                padding="48px 46px"
                style={{ minHeight: 540, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 40,
                    fontWeight: 900,
                    color: "#C4B5FD",
                    letterSpacing: "0.04em",
                  }}
                >
                  ₹1.5 Cr+ LUXURY
                </div>
                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 176,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 0.92,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {luxPct}%
                </div>
                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 48,
                    fontWeight: 800,
                    color: "#FBBF24",
                  }}
                >
                  Bengaluru Launches
                </div>

                <div
                  style={{
                    width: "100%",
                    height: 38,
                    borderRadius: 999,
                    backgroundColor: "#1E1B2E",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${luxPct}%`,
                      height: "100%",
                      borderRadius: 999,
                      background:
                        "linear-gradient(90deg, #8B5CF6 0%, #F59E0B 100%)",
                    }}
                  />
                </div>
              </DarkCard>
            </div>

            <div
              style={{
                flex: 0.85,
                opacity: interpolate(zeroEnter, [0, 0.4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(zeroEnter, [0, 1], [48, 0]).toFixed(1)}px)`,
              }}
            >
              <DarkCard
                borderColor="rgba(255, 59, 48, 0.78)"
                bg="rgba(18, 10, 12, 0.92)"
                padding="48px 42px"
                style={{
                  minHeight: 540,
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
                      fontSize: 40,
                      fontWeight: 900,
                      color: "#FF6961",
                    }}
                  >
                    UNDER ₹40L
                  </span>
                  <Ban size={52} color="#FF3B30" />
                </div>

                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 184,
                    fontWeight: 900,
                    color: "#FF3B30",
                    lineHeight: 0.9,
                  }}
                >
                  0
                </div>

                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FCA5A5",
                  }}
                >
                  New Launches
                </div>
              </DarkCard>
            </div>
          </div>

          {/* Giant Sell-Out Speed Comparison Card */}
          <div
            style={{
              width: "100%",
              opacity: interpolate(speedEnter, [0, 0.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(speedEnter, [0, 1], [44, 0]).toFixed(1)}px)`,
            }}
          >
            <DarkCard
              borderColor="rgba(16, 185, 129, 0.65)"
              bg="rgba(10, 11, 16, 0.93)"
              padding="52px 54px"
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#CBD5E1",
                  letterSpacing: "0.05em",
                  marginBottom: 36,
                }}
              >
                TIME TO SELL OUT
              </div>

              {/* Luxury Track */}
              <div style={{ marginBottom: 38 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    marginBottom: 16,
                  }}
                >
                  <span
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 54,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    Luxury (₹1.5 Cr+)
                  </span>
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 58,
                      fontWeight: 900,
                      color: "#10B981",
                    }}
                  >
                    11 MONTHS
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 50,
                    borderRadius: 25,
                    backgroundColor: "#141824",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${Math.round(luxBar * 100)}%`,
                      height: "100%",
                      borderRadius: 25,
                      background:
                        "linear-gradient(90deg, #10B981 0%, #34D399 100%)",
                    }}
                  />
                </div>
              </div>

              {/* Budget Track */}
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    marginBottom: 16,
                  }}
                >
                  <span
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 54,
                      fontWeight: 900,
                      color: "#94A3B8",
                    }}
                  >
                    Budget (&lt;₹40L)
                  </span>
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 58,
                      fontWeight: 900,
                      color: "#FF3B30",
                    }}
                  >
                    5 YEARS
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 50,
                    borderRadius: 25,
                    backgroundColor: "#141824",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${Math.round(budgetBar * 100)}%`,
                      height: "100%",
                      borderRadius: 25,
                      background:
                        "linear-gradient(90deg, #FF3B30 0%, #B91C1C 100%)",
                    }}
                  />
                </div>
              </div>
            </DarkCard>
          </div>
        </div>
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
