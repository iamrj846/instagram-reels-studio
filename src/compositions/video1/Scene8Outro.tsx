import React from "react";
import { AlertTriangle, BellPlus, Crown, MessageCircle } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AnimatedCursor,
  LightExplainerScene,
  MicroStatCard,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { GoldBarSvg } from "./GoldBullionIcon";

/**
 * Scene 8 (106.36s - 122.12s / frames 3191 - 3664, total 473f):
 *   Beat 1 (0 - 105f): Retail Panic in Zone 2 + Fear Insight & Panic StickFigure in Zone 3
 *   Beat 2 (105 - 210f): Central Banks Long Game in Zone 2 + Lambi Baazi Card & ThumbsUp Figure in Zone 3
 *   Beat 3 (210 - 352f): Gold vs Dollar Debate in Zone 2 + Comment Poll Prompt & Thinking Figure in Zone 3
 *   Beat 4 (352 - 473f): EPILOGUE KEPT COMPLETELY INTACT
 */
export const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 105 ? 1 : frame < 210 ? 2 : frame < 352 ? 3 : 4;

  const panicCurve = interpolate(frame, [4, 88], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const longCurve = interpolate(frame, [108, 196], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const debatePop = spring({ frame: frame - 212, fps, config: SPRING_SNAPPY });

  const followClickFrame = 414;
  const isFollowed = frame >= followClickFrame;
  const followPop = spring({
    frame: frame - followClickFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock mood="panic" companionSide="right" delayFrames={8}>
        <MicroStatCard
          eyebrow="NEXT TIME PRICES DIP"
          pill="RETAIL"
          pillColor={COLORS.red}
          title="Most Traders Panic & Sell"
          detail="Reacting to short-term red candles"
          sparklinePath="M6 12 L34 32 L62 18 L90 42 L112 34"
          sparklineColor={COLORS.red}
        />
      </Zone3Dock>
    ) : beat === 2 ? (
      <Zone3Dock mood="thumbsUp" companionSide="left" delayFrames={108}>
        <MicroStatCard
          eyebrow="SMART MONEY RULE"
          pill="LAMBI BAAZI"
          pillColor={COLORS.green}
          title="Central Banks Think in Decades"
          detail="Dips become accumulation windows"
          sparklinePath="M6 44 L38 34 L72 22 L112 8"
          sparklineColor={COLORS.green}
        />
      </Zone3Dock>
    ) : beat === 3 ? (
      <Zone3Dock mood="think" companionSide="right" delayFrames={214}>
        <MicroStatCard
          eyebrow="YOUR PREDICTION"
          pill="COMMENT"
          pillColor={COLORS.blue}
          title="Drop Your Take Below"
          detail="Can Gold overtake US Dollar dominance?"
        />
      </Zone3Dock>
    ) : undefined;

  return (
    <LightExplainerScene zone3={zone3Node}>
      {/* BEAT 1: Retail Panic */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 24px",
                borderRadius: 999,
                backgroundColor: COLORS.red,
                color: "#FFFFFF",
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              <AlertTriangle size={20} />
              CROWD PANIC
            </div>
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: "#FFFFFF",
                border: `1.5px solid ${COLORS.lightBorder}`,
                color: COLORS.lightTextSecondary,
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              PRICE DIP
            </div>
          </div>

          <div style={{ position: "relative", width: 920, height: 310 }}>
            <svg width="920" height="310" viewBox="0 0 920 310" fill="none">
              {[65, 155, 245].map((y) => (
                <line
                  key={y}
                  x1="20"
                  y1={y}
                  x2="900"
                  y2={y}
                  stroke="rgba(17,17,17,0.08)"
                  strokeDasharray="8 8"
                />
              ))}
              <path
                d="M30 50 L190 180 L340 102 L510 240 L670 165 L880 272"
                stroke={COLORS.red}
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={1150}
                strokeDashoffset={1150 * (1 - panicCurve)}
              />
            </svg>
            {panicCurve > 0.7 ? (
              <div
                style={{
                  position: "absolute",
                  right: 36,
                  bottom: 56,
                  padding: "8px 16px",
                  borderRadius: 10,
                  backgroundColor: COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: MONO_FONT,
                  fontSize: 19,
                  fontWeight: 800,
                }}
              >
                PANIC SELL ↓
              </div>
            ) : null}
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 48,
              fontWeight: 800,
              color: COLORS.lightTextPrimary,
            }}
          >
            Short-Term Fear
          </div>
        </div>
      ) : null}

      {/* BEAT 2: Central Banks Play the Long Game */}
      {beat === 2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 24px",
                borderRadius: 999,
                backgroundColor: "#111111",
                color: COLORS.gold,
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              <Crown size={20} />
              CENTRAL BANKS
            </div>
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: "rgba(34, 169, 71, 0.14)",
                color: COLORS.green,
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              BUYING DIPS
            </div>
          </div>

          <div style={{ position: "relative", width: 920, height: 310 }}>
            <svg width="920" height="310" viewBox="0 0 920 310" fill="none">
              <path
                d="M30 272 L240 230 L450 176 L670 108 L885 36"
                stroke={COLORS.green}
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={1050}
                strokeDashoffset={1050 * (1 - longCurve)}
              />
              {longCurve > 0.85 ? (
                <circle cx="885" cy="36" r="17" fill={COLORS.green} />
              ) : null}
            </svg>
            <GoldBarSvg
              width={155}
              height={80}
              style={{ position: "absolute", right: 48, bottom: 16 }}
            />
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 52,
              fontWeight: 800,
              color: COLORS.green,
            }}
          >
            Playing the Long Game
          </div>
        </div>
      ) : null}

      {/* BEAT 3: Gold vs Dollar Debate */}
      {beat === 3 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            opacity: interpolate(debatePop, [0, 0.35], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: COLORS.blue,
              color: "#FFFFFF",
              fontFamily: MONO_FONT,
              fontSize: 21,
              fontWeight: 800,
            }}
          >
            <MessageCircle size={20} />
            GOLD VS DOLLAR
          </div>

          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
              gap: 22,
            }}
          >
            <div
              style={{
                padding: "40px 22px",
                borderRadius: 26,
                backgroundColor: "#FFF6D6",
                border: `3px solid ${COLORS.gold}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
              }}
            >
              <GoldBarSvg width={145} height={75} />
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 50,
                  fontWeight: 800,
                  color: "#8A5A00",
                }}
              >
                GOLD
              </span>
            </div>

            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.lightTextSecondary,
              }}
            >
              VS
            </div>

            <div
              style={{
                padding: "40px 22px",
                borderRadius: 26,
                backgroundColor: "#EAF7EE",
                border: `3px solid ${COLORS.green}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
              }}
            >
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 60,
                  fontWeight: 800,
                  color: COLORS.green,
                  lineHeight: 1.2,
                }}
              >
                $
              </span>
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 50,
                  fontWeight: 800,
                  color: "#176B30",
                }}
              >
                DOLLAR
              </span>
            </div>
          </div>
        </div>
      ) : null}

      {/* BEAT 4: Epilogue (KEPT INTACT) */}
      {beat === 4 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
            position: "relative",
          }}
        >
          <div
            style={{
              fontFamily: MONO_FONT,
              fontSize: 24,
              fontWeight: 800,
              color: COLORS.amber,
              letterSpacing: "0.08em",
            }}
          >
            DATA-BACKED FINANCE UPDATES
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 64,
              fontWeight: 800,
              color: COLORS.lightTextPrimary,
              textAlign: "center",
              lineHeight: 1.15,
            }}
          >
            Don&apos;t Miss the Next One
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 16,
              padding: "30px 68px",
              borderRadius: 999,
              backgroundColor: isFollowed ? COLORS.green : "#111111",
              color: "#FFFFFF",
              fontFamily: JAKARTA_FONT,
              fontSize: 48,
              fontWeight: 800,
              boxShadow: "0 20px 50px rgba(17,17,17,0.18)",
              scale: isFollowed
                ? String(interpolate(followPop, [0, 0.5, 1], [1, 1.08, 1]))
                : "1",
            }}
          >
            <BellPlus size={44} color={isFollowed ? "#FFFFFF" : COLORS.gold} />
            {isFollowed ? "FOLLOWING ✓" : "FOLLOW"}
          </div>

          <AnimatedCursor
            fromX={240}
            fromY={360}
            toX={490}
            toY={245}
            moveStartFrame={376}
            moveDurationFrames={32}
            clickFrame={followClickFrame}
          />
        </div>
      ) : null}
    </LightExplainerScene>
  );
};
