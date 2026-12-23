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
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { INTER_FONT, MONO_FONT } from "../../theme";
import { DarkCard, SCALE_4K } from "../video2/Video2Shared";
import { Video6PhotoBackdrop } from "./Video6Visuals";

type DebtBar = {
  readonly year: string;
  readonly valueText: string;
  readonly height: number;
  readonly color: string;
  readonly enterFrame: number;
};

const DEBT_BARS: readonly DebtBar[] = [
  {
    year: "2016",
    valueText: "₹40K",
    height: 150,
    color: "#64748B",
    enterFrame: 74,
  },
  {
    year: "2023",
    valueText: "₹2.30L",
    height: 580,
    color: "#F59E0B",
    enterFrame: 196,
  },
  {
    year: "2024",
    valueText: "₹2.71L",
    height: 700,
    color: "#F97316",
    enterFrame: 270,
  },
  {
    year: "2026",
    valueText: "₹3.10L",
    height: 830,
    color: "#FF3B30",
    enterFrame: 350,
  },
];

/**
 * Scene 2 (398..942f, dur 552f): 10-Year Debt Explosion (₹40,000 Cr -> ₹3.10 Lakh Cr, 8X Jump).
 * Fills 100% of Zone 3 height cleanly with zero dead voids.
 */
export const Scene2DebtExplosionTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const jumpEnter = spring({
    frame: frame - 455,
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Video6PhotoBackdrop
        assetPath="videos/video-6/assets/vault-drain.jpg"
        opacity={0.32}
        startScale={1.0}
        endScale={1.07}
        durationFrames={552}
      />

      <BlackExplainerScene
        paddingTop={1020}
        paddingBottom={340}
        paddingHorizontal={150}
        accentGlow="radial-gradient(circle at 50% 62%, rgba(255, 59, 48, 0.18) 0%, rgba(0, 0, 0, 0) 68%)"
        style={{ backgroundColor: "transparent" }}
        zone3={
          <Zone3Dock
            character="buddy"
            mood="shocked"
            companionSide="right"
            dark
            accentColor="#FF3B30"
            scaleFactor={SCALE_4K}
            delayFrames={4}
          >
            <ArticleScreenshot
              outletName="ECONOMIC TIMES"
              outletInitials="ET"
              outletColor="#FF3B30"
              dateLabel="RBI 2016–2026"
              headlinePrefix="Card debt surges "
              highlightedPhrase="8X to ₹3.10 Lakh Cr"
              leadSnippet="Outstanding dues exploded from ₹40,000 Cr in 2016."
              sparklinePath="M6 48 L56 28 L110 18 L168 8"
              sparklineColor="#FF3B30"
              highlightColor="rgba(255, 59, 48, 0.34)"
              highlightDelayFrames={460}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        <DarkCard
          borderColor="rgba(255, 59, 48, 0.65)"
          bg="rgba(10, 10, 15, 0.92)"
          padding="54px 54px"
          style={{
            height: 1520,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Top Header + 8X Multiplier Badge */}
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
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FF6961",
                }}
              >
                ALL IN LAKH CRORE (₹)
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: INTER_FONT,
                  fontSize: 66,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                10-Year Surge
              </div>
            </div>

            <div
              style={{
                padding: "22px 42px",
                borderRadius: 26,
                backgroundColor: "rgba(255, 59, 48, 0.22)",
                border: "3.5px solid #FF3B30",
                fontFamily: INTER_FONT,
                fontSize: 68,
                fontWeight: 900,
                color: "#FFFFFF",
                opacity: interpolate(jumpEnter, [0, 0.4], [0.35, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `scale(${interpolate(jumpEnter, [0, 1], [0.92, 1]).toFixed(3)})`,
              }}
            >
              8X JUMP ↑
            </div>
          </div>

          {/* Full-Height 4-Bar Chart */}
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 38,
              padding: "36px 16px 0",
              borderBottom: "4px solid #2A2C3C",
            }}
          >
            {DEBT_BARS.map((bar) => {
              const enter = spring({
                frame: frame - bar.enterFrame,
                fps,
                config: SPRING_SNAPPY,
              });
              const curH = Math.max(40, bar.height * enter);

              return (
                <div
                  key={bar.year}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    height: "100%",
                  }}
                >
                  <div
                    style={{
                      marginBottom: 20,
                      fontFamily: INTER_FONT,
                      fontSize: 64,
                      fontWeight: 900,
                      color: bar.color === "#64748B" ? "#E2E8F0" : bar.color,
                      opacity: interpolate(enter, [0, 0.25], [0.3, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                    }}
                  >
                    {bar.valueText}
                  </div>

                  <div
                    style={{
                      width: "88%",
                      height: curH,
                      borderTopLeftRadius: 24,
                      borderTopRightRadius: 24,
                      background:
                        bar.color === "#FF3B30"
                          ? "linear-gradient(180deg, #FF3B30 0%, #7F1D1D 100%)"
                          : bar.color === "#F97316"
                            ? "linear-gradient(180deg, #F97316 0%, #7C2D12 100%)"
                            : bar.color === "#F59E0B"
                              ? "linear-gradient(180deg, #F59E0B 0%, #78350F 100%)"
                              : "linear-gradient(180deg, #64748B 0%, #1E293B 100%)",
                      border: `3.5px solid ${bar.color}`,
                      borderBottom: "none",
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* Bold Year Axis */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 38,
              padding: "32px 16px 0",
            }}
          >
            {DEBT_BARS.map((bar) => (
              <div
                key={bar.year}
                style={{
                  flex: 1,
                  textAlign: "center",
                  fontFamily: MONO_FONT,
                  fontSize: 48,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                {bar.year}
              </div>
            ))}
          </div>
        </DarkCard>
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
