import React from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  LightExplainerScene,
  MicroStatCard,
  NewsClipping,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { GoldBarSvg } from "./GoldBullionIcon";

/**
 * Scene 5 (55.46s - 73.40s / frames 1664 - 2202, total 538f):
 *   Beat 1 (0 - 170f): US Treasury Bonds Clue in Zone 2 + Thinking StickFigure in Zone 3
 *   Beat 2 (170 - 340f): Dual-Flow Rotation in Zone 2 + Rotation Insight & Pointing Figure in Zone 3
 *   Beat 3 (340 - 538f): $563.9B Treasury Chart in Zone 2 + Treasury Flows Clipping & Shocked Figure in Zone 3
 */
export const Scene5Treasuries: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBeat1 = frame < 170;
  const isBeat2 = frame >= 170 && frame < 340;
  const isBeat3 = frame >= 340;

  const qPop = spring({ frame: frame - 8, fps, config: SPRING_BOUNCY });
  const goldRise = interpolate(frame, [175, 275], [0, -36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bondFall = interpolate(frame, [215, 315], [0, 42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dropLine = interpolate(frame, [346, 445], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lowBadge = spring({ frame: frame - 445, fps, config: SPRING_SNAPPY });

  const zone3Node = isBeat1 ? (
    <Zone3Dock mood="think" companionSide="right" delayFrames={12}>
      <MicroStatCard
        eyebrow="THE BIG QUESTION"
        pill="WHY NOW?"
        pillColor={COLORS.blue}
        title="Why Is China Buying So Fast?"
        detail="The answer sits inside US bond holdings"
        sparklinePath="M6 26 L36 26 L68 20 L112 40"
        sparklineColor={COLORS.blue}
      />
    </Zone3Dock>
  ) : isBeat2 ? (
    <Zone3Dock mood="pointDown" companionSide="left" delayFrames={174}>
      <MicroStatCard
        eyebrow="CAPITAL SHIFT"
        pill="ROTATION"
        pillColor="#111111"
        title="Dumping Paper, Stacking Gold"
        detail="Simultaneous US Treasury sell-off & gold build"
        sparklinePath="M6 12 L40 20 L76 34 L112 46"
        sparklineColor={COLORS.red}
      />
    </Zone3Dock>
  ) : (
    <Zone3Dock mood="shocked" companionSide="right" delayFrames={344}>
      <NewsClipping
        compact
        masthead="TREASURY FLOWS WIRE"
        dateTag="2008 LOW"
        badgeLabel="SELL-OFF"
        badgeColor="#111111"
        headlinePrefix="Holdings cut to "
        highlightedPhrase="$563.9B — lowest since 2008"
        delayFrames={344}
        highlightDelayFrames={425}
      />
    </Zone3Dock>
  );

  return (
    <LightExplainerScene zone3={zone3Node}>
      {/* BEAT 1 */}
      {isBeat1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 26,
            scale: String(interpolate(qPop, [0, 1], [0.86, 1])),
          }}
        >
          <div
            style={{
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: COLORS.blue,
              color: "#FFFFFF",
              fontFamily: MONO_FONT,
              fontSize: 21,
              fontWeight: 800,
            }}
          >
            THE HIDDEN CLUE
          </div>

          <div
            style={{
              width: 150,
              height: 150,
              borderRadius: 36,
              backgroundColor: "#111111",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 18px 46px rgba(17,17,17,0.16)",
            }}
          >
            <FileText size={78} color={COLORS.gold} />
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 64,
              fontWeight: 800,
              color: COLORS.lightTextPrimary,
              letterSpacing: "-0.03em",
              textAlign: "center",
            }}
          >
            US Treasury Bonds
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              padding: "12px 24px",
              borderRadius: 16,
              backgroundColor: "#FFFFFF",
              border: `1.5px solid ${COLORS.lightBorder}`,
              fontFamily: MONO_FONT,
              fontSize: 21,
              fontWeight: 800,
              color: COLORS.lightTextSecondary,
            }}
          >
            <span>US BONDS</span>
            <ArrowRight size={20} color={COLORS.red} />
            <span style={{ color: "#8A5A00" }}>PHYSICAL GOLD</span>
          </div>
        </div>
      ) : null}

      {/* BEAT 2 */}
      {isBeat2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              fontFamily: MONO_FONT,
              fontSize: 21,
              fontWeight: 800,
              color: COLORS.lightTextSecondary,
              letterSpacing: "0.08em",
            }}
          >
            CHINA RESERVE ROTATION
          </div>

          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 30,
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
                translate: `0px ${goldRise.toFixed(1)}px`,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 22px",
                  borderRadius: 999,
                  backgroundColor: COLORS.green,
                  color: "#FFFFFF",
                  fontFamily: JAKARTA_FONT,
                  fontSize: 28,
                  fontWeight: 800,
                }}
              >
                <ArrowUpRight size={28} />
                BUYING GOLD
              </div>
              <GoldBarSvg width={215} height={112} />
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
                translate: `0px ${bondFall.toFixed(1)}px`,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 22px",
                  borderRadius: 999,
                  backgroundColor: COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: JAKARTA_FONT,
                  fontSize: 28,
                  fontWeight: 800,
                }}
              >
                <ArrowDownRight size={28} />
                SELLING BONDS
              </div>
              <div
                style={{
                  width: 215,
                  height: 116,
                  borderRadius: 20,
                  backgroundColor: "#FFFFFF",
                  border: "3px solid #D92D20",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: MONO_FONT,
                  fontSize: 21,
                  fontWeight: 800,
                  color: COLORS.red,
                }}
              >
                US TREASURY
                <span style={{ fontSize: 17, color: COLORS.lightTextSecondary }}>
                  OFFLOADING ↓
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* BEAT 3 */}
      {isBeat3 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 19,
                  fontWeight: 800,
                  color: COLORS.lightTextSecondary,
                }}
              >
                CHINA US TREASURY HOLDINGS
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 82,
                  fontWeight: 800,
                  color: COLORS.lightTextPrimary,
                  letterSpacing: "-0.04em",
                  lineHeight: 1,
                  marginTop: 4,
                }}
              >
                $563.9B
              </div>
            </div>

            <div
              style={{
                opacity: interpolate(lowBadge, [0, 0.4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                scale: String(interpolate(lowBadge, [0, 1], [0.84, 1])),
                backgroundColor: COLORS.red,
                color: "#FFFFFF",
                padding: "12px 22px",
                borderRadius: 14,
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              LOWEST SINCE 2008
            </div>
          </div>

          <svg width="940" height="310" viewBox="0 0 940 310" fill="none">
            <defs>
              <linearGradient id="bondRed4" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(217, 45, 32, 0.28)" />
                <stop offset="100%" stopColor="rgba(217, 45, 32, 0)" />
              </linearGradient>
            </defs>
            <line
              x1="20"
              y1="262"
              x2="920"
              y2="262"
              stroke="rgba(17,17,17,0.2)"
              strokeDasharray="8 8"
            />
            <path
              d="M30 40 L205 64 L375 106 L545 158 L720 212 L895 262 L895 305 L30 305 Z"
              fill="url(#bondRed4)"
              opacity={dropLine}
            />
            <path
              d="M30 40 L205 64 L375 106 L545 158 L720 212 L895 262"
              stroke={COLORS.red}
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={1000}
              strokeDashoffset={1000 * (1 - dropLine)}
            />
            {dropLine > 0.85 ? (
              <circle cx="895" cy="262" r="16" fill={COLORS.red} />
            ) : null}
          </svg>
        </div>
      ) : null}
    </LightExplainerScene>
  );
};
