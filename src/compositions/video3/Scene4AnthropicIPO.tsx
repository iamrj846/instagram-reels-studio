import React from "react";
import { Calendar, TrendingDown } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ArticleScreenshot,
  BlackExplainerScene,
  MicroStatCard,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { DarkCard, DarkPill, SCALE_4K } from "../video2/Video2Shared";
import { ThreeAssetCanvas } from "./ThreeAssetCanvas";

/**
 * Scene 4 (42.44s - 56.90s / local frames 0 - 442):
 *   Beat 1 (0 - 235f): 3D Titanium IPO Prism + Nov 19 Record $81.3B Anthropic IPO (~$2T Day 1)
 *   Beat 2 (235 - 442f): 4 Trading Days Later -> Slipped Below $83 IPO Price
 */
export const Scene4AnthropicIPO: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 235 ? 1 : 2;
  const ipoPop = spring({ frame: frame - 10, fps, config: SPRING_BOUNCY });
  const dropCurve = interpolate(frame, [244, 385], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const day4Pop = spring({ frame: frame - 240, fps, config: SPRING_SNAPPY });

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock
        mood="shocked"
        companionSide="right"
        character="buddy"
        dark
        accentColor={COLORS.amber}
        delayFrames={4}
        scaleFactor={SCALE_4K}
      >
        <ArticleScreenshot
          outletName="REUTERS • MARKETS"
          outletInitials="R"
          outletColor="#D97706"
          dateLabel="NOV 19 RECORD"
          byline="Capital Markets Desk"
          headlinePrefix="Anthropic raises record $81.3B IPO, "
          highlightedPhrase="nears ~$2T valuation"
          leadSnippet="Historic debut propelled Day 1 market cap near two trillion dollars."
          sparklinePath="M8 46 L40 36 L76 18 L112 8"
          sparklineColor={COLORS.amber}
          delayFrames={6}
          highlightDelayFrames={130}
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock
        mood="pointDown"
        companionSide="left"
        character="buddy"
        dark
        accentColor={COLORS.red}
        delayFrames={238}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="POST-IPO REALITY CHECK"
          pill="4 TRADING DAYS"
          pillColor={COLORS.red}
          title="Stock Slipped Below $83 IPO Price"
          detail="Early hype faded fast across just four market sessions"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    );

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow={
        beat === 1
          ? "radial-gradient(circle at 50% 65%, rgba(217, 155, 30, 0.18) 0%, rgba(0, 0, 0, 0) 64%)"
          : "radial-gradient(circle at 50% 65%, rgba(217, 45, 32, 0.22) 0%, rgba(0, 0, 0, 0) 64%)"
      }
    >
      {/* BEAT 1: 3D Anthropic IPO Prism + Nov 19 $81.3B -> ~$2T */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            scale: String(interpolate(ipoPop, [0, 1], [0.94, 1])),
          }}
        >
          <DarkPill
            label="SHOCK #3 • NOV 19 ANTHROPIC IPO"
            bg="rgba(217, 155, 30, 0.16)"
            border={COLORS.amber}
            color="#FFC857"
            icon={<Calendar size={38} />}
          />

          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "820px 1fr",
              alignItems: "center",
              gap: 36,
            }}
          >
            <div
              style={{
                width: 820,
                height: 900,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ThreeAssetCanvas mode="anthropic" width={820} height={820} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <DarkCard padding="44px 48px" borderColor={COLORS.amber} bg="#0B0B11">
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.amber,
                  }}
                >
                  RECORD IPO SIZE
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 152,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    lineHeight: 0.94,
                    marginTop: 8,
                  }}
                >
                  $81.3B
                </div>
              </DarkCard>

              <DarkCard padding="44px 48px" borderColor="#323244" bg="#0B0B11">
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.pureBlackTextSecondary,
                  }}
                >
                  DAY 1 VALUATION PEAK
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 148,
                    fontWeight: 800,
                    color: COLORS.amber,
                    lineHeight: 0.94,
                    marginTop: 8,
                  }}
                >
                  ~$2T
                </div>
              </DarkCard>
            </div>
          </div>
        </div>
      ) : null}

      {/* BEAT 2: 4 Trading Days Breaching $83 IPO Price Floor */}
      {beat === 2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: interpolate(day4Pop, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DarkPill
            label="JUST 4 TRADING DAYS LATER"
            bg="rgba(217, 45, 32, 0.16)"
            border={COLORS.red}
            color="#FF786E"
            icon={<TrendingDown size={38} />}
          />

          <DarkCard padding="56px 56px" borderColor={COLORS.red} bg="#0B0B11">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 32,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 34,
                    fontWeight: 800,
                    color: COLORS.amber,
                  }}
                >
                  IPO ISSUE PRICE LINE
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 120,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  $83.00
                </div>
              </div>

              <div
                style={{
                  padding: "16px 34px",
                  borderRadius: 18,
                  backgroundColor: COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: MONO_FONT,
                  fontSize: 34,
                  fontWeight: 800,
                }}
              >
                BROKE BELOW $83
              </div>
            </div>

            <svg width="1780" height="500" viewBox="0 0 1780 500" fill="none">
              {/* Glowing $83 Threshold Line */}
              <line
                x1="40"
                y1="270"
                x2="1740"
                y2="270"
                stroke={COLORS.amber}
                strokeWidth="6"
                strokeDasharray="18 14"
              />
              <text
                x="1480"
                y="246"
                fill={COLORS.amber}
                fontFamily={MONO_FONT}
                fontSize="30"
                fontWeight="800"
              >
                $83 IPO FLOOR
              </text>

              <path
                d="M70 84 L520 132 L980 218 L1380 318 L1710 420"
                stroke={COLORS.red}
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={1900}
                strokeDashoffset={1900 * (1 - dropCurve)}
              />

              {["DAY 1", "DAY 2", "DAY 3", "DAY 4"].map((d, idx) => (
                <text
                  key={d}
                  x={120 + idx * 510}
                  y="482"
                  fill={COLORS.pureBlackTextSecondary}
                  fontFamily={MONO_FONT}
                  fontSize="30"
                  fontWeight="800"
                >
                  {d}
                </text>
              ))}
            </svg>
          </DarkCard>
        </div>
      ) : null}
    </BlackExplainerScene>
  );
};
