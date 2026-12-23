import React from "react";
import { ArrowRight, Clock, User } from "lucide-react";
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

/**
 * Scene 4 (1394..1794f, dur 408f): CIBIL Report — 50% Gen Z Matrix, Avg Debt Doubled (₹31K -> ₹65K), 28% in 3 Months.
 * Full-height 1520px scorecard with zero empty delays.
 */
export const Scene4GenZDebtSurge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const litCount = Math.round(
    interpolate(frame, [10, 75], [0, 20], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const avgDebt = Math.round(
    interpolate(frame, [120, 215], [31000, 65000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const youthEnter = spring({
    frame: frame - 245,
    fps,
    config: SPRING_BOUNCY,
  });
  const doubleEnter = spring({
    frame: frame - 115,
    fps,
    config: SPRING_SNAPPY,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Video6PhotoBackdrop
        assetPath="videos/video-6/assets/night-youth.jpg"
        opacity={0.44}
        startScale={1.0}
        endScale={1.07}
        durationFrames={408}
      />

      <BlackExplainerScene
        paddingTop={1020}
        paddingBottom={340}
        paddingHorizontal={150}
        accentGlow="radial-gradient(circle at 50% 62%, rgba(6, 182, 212, 0.18) 0%, rgba(0, 0, 0, 0) 68%)"
        style={{ backgroundColor: "transparent" }}
        zone3={
          <Zone3Dock
            character="buddy"
            mood="shocked"
            companionSide="right"
            dark
            accentColor="#06B6D4"
            scaleFactor={SCALE_4K}
            delayFrames={4}
          >
            <ArticleScreenshot
              outletName="TRANSUNION CIBIL"
              outletInitials="CB"
              outletColor="#06B6D4"
              dateLabel="CIBIL REPORT"
              headlinePrefix="50% new users Gen Z; "
              highlightedPhrase="debt doubles to ₹65K"
              leadSnippet="28% trapped in ₹25K+ debt within 3 months."
              sparklinePath="M6 46 L56 36 L112 20 L168 8"
              sparklineColor="#06B6D4"
              highlightColor="rgba(6, 182, 212, 0.34)"
              highlightDelayFrames={140}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        <DarkCard
          borderColor="rgba(6, 182, 212, 0.7)"
          bg="rgba(10, 12, 18, 0.92)"
          padding="50px 54px"
          style={{
            height: 1520,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* TOP: 50% Gen Z User Matrix (10x4 icons — 20 Cyan / 20 Slate) */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#67E8F9",
                }}
              >
                NEW CREDIT CARD USERS
              </span>
              <span
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 108,
                  fontWeight: 900,
                  color: "#06B6D4",
                  lineHeight: 0.9,
                }}
              >
                50% GEN Z
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(10, 1fr)",
                gap: 16,
              }}
            >
              {Array.from({ length: 40 }).map((_, idx) => {
                const isGenZ = idx < litCount;
                return (
                  <div
                    key={idx}
                    style={{
                      height: 74,
                      borderRadius: 14,
                      backgroundColor: isGenZ
                        ? "rgba(6, 182, 212, 0.2)"
                        : "#141622",
                      border: `2.5px solid ${isGenZ ? "#06B6D4" : "#272A3C"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <User
                      size={42}
                      color={isGenZ ? "#67E8F9" : "#475569"}
                      strokeWidth={2.5}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* MIDDLE: Avg Debt per User Doubling (₹31,000 -> ₹65,000) */}
          <div
            style={{
              paddingTop: 34,
              paddingBottom: 34,
              borderTop: "3px solid #222638",
              borderBottom: "3px solid #222638",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: interpolate(doubleEnter, [0, 0.3], [0.5, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 900,
                  color: "#94A3B8",
                }}
              >
                PREVIOUS AVG
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: INTER_FONT,
                  fontSize: 78,
                  fontWeight: 900,
                  color: "#CBD5E1",
                }}
              >
                ₹31,000
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#FBBF24",
                }}
              >
                2X+
              </span>
              <ArrowRight size={76} color="#F59E0B" strokeWidth={3} />
            </div>

            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 900,
                  color: "#FBBF24",
                }}
              >
                CURRENT AVG
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: INTER_FONT,
                  fontSize: 108,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  fontVariantNumeric: "tabular-nums",
                  lineHeight: 0.94,
                }}
              >
                ₹{avgDebt.toLocaleString("en-IN")}
              </div>
            </div>
          </div>

          {/* BOTTOM: 28% Youth Trapped in 3 Months Banner */}
          <div
            style={{
              padding: "40px 44px",
              borderRadius: 28,
              backgroundColor: "rgba(255, 59, 48, 0.16)",
              border: "3.5px solid #FF3B30",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
              opacity: interpolate(youthEnter, [0, 0.35], [0.55, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `scale(${interpolate(youthEnter, [0, 1], [0.96, 1]).toFixed(3)})`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
              <Clock size={68} color="#FF3B30" />
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                    color: "#FCA5A5",
                  }}
                >
                  IN JUST 3 MONTHS
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: INTER_FONT,
                    fontSize: 56,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  ₹25,000+ Debt Trap
                </div>
              </div>
            </div>

            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 112,
                fontWeight: 900,
                color: "#FF3B30",
                lineHeight: 0.9,
              }}
            >
              28%
            </div>
          </div>
        </DarkCard>
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
