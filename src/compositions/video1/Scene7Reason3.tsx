import React from "react";
import { ChevronsRight, Sparkles } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  LightExplainerScene,
  MicroStatCard,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { GoldBarSvg } from "./GoldBullionIcon";

/**
 * Scene 7 (94.86s - 106.36s / frames 2846 - 3191, total 345f):
 *   Beat 1 (0 - 98f): Reason 03 Momentum + Pointing StickFigure
 *   Beat 2 (98 - 275f): $1 Gold vs $10+ FX Ratio + 10:1 Insight Card & Shocked Figure
 *   Beat 3 (275 - 345f): Runway Bar + Just Starting Card & ThumbsUp Figure
 */
export const Scene7Reason3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 98 ? 1 : frame < 275 ? 2 : 3;
  const beat1Pop = spring({ frame: frame - 4, fps, config: SPRING_BOUNCY });
  const runway = interpolate(frame, [278, 330], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock mood="pointDown" companionSide="left" delayFrames={8}>
        <MicroStatCard
          eyebrow="REASON 03 / 03"
          pill="MOMENTUM"
          pillColor={COLORS.amber}
          title="China Isn't Slowing Down"
          detail="Reserves still have massive upside"
          sparklinePath="M6 44 L38 36 L74 22 L112 8"
          sparklineColor={COLORS.amber}
        />
      </Zone3Dock>
    ) : beat === 2 ? (
      <Zone3Dock mood="shocked" companionSide="right" delayFrames={104}>
        <MicroStatCard
          eyebrow="10:1 FOREX-TO-GOLD RATIO"
          pill="$10+ : $1"
          pillColor={COLORS.green}
          title="Over $10 FX for Every $1 Gold"
          detail="Huge foreign currency pile waiting to diversify"
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock mood="thumbsUp" companionSide="left" delayFrames={278}>
        <MicroStatCard
          eyebrow="RESERVE OUTLOOK"
          pill="EARLY STAGE"
          pillColor="#111111"
          title="This Buying Is Just Starting"
          detail="Years of potential accumulation ahead"
          sparklinePath="M6 42 L36 34 L72 22 L112 8"
          sparklineColor={COLORS.green}
        />
      </Zone3Dock>
    );

  return (
    <LightExplainerScene zone3={zone3Node}>
      {/* BEAT 1 */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            scale: String(interpolate(beat1Pop, [0, 1], [0.85, 1])),
          }}
        >
          <div style={{ display: "flex", gap: 14 }}>
            <div
              style={{
                padding: "10px 24px",
                borderRadius: 999,
                backgroundColor: "#111111",
                color: COLORS.gold,
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              REASON 03 / 03
            </div>
            <div
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "#FFF5D6",
                border: `1.5px solid ${COLORS.gold}`,
                color: "#8A5A00",
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              NOT STOPPING
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              color: COLORS.amber,
            }}
          >
            <GoldBarSvg width={180} height={92} />
            <ChevronsRight size={105} strokeWidth={2.8} />
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 60,
              fontWeight: 800,
              color: COLORS.lightTextPrimary,
              textAlign: "center",
            }}
          >
            China Isn&apos;t Stopping
          </div>
        </div>
      ) : null}

      {/* BEAT 2: $1 Gold vs $10+ FX */}
      {beat === 2 ? (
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
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: "#111111",
              color: "#FFFFFF",
              fontFamily: MONO_FONT,
              fontSize: 21,
              fontWeight: 800,
            }}
          >
            CHINA RESERVE RATIO TODAY
          </div>

          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr auto 1.4fr",
              alignItems: "center",
              gap: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 112,
                  fontWeight: 800,
                  color: "#9A6700",
                  lineHeight: 0.95,
                }}
              >
                $1
              </div>
              <GoldBarSvg width={170} height={88} />
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 21,
                  fontWeight: 800,
                  color: "#8A5A00",
                }}
              >
                IN GOLD
              </div>
            </div>

            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 30,
                fontWeight: 800,
                color: COLORS.lightTextSecondary,
              }}
            >
              VS
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 112,
                  fontWeight: 800,
                  color: COLORS.green,
                  lineHeight: 0.95,
                }}
              >
                $10+
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(5, 1fr)",
                  gap: 9,
                  width: "100%",
                }}
              >
                {Array.from({ length: 10 }, (_, idx) => {
                  const pop = spring({
                    frame: frame - (132 + idx * 4),
                    fps,
                    config: SPRING_SNAPPY,
                  });
                  return (
                    <div
                      key={idx}
                      style={{
                        height: 50,
                        borderRadius: 11,
                        backgroundColor: COLORS.green,
                        color: "#FFFFFF",
                        fontFamily: MONO_FONT,
                        fontSize: 22,
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        scale: String(pop),
                      }}
                    >
                      $
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 21,
                  fontWeight: 800,
                  color: COLORS.green,
                }}
              >
                FOREIGN CURRENCY
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* BEAT 3: Runway */}
      {beat === 3 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 26,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <GoldBarSvg width={150} height={78} />
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 24px",
                borderRadius: 999,
                backgroundColor: "#FFF5D6",
                border: `2px solid ${COLORS.gold}`,
                color: "#8A5A00",
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              <Sparkles size={20} />
              JUST THE BEGINNING
            </div>
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 60,
              fontWeight: 800,
              color: COLORS.lightTextPrimary,
              textAlign: "center",
            }}
          >
            Massive Room to Grow
          </div>

          <div style={{ width: "100%" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: MONO_FONT,
                fontSize: 18,
                fontWeight: 800,
                color: COLORS.lightTextSecondary,
                marginBottom: 8,
              }}
            >
              <span>GOLD SHARE ($1)</span>
              <span>FX RESERVES ($10+)</span>
            </div>
            <div
              style={{
                width: "100%",
                height: 42,
                borderRadius: 999,
                backgroundColor: "#E2DDD0",
                overflow: "hidden",
                padding: 6,
              }}
            >
              <div
                style={{
                  width: `${Math.max(10, Math.round(28 * runway))}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${COLORS.gold} 0%, ${COLORS.green} 100%)`,
                }}
              />
            </div>
          </div>
        </div>
      ) : null}
    </LightExplainerScene>
  );
};
