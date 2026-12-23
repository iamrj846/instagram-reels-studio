import React from "react";
import { AlertOctagon, ShieldAlert, ShieldCheck } from "lucide-react";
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
 * Scene 5 (1794..2250f, dur 464f): Minimum Amount Due Trap —
 * 5% Paid -> Interest-Free Toggle Killed -> 42%–45% APR + 18% GST from Day 1.
 * Full 1520px tactile mobile statement UI with zero nested clutter.
 */
export const Scene5MinDueTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isKilled = frame >= 165;
  const toggleSlide = interpolate(frame, [162, 178], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const penaltyPop = spring({
    frame: frame - 260,
    fps,
    config: SPRING_BOUNCY,
  });
  const gstPop = spring({
    frame: frame - 350,
    fps,
    config: SPRING_SNAPPY,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Video6PhotoBackdrop
        assetPath="videos/video-6/assets/bank-padlock.jpg"
        opacity={0.3}
        startScale={1.0}
        endScale={1.06}
        durationFrames={464}
      />

      <BlackExplainerScene
        paddingTop={1020}
        paddingBottom={340}
        paddingHorizontal={150}
        accentGlow={
          isKilled
            ? "radial-gradient(circle at 50% 62%, rgba(255, 59, 48, 0.22) 0%, rgba(0, 0, 0, 0) 68%)"
            : "radial-gradient(circle at 50% 62%, rgba(16, 185, 129, 0.16) 0%, rgba(0, 0, 0, 0) 68%)"
        }
        style={{ backgroundColor: "transparent" }}
        zone3={
          <Zone3Dock
            character="buddy"
            mood={isKilled ? "panic" : "think"}
            companionSide="left"
            dark
            accentColor={isKilled ? "#FF3B30" : "#10B981"}
            scaleFactor={SCALE_4K}
            delayFrames={4}
          >
            <ArticleScreenshot
              outletName="MONEYCONTROL"
              outletInitials="MC"
              outletColor="#FF3B30"
              dateLabel="RBI CARD RULES"
              headlinePrefix="Paying 5% min due "
              highlightedPhrase="kills interest-free grace"
              leadSnippet="42–45% APR + 18% GST applies from Day 1."
              sparklinePath="M6 46 L52 44 L106 18 L168 6"
              sparklineColor="#FF3B30"
              highlightColor="rgba(255, 59, 48, 0.36)"
              highlightDelayFrames={170}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        <DarkCard
          borderColor={
            isKilled ? "rgba(255, 59, 48, 0.85)" : "rgba(245, 158, 11, 0.72)"
          }
          bg="rgba(11, 10, 15, 0.94)"
          padding="54px 54px"
          style={{
            height: 1520,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 34,
          }}
        >
          {/* TOP: Card Statement Action */}
          <div
            style={{
              flex: 1,
              padding: "40px 44px",
              borderRadius: 30,
              backgroundColor: "rgba(245, 158, 11, 0.08)",
              border: "2.5px solid rgba(245, 158, 11, 0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FBBF24",
                }}
              >
                CREDIT CARD BILL DUE
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: INTER_FONT,
                  fontSize: 64,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                USER PAYS ONLY
              </div>
            </div>

            <div
              style={{
                padding: "28px 48px",
                borderRadius: 28,
                backgroundColor: "rgba(245, 158, 11, 0.2)",
                border: "3.5px solid #F59E0B",
                fontFamily: INTER_FONT,
                fontSize: 100,
                fontWeight: 900,
                color: "#FBBF24",
                lineHeight: 0.9,
              }}
            >
              5%
            </div>
          </div>

          {/* MIDDLE: Giant Interactive Toggle Flip (ON -> KILLED) */}
          <div
            style={{
              flex: 1.1,
              padding: "46px 48px",
              borderRadius: 32,
              backgroundColor: isKilled
                ? "rgba(255, 59, 48, 0.16)"
                : "rgba(16, 185, 129, 0.14)",
              border: `4px solid ${isKilled ? "#FF3B30" : "#10B981"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 28,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              {isKilled ? (
                <ShieldAlert size={66} color="#FF3B30" />
              ) : (
                <ShieldCheck size={66} color="#10B981" />
              )}
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                    color: isKilled ? "#FCA5A5" : "#6EE7B7",
                  }}
                >
                  INTEREST-FREE PERIOD
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: INTER_FONT,
                    fontSize: 64,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  {isKilled ? "KILLED INSTANTLY ×" : "ACTIVE SAFE ✓"}
                </div>
              </div>
            </div>

            {/* Tactile Pill Switch */}
            <div
              style={{
                width: 210,
                height: 108,
                borderRadius: 999,
                backgroundColor: isKilled ? "#FF3B30" : "#10B981",
                padding: 12,
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 999,
                  backgroundColor: "#FFFFFF",
                  transform: `translateX(${interpolate(toggleSlide, [0, 1], [102, 0]).toFixed(1)}px)`,
                }}
              />
            </div>
          </div>

          {/* BOTTOM: Day-1 Interest + GST Explosion */}
          <div
            style={{
              flex: 1.15,
              paddingTop: 32,
              borderTop: "3px solid #262636",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 32,
            }}
          >
            <div
              style={{
                opacity: interpolate(penaltyPop, [0, 0.3], [0.45, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `scale(${interpolate(penaltyPop, [0, 1], [0.95, 1]).toFixed(3)})`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 900,
                  color: "#FCA5A5",
                }}
              >
                <AlertOctagon size={38} color="#FF3B30" />
                FROM DAY 1 (NEW + OLD BILL)
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: INTER_FONT,
                  fontSize: 136,
                  fontWeight: 900,
                  color: "#FF3B30",
                  lineHeight: 0.9,
                }}
              >
                42%–45%
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: MONO_FONT,
                  fontSize: 44,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                ANNUAL INTEREST
              </div>
            </div>

            <div
              style={{
                textAlign: "right",
                opacity: interpolate(gstPop, [0, 0.3], [0.45, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 900,
                  color: "#FBBF24",
                }}
              >
                EXTRA TAX
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: INTER_FONT,
                  fontSize: 108,
                  fontWeight: 900,
                  color: "#F59E0B",
                  lineHeight: 0.9,
                }}
              >
                +18%
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: MONO_FONT,
                  fontSize: 44,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                GST PENALTY
              </div>
            </div>
          </div>
        </DarkCard>
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
