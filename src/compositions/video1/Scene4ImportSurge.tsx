import React from "react";
import { ArrowDownRight, ArrowUpRight, Flame } from "lucide-react";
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
 * Scene 4 (32.46s - 55.46s / frames 974 - 1664, total 690f):
 *   Beat 1 (0 - 210f): -7% Gold Dip Chart in Zone 2 + Pullback Alert & Panic Figure in Zone 3
 *   Beat 2 (210 - 318f): Western Investors Outflow Bars in Zone 2 + Western Markets Clipping & Panic Figure in Zone 3
 *   Beat 3 (318 - 555f): +174% / 155.9T Surge Bars in Zone 2 + Bullion Trade Clipping & Pointing Figure in Zone 3
 *   Beat 4 (555 - 690f): World Fear vs China Buying Split in Zone 2 + Discount Takeaway & ThumbsUp Figure in Zone 3
 */
export const Scene4ImportSurge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBeat1 = frame < 210;
  const isBeat2 = frame >= 210 && frame < 318;
  const isBeat3 = frame >= 318 && frame < 555;
  const isBeat4 = frame >= 555;

  const dipLine = interpolate(frame, [55, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const beat2Pop = spring({ frame: frame - 212, fps, config: SPRING_SNAPPY });
  const barSurge = spring({ frame: frame - 395, fps, config: SPRING_BOUNCY });
  const beat4Pop = spring({ frame: frame - 558, fps, config: SPRING_SNAPPY });

  const zone3Node = isBeat1 ? (
    <Zone3Dock mood="panic" companionSide="right" delayFrames={20}>
      <MicroStatCard
        eyebrow="OCTOBER PULLBACK"
        pill="-7% DIP"
        pillColor={COLORS.red}
        title="Spot Gold Drops ~7%"
        detail="Triggering global investor anxiety"
        sparklinePath="M6 10 L36 16 L68 28 L112 46"
        sparklineColor={COLORS.red}
      />
    </Zone3Dock>
  ) : isBeat2 ? (
    <Zone3Dock mood="panic" companionSide="left" delayFrames={214}>
      <NewsClipping
        compact
        masthead="WESTERN MARKETS DESK"
        dateTag="OCT FLOWS"
        badgeLabel="OUTFLOW"
        badgeColor={COLORS.red}
        headlinePrefix="Western investors "
        highlightedPhrase="sell gold and exit"
        headlineSuffix=" on 7% dip"
        delayFrames={214}
        highlightDelayFrames={244}
      />
    </Zone3Dock>
  ) : isBeat3 ? (
    <Zone3Dock mood="pointDown" companionSide="right" delayFrames={320}>
      <NewsClipping
        compact
        masthead="BULLION TRADE WIRE"
        dateTag="OCTOBER DATA"
        badgeLabel="SURGE"
        badgeColor={COLORS.green}
        headlinePrefix="China gold imports jump "
        highlightedPhrase="174% to 155.9 tonnes"
        delayFrames={320}
        highlightDelayFrames={395}
      />
    </Zone3Dock>
  ) : (
    <Zone3Dock mood="thumbsUp" companionSide="left" delayFrames={560}>
      <MicroStatCard
        eyebrow="KEY INSIGHT"
        pill="DISCOUNT"
        pillColor={COLORS.amber}
        title="World Feared, China Loaded Up"
        detail="Bought the -7% dip at 155.9 tonnes"
        sparklinePath="M6 42 L34 44 L66 26 L112 8"
        sparklineColor={COLORS.green}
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
            gap: 22,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "#111111",
                color: "#FFFFFF",
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              OCTOBER MARKET
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: COLORS.red,
                color: "#FFFFFF",
                fontFamily: JAKARTA_FONT,
                fontSize: 28,
                fontWeight: 800,
              }}
            >
              <ArrowDownRight size={24} />
              -7% GOLD DIP
            </span>
          </div>

          <div style={{ position: "relative", width: 940, height: 390 }}>
            <svg width="940" height="390" viewBox="0 0 940 390" fill="none">
              {[70, 165, 260, 355].map((y) => (
                <line
                  key={y}
                  x1="20"
                  y1={y}
                  x2="920"
                  y2={y}
                  stroke="rgba(17,17,17,0.09)"
                  strokeDasharray="8 8"
                />
              ))}
              <path
                d="M30 72 L180 84 L325 122 L475 182 L625 234 L775 304 L890 346"
                stroke={COLORS.red}
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={1050}
                strokeDashoffset={1050 * (1 - dipLine)}
              />
              {dipLine > 0.85 ? (
                <circle cx="890" cy="346" r="17" fill={COLORS.red} />
              ) : null}
            </svg>

            <div
              style={{
                position: "absolute",
                left: 26,
                top: 8,
                padding: "8px 16px",
                borderRadius: 10,
                backgroundColor: "#111111",
                color: "#FFFFFF",
                fontFamily: MONO_FONT,
                fontSize: 19,
                fontWeight: 700,
              }}
            >
              OCT START
            </div>
            {dipLine > 0.72 ? (
              <div
                style={{
                  position: "absolute",
                  right: 22,
                  bottom: 66,
                  padding: "9px 16px",
                  borderRadius: 12,
                  backgroundColor: COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: MONO_FONT,
                  fontSize: 20,
                  fontWeight: 800,
                }}
              >
                OCTOBER DIP: -7%
              </div>
            ) : null}
            <GoldBarSvg
              width={185}
              height={96}
              style={{ position: "absolute", left: 52, bottom: 16 }}
            />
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
            gap: 24,
            opacity: interpolate(beat2Pop, [0, 0.35], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            <div
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "rgba(217, 45, 32, 0.14)",
                color: COLORS.red,
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              WESTERN INVESTORS
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: COLORS.red,
                color: "#FFFFFF",
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              <ArrowDownRight size={20} />
              SELLING &amp; EXITING
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              gap: 34,
              height: 330,
              width: "100%",
              borderBottom: "4px solid #111111",
              paddingBottom: 16,
            }}
          >
            {[305, 250, 195, 140, 88].map((h, idx) => {
              const drop = interpolate(
                frame,
                [215 + idx * 8, 255 + idx * 8],
                [1, 0.56],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );
              return (
                <div
                  key={idx}
                  style={{
                    width: 112,
                    height: h * drop,
                    borderRadius: 20,
                    backgroundColor: COLORS.red,
                  }}
                />
              );
            })}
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
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: "rgba(34, 169, 71, 0.14)",
              color: COLORS.green,
              fontFamily: MONO_FONT,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            CHINA GOLD IMPORT SURGE (+174%)
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              gap: 100,
              height: 390,
              borderBottom: "4px solid #111111",
              paddingBottom: 16,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 24,
                  fontWeight: 800,
                  color: COLORS.lightTextSecondary,
                }}
              >
                PRIOR
              </span>
              <div
                style={{
                  width: 190,
                  height: 98,
                  borderRadius: 22,
                  backgroundColor: "#C8C3B6",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 56,
                  fontWeight: 800,
                  color: COLORS.green,
                }}
              >
                <ArrowUpRight size={46} />
                155.9T
              </div>
              <div
                style={{
                  width: 215,
                  height: Math.max(30, 290 * barSurge),
                  borderRadius: 24,
                  backgroundColor: COLORS.green,
                }}
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* BEAT 4 */}
      {isBeat4 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 26,
            opacity: interpolate(beat4Pop, [0, 0.35], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 26,
            }}
          >
            <div
              style={{
                padding: "38px 22px",
                borderRadius: 26,
                backgroundColor: "rgba(217, 45, 32, 0.1)",
                border: "2px solid rgba(217, 45, 32, 0.35)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 20,
                  fontWeight: 800,
                  color: COLORS.red,
                }}
              >
                THE WORLD
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 60,
                  fontWeight: 800,
                  color: COLORS.red,
                  marginTop: 10,
                }}
              >
                FEAR
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  color: COLORS.lightTextSecondary,
                  marginTop: 8,
                }}
              >
                Selling the dip
              </div>
            </div>

            <div
              style={{
                padding: "38px 22px",
                borderRadius: 26,
                backgroundColor: "#FFF5D6",
                border: `2.5px solid ${COLORS.gold}`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#8A5A00",
                }}
              >
                CHINA
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 60,
                  fontWeight: 800,
                  color: COLORS.green,
                  marginTop: 10,
                }}
              >
                BUYING
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#5C4710",
                  marginTop: 8,
                }}
              >
                Grabbing the discount
              </div>
            </div>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "14px 28px",
              borderRadius: 999,
              backgroundColor: "#111111",
              color: COLORS.gold,
              fontFamily: MONO_FONT,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            <Flame size={24} />
            BUYING THE -7% DISCOUNT
          </div>
        </div>
      ) : null}
    </LightExplainerScene>
  );
};
