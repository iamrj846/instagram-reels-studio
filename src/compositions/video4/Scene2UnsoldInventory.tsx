import React from "react";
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

type StockBar = {
  readonly label: string;
  readonly valueText: string;
  readonly value: number;
  readonly color: string;
  readonly enterFrame: number;
  readonly badge?: string;
};

const STOCK_BARS: readonly StockBar[] = [
  {
    label: "2025 END",
    valueText: "5.76L",
    value: 5.76,
    color: "#71717A",
    enterFrame: 84,
  },
  {
    label: "EARLY 2026",
    valueText: "6.00L+",
    value: 6.02,
    color: "#F59E0B",
    enterFrame: 228,
  },
  {
    label: "SEP 2026",
    valueText: "6.30L",
    value: 6.3,
    color: "#FF3B30",
    enterFrame: 340,
    badge: "+12%",
  },
];

/**
 * Scene 2 (274..780f, dur 514f): Unsold Inventory Escalation — De-cluttered Large 4K Layout.
 */
export const Scene2UnsoldInventory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeStock =
    frame < 228
      ? interpolate(frame, [84, 150], [0, 5.76], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : frame < 340
        ? interpolate(frame, [228, 280], [5.76, 6.02], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [340, 415], [6.02, 6.3], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <SceneBackdropPhoto
        assetPath="videos/video-4/assets/cre-towers.jpg"
        opacity={0.22}
        startScale={1.0}
        endScale={1.06}
        durationFrames={514}
      />

      <BlackExplainerScene
        paddingTop={1040}
        paddingBottom={340}
        accentGlow="radial-gradient(circle at 50% 62%, rgba(255, 59, 48, 0.16) 0%, rgba(0, 0, 0, 0) 68%)"
        style={{ backgroundColor: "transparent" }}
        zone3={
          <Zone3Dock
            character="buddy"
            mood="shocked"
            companionSide="right"
            dark
            accentColor="#FF3B30"
            scaleFactor={SCALE_4K}
            delayFrames={6}
          >
            <ArticleScreenshot
              outletName="MINT REALTY"
              outletInitials="MT"
              outletColor="#FF3B30"
              dateLabel="SEP 2026"
              headlinePrefix="Unsold homes jump "
              highlightedPhrase="12% to 6.30 Lakh"
              leadSnippet="Top 7 Indian cities see record inventory pile-up."
              sparklinePath="M6 46 L52 38 L104 28 L168 12"
              sparklineColor="#FF3B30"
              highlightColor="rgba(255, 59, 48, 0.34)"
              highlightDelayFrames={348}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        <DarkCard
          borderColor="rgba(255, 59, 48, 0.58)"
          bg="rgba(10, 10, 15, 0.93)"
          padding="54px 58px"
        >
          {/* Large Clean Header + Odometer */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 46,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#FF6961",
                  letterSpacing: "0.05em",
                }}
              >
                TOP 7 INDIAN CITIES
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: INTER_FONT,
                  fontSize: 72,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                Unsold Stock
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 148,
                  fontWeight: 900,
                  color: frame >= 340 ? "#FF3B30" : "#F8FAFC",
                  lineHeight: 0.92,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {activeStock.toFixed(2)}L
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 800,
                  color: "#CBD5E1",
                }}
              >
                HOMES EMPTY
              </div>
            </div>
          </div>

          {/* Tall Chunky 3-Bar Chart */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 54,
              height: 820,
              padding: "28px 36px 0",
              borderBottom: "4px solid #2A2C3B",
            }}
          >
            {STOCK_BARS.map((bar) => {
              const enter = spring({
                frame: frame - bar.enterFrame,
                fps,
                config: SPRING_SNAPPY,
              });
              const maxH = 590;
              const targetH = ((bar.value - 4.4) / 2.05) * maxH;
              const curH = Math.max(30, targetH * enter);

              return (
                <div
                  key={bar.label}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    height: "100%",
                  }}
                >
                  {bar.badge && enter > 0.6 ? (
                    <div
                      style={{
                        marginBottom: 18,
                        padding: "12px 30px",
                        borderRadius: 999,
                        backgroundColor: "rgba(255, 59, 48, 0.24)",
                        border: "3px solid #FF3B30",
                        fontFamily: MONO_FONT,
                        fontSize: 44,
                        fontWeight: 900,
                        color: "#FF6961",
                      }}
                    >
                      {bar.badge}
                    </div>
                  ) : null}

                  <div
                    style={{
                      marginBottom: 20,
                      fontFamily: INTER_FONT,
                      fontSize: 88,
                      fontWeight: 900,
                      color: bar.color === "#71717A" ? "#F8FAFC" : bar.color,
                      opacity: interpolate(enter, [0, 0.3], [0, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                    }}
                  >
                    {bar.valueText}
                  </div>

                  <div
                    style={{
                      width: "86%",
                      height: curH,
                      borderTopLeftRadius: 28,
                      borderTopRightRadius: 28,
                      background:
                        bar.color === "#FF3B30"
                          ? "linear-gradient(180deg, #FF3B30 0%, #7F1D1D 100%)"
                          : bar.color === "#F59E0B"
                            ? "linear-gradient(180deg, #F59E0B 0%, #78350F 100%)"
                            : "linear-gradient(180deg, #64748B 0%, #1E293B 100%)",
                      border: `3.5px solid ${bar.color}`,
                      borderBottom: "none",
                      boxShadow:
                        bar.color === "#FF3B30"
                          ? "0 -14px 56px rgba(255, 59, 48, 0.35)"
                          : "none",
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* Large X-Axis Year Labels */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 54,
              padding: "32px 36px 0",
            }}
          >
            {STOCK_BARS.map((bar) => (
              <div
                key={bar.label}
                style={{
                  flex: 1,
                  textAlign: "center",
                  fontFamily: MONO_FONT,
                  fontSize: 46,
                  fontWeight: 900,
                  color: "#F8FAFC",
                }}
              >
                {bar.label}
              </div>
            ))}
          </div>
        </DarkCard>
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
