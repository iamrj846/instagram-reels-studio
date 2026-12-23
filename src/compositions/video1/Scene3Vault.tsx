import React from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  LightExplainerScene,
  MicroStatCard,
  NewsClipping,
  RadialGauge,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
  useCountUp,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { GoldBarSvg } from "./GoldBullionIcon";

/**
 * Scene 3 (18.46s - 32.46s / frames 554 - 974, total 420f):
 *   Beat 1 (0 - 108f): ~26T in Zone 2 + Monthly Pace Card & Pointing StickFigure in Zone 3
 *   Beat 2 (108 - 236f): ~26T vs ~129T Bars in Zone 2 + YTD Pace Card & Pointing Figure in Zone 3
 *   Beat 3 (236 - 420f): 2,435T Vault Gauge + Bullion in Zone 2 + Reserve Audit Clipping & Shocked/Amazed Figure in Zone 3
 */
export const Scene3Vault: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBeat2 = frame >= 108 && frame < 236;
  const isBeat3 = frame >= 236;

  const beat1Pop = spring({ frame: frame - 4, fps, config: SPRING_BOUNCY });
  const beat2Bar1 = spring({ frame: frame - 110, fps, config: SPRING_SNAPPY });
  const beat2Bar2 = spring({ frame: frame - 130, fps, config: SPRING_BOUNCY });
  const beat3Pop = spring({ frame: frame - 238, fps, config: SPRING_SNAPPY });

  const oneMonthTonnes = Math.round(useCountUp(26, 6, 26));
  const ytdTonnes = Math.round(useCountUp(129, 125, 32));
  const totalVault = Math.round(useCountUp(2435, 244, 44));

  const zone3Node =
    !isBeat2 && !isBeat3 ? (
      <Zone3Dock mood="pointDown" companionSide="left" delayFrames={8}>
        <MicroStatCard
          eyebrow="MONTHLY PACE"
          pill="~26T"
          pillColor="#111111"
          title="Added in Just One Month"
          detail="Steady sovereign accumulation in October"
          sparklinePath="M6 40 L38 34 L74 22 L112 10"
          sparklineColor={COLORS.amber}
        />
      </Zone3Dock>
    ) : isBeat2 ? (
      <Zone3Dock mood="pointDown" companionSide="right" delayFrames={112}>
        <MicroStatCard
          eyebrow="2026 CUMULATIVE"
          pill="~129T"
          pillColor={COLORS.blue}
          title="~129 Tonnes So Far This Year"
          detail="Nearly 5x the single-month addition"
          sparklinePath="M6 46 L34 38 L62 24 L90 14 L112 6"
          sparklineColor={COLORS.blue}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock mood="shocked" companionSide="left" delayFrames={240}>
        <NewsClipping
          compact
          masthead="BULLION RESERVE AUDIT"
          dateTag="TOTAL HOLDINGS"
          badgeLabel="VAULT"
          badgeColor="#111111"
          headlinePrefix="China's vault reaches "
          highlightedPhrase="2,435 tonnes of gold"
          delayFrames={240}
          highlightDelayFrames={290}
        />
      </Zone3Dock>
    );

  return (
    <LightExplainerScene zone3={zone3Node}>
      {/* BEAT 1: ~26 Tonnes */}
      {!isBeat2 && !isBeat3 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            scale: String(interpolate(beat1Pop, [0, 1], [0.86, 1])),
            opacity: interpolate(beat1Pop, [0, 0.35], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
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
              SINGLE MONTH • OCT 2026
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: "rgba(34, 169, 71, 0.14)",
                color: COLORS.green,
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
              }}
            >
              <ArrowUpRight size={20} />
              NET ADDITION
            </div>
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 156,
              fontWeight: 800,
              color: COLORS.lightTextPrimary,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
            }}
          >
            ~{oneMonthTonnes}T
          </div>

          <div style={{ display: "flex", gap: 16 }}>
            <GoldBarSvg width={175} height={90} />
            <GoldBarSvg width={175} height={90} />
            <GoldBarSvg width={175} height={90} />
          </div>
        </div>
      ) : null}

      {/* BEAT 2: ~26T vs ~129T YTD */}
      {isBeat2 ? (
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
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: "#111111",
              color: "#FFFFFF",
              fontFamily: MONO_FONT,
              fontSize: 21,
              fontWeight: 800,
            }}
          >
            2026 ACCUMULATION PACE
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              gap: 96,
              height: 410,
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
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 50,
                  fontWeight: 800,
                  color: COLORS.lightTextPrimary,
                }}
              >
                ~26T
              </div>
              <div
                style={{
                  width: 200,
                  height: Math.max(24, 92 * beat2Bar1),
                  borderRadius: 22,
                  backgroundColor: "#111111",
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
                  fontSize: 62,
                  fontWeight: 800,
                  color: COLORS.blue,
                }}
              >
                <ArrowUpRight size={48} />
                ~{ytdTonnes}T
              </div>
              <div
                style={{
                  width: 210,
                  height: Math.max(30, 305 * beat2Bar2),
                  borderRadius: 22,
                  background: "linear-gradient(180deg, #007AFF 0%, #0055CC 100%)",
                }}
              />
            </div>
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              gap: 96,
            }}
          >
            <div
              style={{
                width: 200,
                textAlign: "center",
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
                color: COLORS.lightTextSecondary,
              }}
            >
              1 MONTH
            </div>
            <div
              style={{
                width: 210,
                textAlign: "center",
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 800,
                color: COLORS.blue,
              }}
            >
              2026 YTD
            </div>
          </div>
        </div>
      ) : null}

      {/* BEAT 3: 2,435T Vault Gauge + Bullion */}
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
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: "#FFF3D1",
              border: `2px solid ${COLORS.gold}`,
              color: "#8A5A00",
              fontFamily: MONO_FONT,
              fontSize: 21,
              fontWeight: 800,
            }}
          >
            <ShieldCheck size={22} color={COLORS.green} />
            CHINA OFFICIAL VAULT
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 36,
              width: "100%",
            }}
          >
            <RadialGauge
              percentage={88}
              size={340}
              strokeWidth={28}
              color={COLORS.gold}
              label="TONNES"
              valueFormatter={() => totalVault.toLocaleString("en-US")}
              delayFrames={244}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", gap: 10 }}>
                <GoldBarSvg width={125} height={64} />
                <GoldBarSvg width={125} height={64} />
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <GoldBarSvg width={125} height={64} />
                <GoldBarSvg width={125} height={64} />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </LightExplainerScene>
  );
};
