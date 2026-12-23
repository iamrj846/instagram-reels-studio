import React from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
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
import { Video5PhotoBackdrop } from "./Video5Visuals";

const BATCH_LAYERS = [
  { label: "BATCH YEAR 1", enterFrame: 52 },
  { label: "BATCH YEAR 2", enterFrame: 120 },
  { label: "BATCH YEAR 3", enterFrame: 185 },
  { label: "NEW GRADUATES", enterFrame: 245 },
];

const LAYOFF_BARS = [
  {
    label: "STARTUPS",
    sub: "Since 2022",
    value: "37,000+",
    height: 540,
    color: "#FF3B30",
    enterFrame: 473,
  },
  {
    label: "TCS CUTS",
    sub: "Headcount",
    value: "23,000+",
    height: 360,
    color: "#F59E0B",
    enterFrame: 660,
  },
  {
    label: "AI IMPACT",
    sub: "2026 Est.",
    value: "35,000",
    height: 500,
    color: "#06B6D4",
    enterFrame: 815,
  },
];

/**
 * Scene 2 (495..1471f, dur 984f): The Double Squeeze — Multi-Year Batch Stack + Layoffs/AI.
 * Strictly follows one bold focal visual per beat with 150px horizontal safe gaps.
 */
export const Scene2DoubleSqueeze: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = frame < 372 ? 1 : 2;
  const aiShift = interpolate(frame, [620, 660], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const squeezeEnter = spring({
    frame: frame - 4,
    fps,
    config: SPRING_SNAPPY,
  });
  const timelineEnter = spring({
    frame: frame - 372,
    fps,
    config: SPRING_SNAPPY,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {/* Photo 1: Empty startup office desks (Beats 1-3) */}
      <AbsoluteFill style={{ opacity: 1 - aiShift }}>
        <Video5PhotoBackdrop
          assetPath="videos/video-5/assets/s2-01-empty-office.jpg"
          opacity={0.48}
          startScale={1.0}
          endScale={1.07}
          durationFrames={700}
        />
      </AbsoluteFill>

      {/* Photo 2: Cyber-cyan AI servers cross-fade in on TCS & AI impact */}
      {aiShift > 0.01 ? (
        <AbsoluteFill style={{ opacity: aiShift }}>
          <Video5PhotoBackdrop
            assetPath="videos/video-5/assets/s2-02-ai-servers.jpg"
            opacity={0.45}
            startScale={1.0}
            endScale={1.07}
            durationFrames={364}
          />
        </AbsoluteFill>
      ) : null}

      <BlackExplainerScene
        paddingTop={1040}
        paddingBottom={340}
        paddingHorizontal={150}
        accentGlow={
          phase === 1
            ? "radial-gradient(circle at 50% 62%, rgba(245, 158, 11, 0.18) 0%, rgba(0, 0, 0, 0) 68%)"
            : "radial-gradient(circle at 50% 62%, rgba(255, 59, 48, 0.18) 0%, rgba(0, 0, 0, 0) 68%)"
        }
        style={{ backgroundColor: "transparent" }}
        zone3={
          <Zone3Dock
            character="buddy"
            mood={phase === 1 ? "panic" : "shocked"}
            companionSide="right"
            dark
            accentColor={phase === 1 ? "#F59E0B" : "#FF3B30"}
            scaleFactor={SCALE_4K}
            delayFrames={6}
          >
            <ArticleScreenshot
              outletName="MINT TECH DESK"
              outletInitials="MT"
              outletColor="#FF3B30"
              dateLabel="INDIA 2022–2026"
              headlinePrefix="Startups cut 37K+ jobs; "
              highlightedPhrase="TCS down 23K+ in 2026"
              leadSnippet="3-4 batches compete while AI cuts hiring."
              sparklinePath="M6 12 L52 24 L108 38 L168 48"
              sparklineColor="#FF3B30"
              highlightColor="rgba(255, 59, 48, 0.34)"
              highlightDelayFrames={680}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        {/* PHASE 1: Stack of 3–4 Batches Crushing 1 Open Seat */}
        {phase === 1 ? (
          <DarkCard
            borderColor="rgba(245, 158, 11, 0.72)"
            bg="rgba(10, 10, 15, 0.9)"
            padding="52px 54px"
            style={{
              opacity: interpolate(squeezeEnter, [0, 0.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 38,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#FBBF24",
                }}
              >
                <ArrowUp size={44} color="#F59E0B" />
                CROWD UP
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#FF6961",
                }}
              >
                <ArrowDown size={44} color="#FF3B30" />
                JOBS DOWN
              </div>
            </div>

            {/* 4 Dropping Architectural Slabs (flat clean strips, no inner borders!) */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              {BATCH_LAYERS.map((b, idx) => {
                const enter = spring({
                  frame: frame - b.enterFrame,
                  fps,
                  config: SPRING_BOUNCY,
                });
                const dropY = interpolate(enter, [0, 1], [-80, 0]);
                const opacity = interpolate(enter, [0, 0.3], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const alpha = 0.14 + idx * 0.06;

                return (
                  <div
                    key={b.label}
                    style={{
                      width: "100%",
                      padding: "32px 42px",
                      borderRadius: 24,
                      backgroundColor: `rgba(245, 158, 11, ${alpha.toFixed(2)})`,
                      border: "3px solid rgba(245, 158, 11, 0.72)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      opacity,
                      transform: `translateY(${dropY.toFixed(1)}px)`,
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
                      {b.label}
                    </span>
                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: 40,
                        fontWeight: 900,
                        color: "#FDE68A",
                      }}
                    >
                      UNEMPLOYED
                    </span>
                  </div>
                );
              })}

              {/* 1 Overwhelmed Open Seat at the Bottom */}
              <div
                style={{
                  marginTop: 14,
                  padding: "36px 42px",
                  borderRadius: 26,
                  backgroundColor: "rgba(255, 59, 48, 0.22)",
                  border: "4px solid #FF3B30",
                  textAlign: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 64,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    letterSpacing: "-0.01em",
                  }}
                >
                  ALL FIGHTING FOR 1 SEAT
                </span>
              </div>
            </div>
          </DarkCard>
        ) : null}

        {/* PHASE 2: Big 3-Pillar Layoff Escalation Card */}
        {phase === 2 ? (
          <DarkCard
            borderColor="rgba(255, 59, 48, 0.72)"
            bg="rgba(10, 10, 15, 0.92)"
            padding="52px 54px"
            style={{
              opacity: interpolate(timelineEnter, [0, 0.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 40,
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 44,
                  fontWeight: 900,
                  color: "#FF6961",
                }}
              >
                INDIA TECH JOB LOSSES
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#67E8F9",
                }}
              >
                2022–2026
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 44,
                height: 760,
                padding: "20px 24px 0",
                borderBottom: "4px solid #2A2C3B",
              }}
            >
              {LAYOFF_BARS.map((bar) => {
                const enter = spring({
                  frame: frame - bar.enterFrame,
                  fps,
                  config: SPRING_SNAPPY,
                });
                const curH = Math.max(30, bar.height * enter);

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
                    <div
                      style={{
                        marginBottom: 18,
                        fontFamily: INTER_FONT,
                        fontSize: 72,
                        fontWeight: 900,
                        color: bar.color,
                        opacity: interpolate(enter, [0, 0.3], [0, 1], {
                          extrapolateLeft: "clamp",
                          extrapolateRight: "clamp",
                        }),
                      }}
                    >
                      {bar.value}
                    </div>

                    <div
                      style={{
                        width: "84%",
                        height: curH,
                        borderTopLeftRadius: 26,
                        borderTopRightRadius: 26,
                        background:
                          bar.color === "#FF3B30"
                            ? "linear-gradient(180deg, #FF3B30 0%, #7F1D1D 100%)"
                            : bar.color === "#F59E0B"
                              ? "linear-gradient(180deg, #F59E0B 0%, #78350F 100%)"
                              : "linear-gradient(180deg, #06B6D4 0%, #164E63 100%)",
                        border: `3.5px solid ${bar.color}`,
                        borderBottom: "none",
                      }}
                    />
                  </div>
                );
              })}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 44,
                padding: "30px 24px 0",
              }}
            >
              {LAYOFF_BARS.map((bar) => (
                <div key={bar.label} style={{ flex: 1, textAlign: "center" }}>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 44,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    {bar.label}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: INTER_FONT,
                      fontSize: 38,
                      fontWeight: 700,
                      color: "#94A3B8",
                    }}
                  >
                    {bar.sub}
                  </div>
                </div>
              ))}
            </div>
          </DarkCard>
        ) : null}
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
