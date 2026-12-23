import React from "react";
import { Code2, Headphones, ShieldCheck, Zap } from "lucide-react";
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
import { ThreeAICore3D, Video5PhotoBackdrop } from "./Video5Visuals";

const ENTRY_TASKS = [
  { label: "BASIC CODING", Icon: Code2, flipFrame: 152 },
  { label: "TESTING / QA", Icon: ShieldCheck, flipFrame: 174 },
  { label: "TECH SUPPORT", Icon: Headphones, flipFrame: 196 },
];

/**
 * Scene 4 (2243..2721f, dur 486f): AI Halves Entry Tasks -> 1 Senior + AI = 3X Output.
 */
export const Scene4AIAutomationLeverage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = frame < 237 ? 1 : 2;
  const eqEnter = spring({
    frame: frame - 237,
    fps,
    config: SPRING_BOUNCY,
  });

  // Cyber-Cyan AI Scanner Beam sweeping down through tasks (146..212)
  const beamY = interpolate(frame, [144, 212], [-40, 820], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const showBeam = frame >= 142 && frame <= 218;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Video5PhotoBackdrop
        assetPath="videos/video-5/assets/s4-01-ai-architect.jpg"
        opacity={0.54}
        startScale={1.0}
        endScale={1.07}
        durationFrames={486}
      />

      <BlackExplainerScene
        paddingTop={1040}
        paddingBottom={340}
        paddingHorizontal={150}
        accentGlow="radial-gradient(circle at 50% 62%, rgba(6, 182, 212, 0.2) 0%, rgba(0, 0, 0, 0) 68%)"
        style={{ backgroundColor: "transparent" }}
        zone3={
          <Zone3Dock
            character="buddy"
            mood={phase === 1 ? "shocked" : "thumbsUp"}
            companionSide="right"
            dark
            accentColor="#06B6D4"
            scaleFactor={SCALE_4K}
            delayFrames={6}
          >
            <ArticleScreenshot
              outletName="FINANCIAL EXPRESS"
              outletInitials="FE"
              outletColor="#06B6D4"
              dateLabel="NASSCOM AI"
              headlinePrefix="AI cuts time in half; "
              highlightedPhrase="seniors hit 3X output"
              leadSnippet="Firms prefer AI-ready pros from Day 1."
              sparklinePath="M6 46 L52 38 L108 18 L168 8"
              sparklineColor="#06B6D4"
              highlightColor="rgba(6, 182, 212, 0.36)"
              highlightDelayFrames={250}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        {/* PHASE 1: Entry Tasks + AI Scanner Beam */}
        {phase === 1 ? (
          <div
            style={{
              width: "100%",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: 30,
              overflow: "hidden",
            }}
          >
            {ENTRY_TASKS.map((t, idx) => {
              const enter = spring({
                frame: frame - (12 + idx * 28),
                fps,
                config: SPRING_SNAPPY,
              });
              const isAutomated = frame >= t.flipFrame;
              const Icon = t.Icon;

              return (
                <div
                  key={t.label}
                  style={{
                    opacity: interpolate(enter, [0, 0.4], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    transform: `translateY(${interpolate(enter, [0, 1], [40, 0]).toFixed(1)}px)`,
                  }}
                >
                  <DarkCard
                    borderColor={
                      isAutomated
                        ? "rgba(6, 182, 212, 0.9)"
                        : "rgba(148, 163, 184, 0.45)"
                    }
                    bg={
                      isAutomated
                        ? "rgba(8, 22, 30, 0.94)"
                        : "rgba(12, 13, 18, 0.9)"
                    }
                    padding="46px 52px"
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
                          gap: 26,
                        }}
                      >
                        <Icon
                          size={58}
                          color={isAutomated ? "#06B6D4" : "#94A3B8"}
                        />
                        <span
                          style={{
                            fontFamily: INTER_FONT,
                            fontSize: 60,
                            fontWeight: 900,
                            color: "#FFFFFF",
                          }}
                        >
                          {t.label}
                        </span>
                      </div>

                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 10,
                          fontFamily: MONO_FONT,
                          fontSize: 44,
                          fontWeight: 900,
                          color: isAutomated ? "#67E8F9" : "#64748B",
                        }}
                      >
                        {isAutomated ? <Zap size={40} color="#06B6D4" /> : null}
                        {isAutomated ? "AI: ½ TIME" : "FRESHER"}
                      </div>
                    </div>
                  </DarkCard>
                </div>
              );
            })}

            {showBeam ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: beamY,
                  height: 16,
                  background:
                    "linear-gradient(90deg, rgba(6,182,212,0) 0%, #06B6D4 50%, rgba(139,92,246,0) 100%)",
                  boxShadow: "0 0 64px 20px rgba(6, 182, 212, 0.85)",
                  pointerEvents: "none",
                }}
              />
            ) : null}
          </div>
        ) : null}

        {/* PHASE 2: 3D AI Core + Massive 1 SENIOR + AI = 3X OUTPUT Card */}
        {phase === 2 ? (
          <DarkCard
            borderColor="rgba(16, 185, 129, 0.78)"
            bg="rgba(9, 14, 18, 0.92)"
            padding="46px 52px"
            style={{
              opacity: interpolate(eqEnter, [0, 0.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `scale(${interpolate(eqEnter, [0, 1], [0.92, 1]).toFixed(3)})`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 32,
              }}
            >
              {/* Left: Live 3D Orbital AI Core */}
              <div style={{ flexShrink: 0 }}>
                <ThreeAICore3D width={460} height={460} />
              </div>

              {/* Right: Giant Output Equation */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 40,
                    fontWeight: 900,
                    color: "#67E8F9",
                    letterSpacing: "0.04em",
                  }}
                >
                  NEW HIRING FORMULA
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontFamily: INTER_FONT,
                    fontSize: 72,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 1.05,
                  }}
                >
                  1 SENIOR + AI
                </div>
                <div
                  style={{
                    marginTop: 18,
                    fontFamily: INTER_FONT,
                    fontSize: 136,
                    fontWeight: 900,
                    color: "#10B981",
                    lineHeight: 0.94,
                  }}
                >
                  = 3X WORK
                </div>
                <div
                  style={{
                    marginTop: 16,
                    fontFamily: MONO_FONT,
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#A7F3D0",
                  }}
                >
                  ZERO TRAINING DELAY
                </div>
              </div>
            </div>
          </DarkCard>
        ) : null}
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
