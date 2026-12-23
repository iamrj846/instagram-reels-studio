import React from "react";
import { AlertOctagon, Cpu, TrendingDown } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ArticleScreenshot,
  BlackExplainerScene,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { DarkCard, DarkPill, SCALE_4K } from "../video2/Video2Shared";
import { ThreeAssetCanvas } from "./ThreeAssetCanvas";

/**
 * Scene 3 (24.38s - 42.44s / local frames 0 - 550):
 *   Beat 1 (0 - 320f): Live 3D GPU Chip + Nvidia -47% in 7 Weeks ($2.6T Erased)
 *   Beat 2 (320 - 550f): Jensen Huang CEO Drama + Nasdaq Worst Week Since 2020
 */
export const Scene3NvidiaMahaCrash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 320 ? 1 : 2;

  const nvidiaProg = interpolate(frame, [90, 260], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dropPct = Math.round(nvidiaProg * 47);
  const erasedT = interpolate(nvidiaProg, [0, 1], [0, 2.6]);

  const nasdaqPop = spring({ frame: frame - 324, fps, config: SPRING_SNAPPY });
  const weekBars = [
    { w: "W1", h: 92 },
    { w: "W2", h: 80 },
    { w: "W3", h: 72 },
    { w: "W4", h: 64 },
    { w: "W5", h: 55 },
    { w: "W6", h: 48 },
    { w: "W7", h: 42 },
  ];

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock
        mood="panic"
        companionSide="right"
        character="buddy"
        dark
        accentColor={COLORS.red}
        delayFrames={4}
        scaleFactor={SCALE_4K}
      >
        <ArticleScreenshot
          outletName="BLOOMBERG MARKETS"
          outletInitials="B"
          outletColor="#1E293B"
          dateLabel="SHOCK 02 / 03"
          byline="Semiconductors Desk • 4 min read"
          headlinePrefix="Nvidia drops 47% in 7 weeks, "
          highlightedPhrase="erasing $2.6 Trillion"
          leadSnippet="Extended seven-week sell-off wipes trillions in chip market value."
          sparklinePath="M8 10 L32 20 L58 18 L84 36 L112 50"
          sparklineColor={COLORS.red}
          delayFrames={6}
          highlightDelayFrames={180}
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock
        mood="pointDown"
        companionSide="left"
        character="buddy"
        dark
        accentColor={COLORS.amber}
        delayFrames={322}
        scaleFactor={SCALE_4K}
      >
        <ArticleScreenshot
          outletName="CNBC BREAKING"
          outletInitials="C"
          outletColor="#B91C1C"
          dateLabel="WALL STREET"
          byline="Silicon Valley Bureau"
          headlinePrefix="Leadership drama sends Nasdaq to "
          highlightedPhrase="worst week since 2020"
          leadSnippet="Volatility around CEO exit-and-return fuels heavy tech sell-off."
          sparklinePath="M8 12 L42 18 L72 42 L112 48"
          sparklineColor={COLORS.amber}
          delayFrames={324}
          highlightDelayFrames={395}
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    );

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow="radial-gradient(circle at 50% 65%, rgba(217, 45, 32, 0.22) 0%, rgba(0, 0, 0, 0) 64%)"
    >
      {/* BEAT 1: Live Rotating 3D GPU Chip + 7-Week -47% / -$2.6T Telemetry */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <DarkPill
            label="SHOCK #2 • NVIDIA MAHA-CRASH"
            bg="rgba(217, 45, 32, 0.16)"
            border={COLORS.red}
            color="#FF786E"
            icon={<Cpu size={38} />}
          />

          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "840px 1fr",
              alignItems: "center",
              gap: 36,
            }}
          >
            {/* Live Rotating 3D PBR Silicon Chip */}
            <div
              style={{
                width: 840,
                height: 840,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ThreeAssetCanvas mode="nvidia" width={840} height={840} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <DarkCard padding="42px 46px" borderColor={COLORS.red} bg="#0B0B11">
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 32,
                    fontWeight: 800,
                    color: "#FF786E",
                  }}
                >
                  7 STRAIGHT WEEKS DOWN
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 184,
                    fontWeight: 800,
                    color: COLORS.red,
                    lineHeight: 0.9,
                  }}
                >
                  -{dropPct}%
                </div>
              </DarkCard>

              <DarkCard padding="42px 46px" borderColor={COLORS.amber} bg="#0B0B11">
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 30,
                    fontWeight: 800,
                    color: COLORS.amber,
                  }}
                >
                  MARKET VALUE ERASED
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 132,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    lineHeight: 0.96,
                    marginTop: 8,
                  }}
                >
                  ${erasedT < 2.55 ? erasedT.toFixed(1) : "2.6"}T
                </div>
              </DarkCard>
            </div>
          </div>

          {/* 7-Week Stepping Waterfall */}
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              gap: 18,
              alignItems: "end",
              height: 210,
            }}
          >
            {weekBars.map((wb, i) => {
              const p = spring({
                frame: frame - (80 + i * 16),
                fps,
                config: SPRING_BOUNCY,
              });
              return (
                <div
                  key={wb.w}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: Math.max(24, wb.h * 1.65 * p),
                      borderRadius: 16,
                      background: `linear-gradient(180deg, ${COLORS.red}, rgba(217, 45, 32, 0.35))`,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 28,
                      fontWeight: 800,
                      color: COLORS.pureBlackTextSecondary,
                    }}
                  >
                    {wb.w}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* BEAT 2: Jensen Huang Drama + Nasdaq Worst Week Since 2020 */}
      {beat === 2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
            opacity: interpolate(nasdaqPop, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DarkPill
            label="CEO EXIT & RETURN DRAMA"
            bg="rgba(217, 155, 30, 0.16)"
            border={COLORS.amber}
            color="#FFC857"
            icon={<AlertOctagon size={38} />}
          />

          <DarkCard padding="56px 56px" borderColor={COLORS.red} bg="#0B0B11">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 34,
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
                  NASDAQ COMPOSITE SHOCK
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 82,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    marginTop: 8,
                  }}
                >
                  Worst Week Since{" "}
                  <span style={{ color: COLORS.red }}>2020</span>
                </div>
              </div>
              <TrendingDown size={116} color={COLORS.red} />
            </div>

            <svg width="1780" height="380" viewBox="0 0 1780 380" fill="none">
              <defs>
                <linearGradient id="nasdaqDrop" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={COLORS.red} stopOpacity="0.45" />
                  <stop offset="100%" stopColor={COLORS.red} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M40 70 L320 96 L580 56 L860 148 L1180 198 L1460 280 L1720 340 L1720 350 L40 350 Z"
                fill="url(#nasdaqDrop)"
              />
              <path
                d="M40 70 L320 96 L580 56 L860 148 L1180 198 L1460 280 L1720 340"
                stroke={COLORS.red}
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="1720" cy="340" r="24" fill={COLORS.red} stroke="#FFFFFF" strokeWidth="6" />
            </svg>
          </DarkCard>
        </div>
      ) : null}
    </BlackExplainerScene>
  );
};
