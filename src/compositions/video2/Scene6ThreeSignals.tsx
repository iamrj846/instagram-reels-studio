import React from "react";
import { Activity, Layers, Radio, TrendingUp, Volume2, VolumeX } from "lucide-react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BlackExplainerScene,
  MicroStatCard,
  NewsClipping,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { DarkCard, DarkPill, SCALE_4K } from "./Video2Shared";

/**
 * Scene 6 (111.23s - 143.17s / local frames 0 - 968):
 *   Beat 1 (0 - 180f): Systemic Signal Circuit Hub (3 warning beacons connected visually)
 *   Beat 2 (180 - 541f): Interest Rate Escalator Vise crushing Small Bank CRE Balance Sheet
 *   Beat 3 (541 - 754f): Cutaway Hollowed Bank (cracked-blueprint.jpg) + 2023 Loud vs 2026 Silent Decay
 *   Beat 4 (754 - 968f): Tipping Domino Banks -> Mega Fortress (bank-dominoes.jpg)
 */
export const Scene6ThreeSignals: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat =
    frame < 180 ? 1 : frame < 541 ? 2 : frame < 754 ? 3 : 4;

  const pressY = Math.sin(frame / 8) * 10;
  const creStress = interpolate(frame, [200, 480], [0.25, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const loudWaveProgress = interpolate(frame, [550, 635], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const silentWaveProgress = interpolate(frame, [635, 725], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const introPop = spring({ frame: frame - 8, fps, config: SPRING_BOUNCY });
  const beat4Pop = spring({ frame: frame - 758, fps, config: SPRING_SNAPPY });

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock
        mood="think"
        companionSide="right"
        dark
        accentColor={COLORS.amber}
        delayFrames={8}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="MACRO WARNING"
          pill="3 SIGNALS"
          pillColor={COLORS.amber}
          title="What Repeated Failures Signal"
          detail="Three structural shifts across US banking"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : beat === 2 ? (
      <Zone3Dock
        mood="panic"
        companionSide="left"
        dark
        accentColor={COLORS.red}
        delayFrames={184}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="SIGNAL 01 / 03 • CRE STRESS"
          pill="TIME BOMBS"
          pillColor={COLORS.red}
          title="High Rates Crushing Small Balance Sheets"
          detail="Hidden commercial real estate losses ticking"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : beat === 3 ? (
      <Zone3Dock
        mood="pointDown"
        companionSide="right"
        dark
        accentColor={COLORS.amber}
        delayFrames={545}
        scaleFactor={SCALE_4K}
      >
        <NewsClipping
          masthead="BANKING AUTOPSY"
          dateTag="2023 VS 2026"
          badgeLabel="SILENT RISK"
          badgeColor={COLORS.amber}
          headlinePrefix="No chaotic crowds outside: banks are "
          highlightedPhrase="hollowing out silently"
          headlineSuffix=" inside"
          dark
          compact
          scaleFactor={SCALE_4K}
          delayFrames={547}
          highlightDelayFrames={620}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock
        mood="pointDown"
        companionSide="left"
        dark
        accentColor={COLORS.blue}
        delayFrames={758}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="SIGNAL 03 / 03 • CONSOLIDATION"
          pill="MEGA BANKS"
          pillColor={COLORS.blue}
          title="Giants Swallow Small Banks Cheap"
          detail="Discount takeovers concentrate market power"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    );

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow={
        beat === 4
          ? "radial-gradient(circle at 50% 65%, rgba(0, 122, 255, 0.20) 0%, rgba(0, 0, 0, 0) 64%)"
          : "radial-gradient(circle at 50% 65%, rgba(217, 155, 30, 0.16) 0%, rgba(0, 0, 0, 0) 64%)"
      }
    >
      {/* BEAT 1: Signal Circuit Hub */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            scale: String(interpolate(introPop, [0, 1], [0.92, 1])),
          }}
        >
          <DarkPill
            label="THREE SYSTEMIC SIGNALS"
            bg="rgba(217, 155, 30, 0.16)"
            border={COLORS.amber}
            color="#FFC857"
            icon={<Activity size={38} />}
          />

          <DarkCard padding="52px 54px" borderColor="#323244" bg="#0A0A10">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 20,
                  padding: "24px 48px",
                  borderRadius: 999,
                  backgroundColor: "rgba(217, 45, 32, 0.16)",
                  border: `3px solid ${COLORS.red}`,
                }}
              >
                <Radio size={52} color={COLORS.red} />
                <span
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 58,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  BANKING SYSTEM ALERT
                </span>
              </div>

              <svg width="1500" height="120" viewBox="0 0 1500 120" fill="none">
                <path d="M750 0 V55 H240 V120 M750 55 V120 M750 55 H1260 V120" stroke={COLORS.amber} strokeWidth="6" />
              </svg>

              <div style={{ width: "100%", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
                {[
                  { num: "01", title: "CRE\nCrisis", c: COLORS.red },
                  { num: "02", title: "Silent\nCollapse", c: COLORS.amber },
                  { num: "03", title: "Mega Bank\nTakeover", c: COLORS.blue },
                ].map((sig, i) => {
                  const p = spring({ frame: frame - (16 + i * 10), fps, config: SPRING_BOUNCY });
                  return (
                    <div
                      key={sig.num}
                      style={{
                        padding: "44px 30px",
                        borderRadius: 30,
                        backgroundColor: "#14141E",
                        border: `3px solid ${sig.c}`,
                        textAlign: "center",
                        opacity: Math.min(1, p * 1.4),
                      }}
                    >
                      <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 800, color: sig.c }}>
                        #{sig.num}
                      </div>
                      <div
                        style={{
                          fontFamily: JAKARTA_FONT,
                          fontSize: 54,
                          fontWeight: 800,
                          color: "#FFFFFF",
                          whiteSpace: "pre-line",
                          lineHeight: 1.12,
                          marginTop: 14,
                        }}
                      >
                        {sig.title}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </DarkCard>
        </div>
      ) : null}

      {/* BEAT 2: Interest Rate Stair-Step Vise + CRE Balance Sheet */}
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
          <DarkCard
            padding="46px 54px"
            borderColor={COLORS.red}
            bg="rgba(217, 45, 32, 0.14)"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              translate: `0px ${pressY.toFixed(1)}px`,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 34,
                  fontWeight: 800,
                  color: "#FF786E",
                }}
              >
                HEAVY MACRO PRESSURE
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 82,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  marginTop: 6,
                }}
              >
                HIGH INTEREST RATES
              </div>
            </div>
            <TrendingUp size={116} color={COLORS.red} />
          </DarkCard>

          <svg width="900" height="110" viewBox="0 0 900 110" fill="none">
            {[200, 450, 700].map((x) => (
              <path
                key={x}
                d={`M${x} 8 L${x} 88 M${x - 24} 64 L${x} 92 L${x + 24} 64`}
                stroke={COLORS.red}
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </svg>

          <DarkCard
            padding="50px 56px"
            borderColor={COLORS.amber}
            bg="#0C0C12"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
              <Img
                src={staticFile("videos/video-2/assets/cre-towers.jpg")}
                style={{
                  width: 340,
                  height: 340,
                  objectFit: "contain",
                  mixBlendMode: "lighten",
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.red,
                  }}
                >
                  TICK-TICK ON BALANCE SHEETS
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 66,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    marginTop: 8,
                    lineHeight: 1.12,
                  }}
                >
                  Small Banks’ Hidden CRE Bombs
                </div>
              </div>
            </div>

            <div
              style={{
                width: "100%",
                height: 76,
                borderRadius: 999,
                backgroundColor: "#14141E",
                padding: 9,
              }}
            >
              <div
                style={{
                  width: `${(creStress * 100).toFixed(1)}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${COLORS.amber}, ${COLORS.red})`,
                }}
              />
            </div>

            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 34,
                fontWeight: 800,
                color: COLORS.pureBlackTextSecondary,
              }}
            >
              COMMERCIAL REAL ESTATE CRISIS IS NOT OVER
            </div>
          </DarkCard>
        </div>
      ) : null}

      {/* BEAT 3: Hollowed Core + 2023 Loud Panic vs 2026 Silent Collapse */}
      {beat === 3 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
            <Img
              src={staticFile("videos/video-2/assets/cracked-blueprint.jpg")}
              style={{
                width: 560,
                height: 560,
                objectFit: "contain",
                mixBlendMode: "lighten",
              }}
            />
          </div>

          <DarkCard padding="42px 50px" borderColor={COLORS.amber}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 18,
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 16,
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 800,
                  color: COLORS.amber,
                }}
              >
                <Volume2 size={44} />
                2023 • LOUD PANIC RUNS
              </span>
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 42,
                  fontWeight: 800,
                  color: "#FFFFFF",
                }}
              >
                CHAOTIC NOISE
              </span>
            </div>
            <svg width="1760" height="160" viewBox="0 0 1760 160" fill="none">
              <path
                d="M20 80 L130 20 L240 142 L350 14 L460 146 L570 22 L680 138 L790 18 L900 144 L1010 26 L1120 136 L1230 18 L1340 142 L1450 32 L1560 132 L1740 80"
                stroke={COLORS.amber}
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={3400}
                strokeDashoffset={3400 * (1 - loudWaveProgress)}
              />
            </svg>
          </DarkCard>

          <DarkCard
            padding="42px 50px"
            borderColor={COLORS.red}
            bg="rgba(217, 45, 32, 0.10)"
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 18,
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 16,
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 800,
                  color: "#FF786E",
                }}
              >
                <VolumeX size={44} />
                2026 • SILENT COLLAPSE
              </span>
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 42,
                  fontWeight: 800,
                  color: COLORS.red,
                }}
              >
                HOLLOWED INSIDE
              </span>
            </div>
            <svg width="1760" height="160" viewBox="0 0 1760 160" fill="none">
              <path
                d="M20 34 L1020 36 L1200 124 L1440 128 L1740 128"
                stroke={COLORS.red}
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={2000}
                strokeDashoffset={2000 * (1 - silentWaveProgress)}
              />
            </svg>
          </DarkCard>
        </div>
      ) : null}

      {/* BEAT 4: Custom 3D Bank Dominoes Falling Into Towering Mega Fortress */}
      {beat === 4 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            opacity: interpolate(beat4Pop, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DarkPill
            label="BANKING CONSOLIDATION"
            bg="rgba(0, 122, 255, 0.16)"
            border={COLORS.blue}
            color="#60A5FA"
            icon={<Layers size={38} />}
          />

          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Img
              src={staticFile("videos/video-2/assets/bank-dominoes.jpg")}
              style={{
                width: 980,
                height: 980,
                objectFit: "contain",
                mixBlendMode: "lighten",
              }}
            />
          </div>

          <DarkCard
            padding="42px 52px"
            borderColor={COLORS.blue}
            bg="rgba(0, 122, 255, 0.10)"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 28,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 32,
                  fontWeight: 800,
                  color: COLORS.amber,
                }}
              >
                SMALL BANKS FAIL
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 54,
                  fontWeight: 800,
                  color: "#FFFFFF",
                }}
              >
                Bought at Discount →
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 32,
                  fontWeight: 800,
                  color: "#60A5FA",
                }}
              >
                BIG BANKS ABSORB
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 58,
                  fontWeight: 800,
                  color: "#60A5FA",
                }}
              >
                MEGA POWER
              </div>
            </div>
          </DarkCard>
        </div>
      ) : null}
    </BlackExplainerScene>
  );
};
