import React from "react";
import { AlertTriangle, Crown, TrendingDown } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  DarkHookScene,
  MicroStatCard,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { GoldBarSvg } from "./GoldBullionIcon";

/**
 * Scene 1 (0 - 9.02s / frames 0 - 271):
 * Cover-ready Hook Scene:
 *   Frame 0+ already displays a bold, high-contrast cover composition:
 *     - Row 2 (First half, below subtitles): Market alert + panicking stick figure
 *     - Row 3 (Second half): Bold Cover Title ("GOLD PANICS. WHO'S BUYING?") +
 *       plunging red gold chart + glowing gold bullion pyramid
 *   Beat 2 (115 - 210f): Full 6-bar bullion pyramid ("Quietly Buying Record Gold")
 *   Beat 3 (210 - 271f): Giant "CHINA" reveal
 */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBeat2 = frame >= 115;
  const isBeat3 = frame >= 210;

  // Starts partially drawn at frame 0 so Frame 0 works as a complete cover
  const lineProgress = interpolate(frame, [0, 88], [0.42, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panicOut = interpolate(frame, [104, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pyramidSpring = spring({
    frame: frame - 115,
    fps,
    config: SPRING_SNAPPY,
  });

  const chinaSpring = spring({
    frame: frame - 210,
    fps,
    config: SPRING_BOUNCY,
  });

  const floatY = Math.sin(frame / 12) * 5;

  const supportingRow = !isBeat2 ? (
    <Zone3Dock mood="panic" dark companionSide="right" instant>
      <MicroStatCard
        dark
        eyebrow="GLOBAL GOLD ALERT"
        pill="PANIC"
        pillColor={COLORS.red}
        title="World Panics, One Buyer Rises"
        detail="Silent historic buying during a global sell-off"
        sparklinePath="M6 10 L30 16 L54 14 L78 32 L112 46"
        sparklineColor="#FF4D42"
      />
    </Zone3Dock>
  ) : (
    <Zone3Dock
      mood="pointDown"
      dark
      companionSide="left"
      accentColor={COLORS.gold}
      delayFrames={118}
    >
      <MicroStatCard
        dark
        eyebrow="HISTORIC ACCUMULATION"
        pill={isBeat3 ? "CHINA" : "RECORD"}
        pillColor={COLORS.amber}
        title="Biggest Buying Streak in History"
        detail="Stepping in while global markets panic"
        sparklinePath="M6 46 L34 38 L62 28 L88 18 L112 8"
        sparklineColor={COLORS.gold}
      />
    </Zone3Dock>
  );

  return (
    <DarkHookScene
      zone3={supportingRow}
      accentGlow={
        !isBeat2
          ? "radial-gradient(circle at 50% 66%, rgba(217, 45, 32, 0.28) 0%, rgba(17, 17, 17, 0) 64%)"
          : "radial-gradient(circle at 50% 66%, rgba(229, 169, 26, 0.28) 0%, rgba(17, 17, 17, 0) 65%)"
      }
    >
      {/* BEAT 1: Cover-Ready Strong Hook */}
      {!isBeat2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            opacity: panicOut,
          }}
        >
          {/* Cover Pills */}
          <div style={{ display: "flex", gap: 14 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "rgba(217, 45, 32, 0.2)",
                border: "2px solid rgba(255, 92, 82, 0.7)",
                color: "#FF6B63",
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              <AlertTriangle size={22} />
              GOLD CRASH?
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "rgba(229, 169, 26, 0.16)",
                border: "2px solid rgba(229, 169, 26, 0.6)",
                color: COLORS.gold,
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              <Crown size={21} />
              SECRET BUYER
            </div>
          </div>

          {/* Bold Cover Headline */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 78,
                fontWeight: 800,
                letterSpacing: "-0.035em",
                lineHeight: 1.02,
                color: "#FFFFFF",
              }}
            >
              WORLD <span style={{ color: "#FF5247" }}>PANICS.</span>
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 78,
                fontWeight: 800,
                letterSpacing: "-0.035em",
                lineHeight: 1.04,
                color: COLORS.gold,
              }}
            >
              WHO&apos;S BUYING?
            </div>
          </div>

          {/* Split Cover Stage: Red Crash Chart + Gold Bullion Stack */}
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1.2fr 0.9fr",
              gap: 24,
              alignItems: "center",
            }}
          >
            {/* Left: Falling Gold Chart */}
            <div
              style={{
                position: "relative",
                height: 290,
                borderRadius: 24,
                backgroundColor: "rgba(255,255,255,0.03)",
                border: "1.5px solid rgba(255,255,255,0.1)",
                padding: "18px 20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#B8B8C0",
                  }}
                >
                  SPOT GOLD
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    fontFamily: MONO_FONT,
                    fontSize: 18,
                    fontWeight: 800,
                    color: "#FF6B63",
                  }}
                >
                  <TrendingDown size={18} />
                  FALLING
                </span>
              </div>
              <svg width="100%" height="215" viewBox="0 0 460 215" fill="none">
                <defs>
                  <linearGradient id="coverPanicFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(255, 77, 66, 0.36)" />
                    <stop offset="100%" stopColor="rgba(255, 77, 66, 0)" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 28 L88 46 L156 38 L232 92 L308 82 L380 144 L444 184 L444 210 L12 210 Z"
                  fill="url(#coverPanicFill)"
                  opacity={lineProgress}
                />
                <path
                  d="M12 28 L88 46 L156 38 L232 92 L308 82 L380 144 L444 184"
                  stroke="#FF4D42"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={620}
                  strokeDashoffset={620 * (1 - lineProgress)}
                />
                {lineProgress > 0.78 ? (
                  <circle cx="444" cy="184" r="11" fill="#FF4D42" />
                ) : null}
              </svg>
            </div>

            {/* Right: Bullion Pyramid Preview */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                translate: `0px ${floatY.toFixed(1)}px`,
              }}
            >
              <GoldBarSvg width={155} height={80} />
              <div style={{ display: "flex", gap: 8, marginTop: -16 }}>
                <GoldBarSvg width={155} height={80} />
                <GoldBarSvg width={155} height={80} />
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: MONO_FONT,
                  fontSize: 18,
                  fontWeight: 800,
                  color: COLORS.gold,
                  letterSpacing: "0.06em",
                }}
              >
                HISTORIC BUYING
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* BEAT 2 & 3: Bullion Pyramid + CHINA Reveal */}
      {isBeat2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 26,
            opacity: interpolate(pyramidSpring, [0, 0.35], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: String(interpolate(pyramidSpring, [0, 1], [0.86, 1])),
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              translate: `0px ${floatY.toFixed(1)}px`,
            }}
          >
            <GoldBarSvg width={200} height={102} />
            <div style={{ display: "flex", gap: 12, marginTop: -20 }}>
              <GoldBarSvg width={200} height={102} />
              <GoldBarSvg width={200} height={102} />
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: -20 }}>
              <GoldBarSvg width={200} height={102} />
              <GoldBarSvg width={200} height={102} />
              <GoldBarSvg width={200} height={102} />
            </div>
          </div>

          {isBeat3 ? (
            <div
              style={{
                textAlign: "center",
                scale: String(interpolate(chinaSpring, [0, 1], [0.78, 1])),
                opacity: interpolate(chinaSpring, [0, 0.4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 144,
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  color: "#FFFFFF",
                  lineHeight: 0.95,
                }}
              >
                CHINA
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: MONO_FONT,
                  fontSize: 22,
                  fontWeight: 800,
                  color: COLORS.gold,
                  letterSpacing: "0.08em",
                }}
              >
                QUIETLY ACCUMULATING RESERVES
              </div>
            </div>
          ) : (
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 50,
                fontWeight: 800,
                color: "#EAE6DA",
                textAlign: "center",
              }}
            >
              Quietly Buying Record Gold
            </div>
          )}
        </div>
      ) : null}
    </DarkHookScene>
  );
};
