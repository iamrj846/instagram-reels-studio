import React from "react";
import { Lock, ShieldCheck } from "lucide-react";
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
import { ThreePhasedTowers } from "./Video4Visuals";

/**
 * Scene 6 (2431..3095f, dur 672f): Reason 03 — Cash-Rich Builders & Phased Towers (3D).
 */
export const Scene6PhasedTowers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const oldEnter = spring({
    frame: frame - 98,
    fps,
    config: SPRING_SNAPPY,
  });
  const listedEnter = spring({
    frame: frame - 268,
    fps,
    config: SPRING_SNAPPY,
  });
  const tower2Unlocked = frame >= 485;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <BlackExplainerScene
        paddingTop={1040}
        paddingBottom={340}
        accentGlow="radial-gradient(circle at 50% 62%, rgba(245, 158, 11, 0.17) 0%, rgba(0, 0, 0, 0) 68%)"
        zone3={
          <Zone3Dock
            character="buddy"
            mood="shield"
            companionSide="right"
            dark
            accentColor="#F59E0B"
            scaleFactor={SCALE_4K}
            delayFrames={6}
          >
            <ArticleScreenshot
              outletName="LIVEMINT"
              outletInitials="LM"
              outletColor="#F59E0B"
              dateLabel="CONSOLIDATION"
              headlinePrefix="Cash-rich builders "
              highlightedPhrase="open 1 tower at a time"
              leadSnippet="Zero debt pressure means higher prices every phase."
              sparklinePath="M6 44 L54 44 L106 24 L168 10"
              sparklineColor="#10B981"
              highlightColor="rgba(245, 158, 11, 0.34)"
              highlightDelayFrames={435}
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
          }}
        >
          {/* Large Clean Regime Contrast Cards */}
          <div style={{ width: "100%", display: "flex", gap: 28 }}>
            <div
              style={{
                flex: 1,
                padding: "34px 38px",
                borderRadius: 30,
                backgroundColor: "rgba(255, 59, 48, 0.12)",
                border: "3px solid rgba(255, 59, 48, 0.52)",
                opacity: interpolate(oldEnter, [0, 0.4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 34,
                  fontWeight: 900,
                  color: "#FF6961",
                }}
              >
                EARLIER BUILDERS
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: INTER_FONT,
                  fontSize: 48,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                Debt → Panic Cuts
              </div>
            </div>

            <div
              style={{
                flex: 1,
                padding: "34px 38px",
                borderRadius: 30,
                backgroundColor: "rgba(16, 185, 129, 0.14)",
                border: "3px solid rgba(16, 185, 129, 0.72)",
                opacity: interpolate(listedEnter, [0, 0.4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  fontFamily: MONO_FONT,
                  fontSize: 34,
                  fontWeight: 900,
                  color: "#34D399",
                }}
              >
                <ShieldCheck size={34} color="#10B981" />
                2026 LISTED
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: INTER_FONT,
                  fontSize: 48,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                Cash-Rich → Hold
              </div>
            </div>
          </div>

          {/* Giant 3D Phased Tower Showcase Card */}
          <DarkCard
            borderColor="rgba(245, 158, 11, 0.62)"
            bg="#08090D"
            padding="30px 34px 40px"
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
              }}
            >
              <ThreePhasedTowers
                width={1820}
                height={800}
                unlockTower2Frame={465}
              />
            </div>

            {/* Clean Divider + Bold Phase Status Row (no extra sub-boxes) */}
            <div
              style={{
                marginTop: 18,
                paddingTop: 28,
                borderTop: "3px solid #1E2230",
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 16,
                textAlign: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                    color: "#FBBF24",
                  }}
                >
                  TOWER 1
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: INTER_FONT,
                    fontSize: 40,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  SOLD ✓
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                    color: tower2Unlocked ? "#34D399" : "#94A3B8",
                  }}
                >
                  TOWER 2
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: INTER_FONT,
                    fontSize: 40,
                    fontWeight: 900,
                    color: tower2Unlocked ? "#10B981" : "#64748B",
                  }}
                >
                  {tower2Unlocked ? "HIGH RATE ↑" : "NEXT"}
                </div>
              </div>

              {["TOWER 3", "TOWER 4"].map((t) => (
                <div key={t}>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 36,
                      fontWeight: 900,
                      color: "#64748B",
                    }}
                  >
                    {t}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      fontFamily: INTER_FONT,
                      fontSize: 36,
                      fontWeight: 800,
                      color: "#64748B",
                    }}
                  >
                    <Lock size={30} /> LOCKED
                  </div>
                </div>
              ))}
            </div>
          </DarkCard>
        </div>
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
