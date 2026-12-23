import React from "react";
import { BarChart3, CheckCircle2, Landmark, TrendingUp } from "lucide-react";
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
 * Scene 2 (9.02s - 18.46s / frames 271 - 554, total 283f):
 *   Beat 1 (0 - 112f): Equalizer in Zone 2 + Live Reserve Insight & Pointing Figure in Zone 3
 *   Beat 2 (112 - 205f): Central Bank Oct 2026 in Zone 2 + Straight News Clipping & Figure in Zone 3
 *   Beat 3 (205 - 283f): 24-Month Streak Bars in Zone 2 + Nov 2024->Oct 2026 Timeline & ThumbsUp Figure in Zone 3
 */
export const Scene2Streak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBeat2 = frame >= 112 && frame < 205;
  const isBeat3 = frame >= 205;

  const eqBars = [0.45, 0.72, 0.95, 0.62, 0.88, 0.54, 0.82];

  const octPop = spring({
    frame: frame - 120,
    fps,
    config: SPRING_BOUNCY,
  });

  const activeCount = Math.min(
    24,
    Math.floor(
      interpolate(frame, [206, 272], [1, 24.99], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );

  const beat3Pop = spring({
    frame: frame - 205,
    fps,
    config: SPRING_SNAPPY,
  });

  const zone3Node =
    !isBeat2 && !isBeat3 ? (
      <Zone3Dock mood="pointDown" companionSide="right" delayFrames={8}>
        <MicroStatCard
          eyebrow="RESERVE TRACKER"
          pill="LIVE DATA"
          pillColor="#111111"
          title="Every Month Points One Way"
          detail="Official filings show unbroken accumulation"
          sparklinePath="M6 44 L34 38 L62 28 L88 18 L112 8"
          sparklineColor={COLORS.gold}
        />
      </Zone3Dock>
    ) : isBeat2 ? (
      <Zone3Dock mood="pointDown" companionSide="left" delayFrames={114}>
        <NewsClipping
          compact
          masthead="CENTRAL BANK WIRE"
          dateTag="OCT 2026"
          badgeLabel="RESERVE"
          badgeColor={COLORS.blue}
          headlinePrefix="China extends gold buying to "
          highlightedPhrase="24 consecutive months"
          delayFrames={114}
          highlightDelayFrames={146}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock mood="thumbsUp" companionSide="right" delayFrames={206}>
        <MicroStatCard
          eyebrow="24TH STRAIGHT MONTH"
          pill="OCT 2026"
          pillColor={COLORS.green}
          title="Nov 2024 → Oct 2026"
          detail="Two full years without a single pause"
          sparklinePath="M6 46 L28 40 L50 32 L72 24 L94 14 L112 6"
          sparklineColor={COLORS.green}
        />
      </Zone3Dock>
    );

  return (
    <LightExplainerScene zone3={zone3Node}>
      {/* BEAT 1 */}
      {!isBeat2 && !isBeat3 ? (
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
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "#111111",
                color: "#FFFFFF",
                fontFamily: MONO_FONT,
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              <BarChart3 size={22} color={COLORS.gold} />
              OFFICIAL DATA
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: "#FFF5D6",
                border: `1.5px solid ${COLORS.gold}`,
                color: "#8A5A00",
                fontFamily: MONO_FONT,
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              <TrendingUp size={20} />
              CHINA RESERVES
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              gap: 22,
              height: 290,
              width: "100%",
              borderBottom: "3px solid #111111",
              paddingBottom: 14,
            }}
          >
            {eqBars.map((baseH, idx) => {
              const enter = spring({
                frame: frame - idx * 4,
                fps,
                config: SPRING_SNAPPY,
              });
              const pulse = 0.84 + 0.16 * Math.sin(frame / 5 + idx * 1.1);
              const h = 265 * baseH * enter * pulse;
              return (
                <div
                  key={idx}
                  style={{
                    width: 82,
                    height: Math.max(24, h),
                    borderRadius: 18,
                    backgroundColor: idx % 2 === 0 ? "#111111" : COLORS.gold,
                  }}
                />
              );
            })}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <GoldBarSvg width={110} height={58} />
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 44,
                fontWeight: 800,
                color: COLORS.lightTextPrimary,
                letterSpacing: "-0.03em",
              }}
            >
              The Data Tells the Story
            </div>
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
            scale: String(interpolate(octPop, [0, 1], [0.88, 1])),
            opacity: interpolate(octPop, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              width: 140,
              height: 140,
              borderRadius: 34,
              backgroundColor: "#111111",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 18px 44px rgba(17,17,17,0.16)",
            }}
          >
            <Landmark size={72} color={COLORS.gold} />
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 22,
                fontWeight: 800,
                color: COLORS.blue,
                letterSpacing: "0.08em",
              }}
            >
              CHINA CENTRAL BANK
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 78,
                fontWeight: 800,
                color: COLORS.lightTextPrimary,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                marginTop: 8,
              }}
            >
              October 2026
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <GoldBarSvg width={140} height={72} />
            <GoldBarSvg width={140} height={72} />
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
            gap: 24,
            opacity: interpolate(beat3Pop, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 20,
                fontWeight: 800,
                color: COLORS.amber,
                letterSpacing: "0.08em",
              }}
            >
              UNBROKEN BUYING STREAK
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 120,
                fontWeight: 800,
                color: COLORS.lightTextPrimary,
                letterSpacing: "-0.04em",
                lineHeight: 1,
                marginTop: 6,
              }}
            >
              {activeCount}
              <span
                style={{
                  fontSize: 42,
                  color: COLORS.lightTextSecondary,
                  marginLeft: 14,
                }}
              >
                MONTHS
              </span>
            </div>
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 9,
              height: 240,
              borderBottom: "3px solid #111111",
              paddingBottom: 12,
            }}
          >
            {Array.from({ length: 24 }, (_, idx) => {
              const monthNum = idx + 1;
              const isLit = monthNum <= activeCount;
              const isFinal = monthNum === 24 && isLit;
              const barHeight = 78 + idx * 6.4;
              return (
                <div
                  key={monthNum}
                  style={{
                    flex: 1,
                    height: barHeight,
                    borderRadius: 9,
                    backgroundColor: isFinal
                      ? COLORS.green
                      : isLit
                        ? COLORS.gold
                        : "#DFDBD0",
                    scale: isLit ? "1" : "0.92",
                  }}
                />
              );
            })}
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 20px",
              borderRadius: 999,
              backgroundColor: activeCount === 24 ? COLORS.green : "#111111",
              color: "#FFFFFF",
              fontFamily: MONO_FONT,
              fontSize: 19,
              fontWeight: 800,
            }}
          >
            <CheckCircle2 size={19} />
            CONTINUOUS STREAK ACTIVE
          </div>
        </div>
      ) : null}
    </LightExplainerScene>
  );
};
