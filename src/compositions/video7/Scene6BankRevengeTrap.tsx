import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnalystBuddy } from "../../components/AnalystBuddy";
import { ArticleScreenshot } from "../../components/ArticleScreenshot";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import {
  ThreeCreditCardDark3D,
  Video7AmbientParticles,
  Video7PhotoBackdrop,
} from "./Video7Visuals";

/**
 * Scene 6 (2560 -> 3178f): Bank Revenge Trap (Turnstile Denied + ICICI 75K / HDFC 50K + Previous Quarter Twist).
 * Center-Zone locked (paddingTop: 940, paddingBottom: 1080, paddingHorizontal: 220),
 * zero toy 3D models, instant snappy entrances, no slow ghost crossfades.
 */
export const Scene6BankRevengeTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beepDeclinedFrame = 183;
  const bankBarsStart = 224;
  const calendarStart = 382;
  const calendarFlipFrame = 425;
  const exclusionStart = 505;

  const isPhase1 = frame < bankBarsStart;
  const isPhase2 = frame >= bankBarsStart && frame < calendarStart;
  const isPhase3 = frame >= calendarStart;

  const shakeActive =
    frame >= beepDeclinedFrame && frame <= beepDeclinedFrame + 9;
  const shakeX = shakeActive ? Math.sin(frame * 3.1) * 20 : 0;
  const shakeY = shakeActive ? Math.cos(frame * 2.7) * 14 : 0;

  const isDeclined = frame >= beepDeclinedFrame;
  const declinedBurst = spring({
    frame: frame - beepDeclinedFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  const iciciFill = interpolate(
    frame,
    [bankBarsStart + 4, bankBarsStart + 52],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const hdfcFill = interpolate(
    frame,
    [bankBarsStart + 24, bankBarsStart + 72],
    [0, 0.67],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const isPreviousQtr = frame >= calendarFlipFrame;
  const flipSpring = spring({
    frame: frame - calendarFlipFrame,
    fps,
    config: SPRING_BOUNCY,
  });
  const exclusionScale = spring({
    frame: frame - exclusionStart,
    fps,
    config: SPRING_SNAPPY,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.pureBlack,
        overflow: "hidden",
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      <Video7PhotoBackdrop
        assetPath={
          isPhase1
            ? "images/video7/s5-turnstile-denied.jpg"
            : "images/video7/s6-gold-vault-cards.jpg"
        }
        opacity={isPhase1 ? 0.68 : 0.56}
        startScale={1.04}
        endScale={1.13}
        durationFrames={618}
        tintOverlay={
          isPhase1 && isDeclined
            ? "linear-gradient(180deg, rgba(6,6,8,0.82) 0%, rgba(72,8,8,0.44) 50%, rgba(6,6,8,0.88) 100%)"
            : "linear-gradient(180deg, rgba(6,6,8,0.84) 0%, rgba(10,12,20,0.42) 50%, rgba(6,6,8,0.88) 100%)"
        }
      />

      <Video7AmbientParticles
        color={isPhase1 && isDeclined ? "#FF3B30" : "#F59E0B"}
        count={24}
      />

      {/* PHASE 1: Turnstile Denied + Rohit + 3D Card + Huge Center-Zone DECLINED Banner */}
      {isPhase1 && (
        <AbsoluteFill
          style={{
            paddingTop: 940,
            paddingBottom: 1080,
            paddingLeft: 220,
            paddingRight: 220,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Top Row: Rohit (`AnalystBuddy`) + 3D Metallic Credit Card */}
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 40,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
              }}
            >
              <AnalystBuddy
                mood={isDeclined ? "shocked" : "think"}
                accentColor={isDeclined ? "#FF3B30" : "#38BDF8"}
                size={460}
                instant
              />
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 48,
                  fontWeight: 900,
                  color: isDeclined ? "#FCA5A5" : "#7DD3FC",
                  letterSpacing: 3,
                }}
              >
                {isDeclined ? "ACCESS BLOCKED" : "ROHIT AT GATE"}
              </div>
            </div>

            <ThreeCreditCardDark3D
              width={900}
              height={580}
              tapFrame={38}
              alarmFrame={beepDeclinedFrame}
            />
          </div>

          {/* Center-Zone Terminal Output Card */}
          <div
            style={{
              width: "100%",
              padding: "46px 64px",
              borderRadius: 44,
              background: isDeclined
                ? "rgba(80, 10, 12, 0.88)"
                : "rgba(10, 15, 24, 0.86)",
              border: `4px solid ${isDeclined ? "#FF3B30" : "#F59E0B"}`,
              boxShadow: isDeclined
                ? "0 28px 90px rgba(255, 59, 48, 0.45)"
                : "0 24px 68px rgba(0, 0, 0, 0.78)",
              textAlign: "center",
              transform: `scale(${
                isDeclined ? interpolate(declinedBurst, [0, 1], [1.14, 1]) : 1
              })`,
            }}
          >
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 48,
                fontWeight: 900,
                color: isDeclined ? "#FCA5A5" : "#FCD34D",
                letterSpacing: 5,
                marginBottom: 14,
              }}
            >
              {isDeclined ? "POS ERROR CODE: SPEND_LOW" : "SWIPING FOR ₹2 ENTRY..."}
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 138,
                fontWeight: 900,
                color: isDeclined ? "#FF3B30" : "#FFFFFF",
                lineHeight: 1.02,
              }}
            >
              {isDeclined ? "✕ DECLINED" : "CHECKING..."}
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 52,
                fontWeight: 800,
                color: "#F8FAFC",
                marginTop: 18,
              }}
            >
              {isDeclined
                ? "BANK RULE: SPEND THRESHOLD NOT MET"
                : "VALIDATING QUARTERLY CARD SPEND"}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 2: Center-Zone Bank Spend Threshold Bars (ICICI ₹75,000 vs HDFC ₹50,000) */}
      {isPhase2 && (
        <AbsoluteFill
          style={{
            paddingTop: 940,
            paddingBottom: 1080,
            paddingLeft: 220,
            paddingRight: 220,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 50,
                fontWeight: 900,
                color: "#FBBF24",
                letterSpacing: 5,
              }}
            >
              NEW BANK GATES • 2026 RULES
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 82,
                fontWeight: 900,
                color: "#FFFFFF",
                marginTop: 8,
              }}
            >
              QUARTERLY SPEND LOCK
            </div>
          </div>

          {/* Two Tall Histogram Bars comfortably sized inside Center Zone */}
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
              gap: 150,
              height: 1060,
              paddingBottom: 20,
            }}
          >
            {/* ICICI ₹75,000 */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: 560,
              }}
            >
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 108,
                  fontWeight: 900,
                  color: "#FF6B5B",
                  marginBottom: 20,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                ₹{Math.round(iciciFill * 75000).toLocaleString("en-IN")}
              </div>
              <div
                style={{
                  width: 340,
                  height: 660,
                  borderRadius: 34,
                  background: "rgba(255,255,255,0.06)",
                  border: "3px solid rgba(255, 59, 48, 0.5)",
                  display: "flex",
                  alignItems: "flex-end",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: `${iciciFill * 100}%`,
                    background:
                      "linear-gradient(180deg, #FF3B30 0%, #991B1B 100%)",
                    boxShadow: "0 0 40px rgba(255, 59, 48, 0.45)",
                  }}
                />
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 60,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  marginTop: 26,
                }}
              >
                ICICI BANK
              </div>
            </div>

            {/* HDFC ₹50,000 */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: 560,
              }}
            >
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 108,
                  fontWeight: 900,
                  color: "#FBBF24",
                  marginBottom: 20,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                ₹{Math.round((hdfcFill / 0.67) * 50000).toLocaleString("en-IN")}
              </div>
              <div
                style={{
                  width: 340,
                  height: 660,
                  borderRadius: 34,
                  background: "rgba(255,255,255,0.06)",
                  border: "3px solid rgba(245, 158, 11, 0.5)",
                  display: "flex",
                  alignItems: "flex-end",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: `${hdfcFill * 100}%`,
                    background:
                      "linear-gradient(180deg, #F59E0B 0%, #92400E 100%)",
                    boxShadow: "0 0 40px rgba(245, 158, 11, 0.4)",
                  }}
                />
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 60,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  marginTop: 26,
                }}
              >
                HDFC REGALIA
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 54,
              fontWeight: 800,
              color: "#E2E8F0",
              textAlign: "center",
            }}
          >
            NO FREE ENTRY ON ZERO-SPEND CARDS ANYMORE
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 3: Calendar Twist + Article + Excluded Categories in Center Zone */}
      {isPhase3 && (
        <AbsoluteFill
          style={{
            paddingTop: 940,
            paddingBottom: 1080,
            paddingLeft: 220,
            paddingRight: 220,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Press verification */}
          <div style={{ width: "100%", maxWidth: 1640 }}>
            <ArticleScreenshot
              outletName="ECONOMIC TIMES"
              outletInitials="ET"
              outletColor="#DC2626"
              dateLabel="BANK CIRCULAR • 2026"
              headlinePrefix="Spend ₹75,000 in "
              highlightedPhrase="previous calendar quarter only;"
              headlineSuffix=" rent & wallet excluded"
              leadSnippet="Same-day or current-month shopping does not unlock immediate lounge entry."
              highlightColor="rgba(56, 189, 248, 0.34)"
              scaleFactor={1.7}
              instant
              focusMode
            />
          </div>

          {/* Crisp Calendar Flip Widget */}
          <div
            style={{
              width: "100%",
              padding: "48px 56px",
              borderRadius: 44,
              background: isPreviousQtr
                ? "rgba(8, 38, 28, 0.86)"
                : "rgba(54, 14, 16, 0.86)",
              border: `4px solid ${isPreviousQtr ? "#10B981" : "#FF3B30"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `scale(${
                isPreviousQtr ? interpolate(flipSpring, [0, 1], [0.92, 1]) : 1
              })`,
              boxShadow: "0 24px 70px rgba(0,0,0,0.78)",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 48,
                  fontWeight: 900,
                  color: isPreviousQtr ? "#6EE7B7" : "#FCA5A5",
                  letterSpacing: 3,
                }}
              >
                {isPreviousQtr ? "REQUIRED WINDOW" : "COMMON MISTAKE"}
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 78,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  marginTop: 8,
                }}
              >
                {isPreviousQtr
                  ? "PREVIOUS QUARTER ✓"
                  : "CURRENT QUARTER ✕"}
              </div>
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 112,
                fontWeight: 900,
                color: isPreviousQtr ? "#10B981" : "#FF3B30",
              }}
            >
              {isPreviousQtr ? "✓" : "✕"}
            </div>
          </div>

          {/* Excluded Categories Row (`>=48px`) */}
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              gap: 32,
              opacity: frame >= exclusionStart ? 1 : 0.28,
              transform: `scale(${
                frame >= exclusionStart
                  ? interpolate(exclusionScale, [0, 1], [0.92, 1])
                  : 1
              })`,
            }}
          >
            {["✕ RENT", "✕ WALLET", "✕ GOVT TAX"].map((label) => (
              <div
                key={label}
                style={{
                  flex: 1,
                  padding: "32px 24px",
                  borderRadius: 28,
                  background: "rgba(69, 10, 10, 0.85)",
                  border: "3px solid rgba(255, 59, 48, 0.72)",
                  textAlign: "center",
                  fontFamily: MONO_FONT,
                  fontSize: 50,
                  fontWeight: 900,
                  color: "#FCA5A5",
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
