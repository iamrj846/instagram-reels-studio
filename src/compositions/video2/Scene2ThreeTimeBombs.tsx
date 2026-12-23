import React from "react";
import { ArrowDownRight, ArrowUpRight, Bomb, Building2, Landmark } from "lucide-react";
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
import { COLORS, INTER_FONT, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { DarkCard, DarkPill, SCALE_4K } from "./Video2Shared";

/**
 * Scene 2 (19.00s - 36.20s / local frames 0 - 526):
 *   Beat 1 (0 - 60f): Interactive Bank X-Ray Blueprint revealing 3 Ticking Time Bombs
 *   Beat 2 (60 - 236f): Bomb #1 — ~90% Loans Concentrated in Apartment Buildings (large cre-towers.jpg)
 *   Beat 3 (236 - 526f): Bomb #2 — Bleeding Obsidian Vault (vault-drain.jpg) + Negative Margin Valves
 */
export const Scene2ThreeTimeBombs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 60 ? 1 : frame < 236 ? 2 : 3;

  const xrayPop = spring({ frame: frame - 4, fps, config: SPRING_BOUNCY });
  const bar90Progress = interpolate(frame, [68, 170], [0, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const towersEnter = spring({ frame: frame - 64, fps, config: SPRING_SNAPPY });

  const earnWidth = interpolate(frame, [246, 330], [0, 46], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const payWidth = interpolate(frame, [268, 370], [0, 88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock
        mood="panic"
        companionSide="right"
        dark
        accentColor={COLORS.red}
        delayFrames={4}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="INTERNAL AUTOPSY"
          pill="3 HIDDEN BOMBS"
          pillColor={COLORS.red}
          title="Three Cracks Were Building Inside"
          detail="Silent balance sheet stress before Black Friday"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : beat === 2 ? (
      <Zone3Dock
        mood="pointDown"
        companionSide="left"
        dark
        accentColor={COLORS.amber}
        delayFrames={62}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="TIME BOMB 01 / 03 • CONCENTRATION"
          pill="~90%"
          pillColor={COLORS.amber}
          title="Single-Bet Loan Portfolio"
          detail="Almost every dollar lent to apartment buildings"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock
        mood="panic"
        companionSide="right"
        dark
        accentColor={COLORS.red}
        delayFrames={240}
        scaleFactor={SCALE_4K}
      >
        <NewsClipping
          masthead="NET INTEREST MARGIN"
          dateTag="TIME BOMB 02 / 03"
          badgeLabel="BLEEDING"
          badgeColor={COLORS.red}
          headlinePrefix="Bank paid "
          highlightedPhrase="more interest to depositors"
          headlineSuffix=" than it earned on loans"
          dark
          compact
          scaleFactor={SCALE_4K}
          delayFrames={242}
          highlightDelayFrames={265}
        />
      </Zone3Dock>
    );

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow={
        beat === 2
          ? "radial-gradient(circle at 50% 66%, rgba(217, 155, 30, 0.18) 0%, rgba(0, 0, 0, 0) 64%)"
          : "radial-gradient(circle at 50% 66%, rgba(217, 45, 32, 0.20) 0%, rgba(0, 0, 0, 0) 64%)"
      }
    >
      {/* BEAT 1: Bank Blueprint X-Ray with 3 Ticking Fuse Nodes */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
            scale: String(interpolate(xrayPop, [0, 1], [0.92, 1])),
          }}
        >
          <DarkPill
            label="X-RAY: INSIDE THE BALANCE SHEET"
            bg="rgba(217, 45, 32, 0.16)"
            border={COLORS.red}
            color="#FF786E"
            icon={<Bomb size={38} />}
          />

          <DarkCard padding="56px 56px" borderColor={COLORS.red} bg="#0B0B11">
            <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
              {/* Central Bank Blueprint Vault */}
              <div
                style={{
                  width: 520,
                  height: 620,
                  borderRadius: 36,
                  border: "3px dashed rgba(217, 45, 32, 0.65)",
                  backgroundColor: "rgba(217, 45, 32, 0.07)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 24,
                  flexShrink: 0,
                }}
              >
                <Landmark size={180} color="#FF786E" />
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 34,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  CORE VAULT
                </div>
                <div
                  style={{
                    padding: "12px 26px",
                    borderRadius: 999,
                    backgroundColor: COLORS.red,
                    fontFamily: MONO_FONT,
                    fontSize: 28,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  3 BOMBS ARMED
                </div>
              </div>

              {/* Wired Fuse Detonators */}
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 28,
                }}
              >
                {[
                  { id: "BOMB 01", title: "~90% Apartment Loans", c: COLORS.amber },
                  { id: "BOMB 02", title: "Negative Interest Bleed", c: COLORS.red },
                  { id: "BOMB 03", title: "129x Bad Loan Spike", c: "#FF2E4C" },
                ].map((item, idx) => {
                  const p = spring({
                    frame: frame - (8 + idx * 8),
                    fps,
                    config: SPRING_BOUNCY,
                  });
                  return (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 24,
                        padding: "32px 36px",
                        borderRadius: 28,
                        backgroundColor: "#14141D",
                        border: `2.5px solid ${item.c}`,
                        opacity: Math.min(1, p * 1.4),
                      }}
                    >
                      <Bomb size={54} color={item.c} />
                      <div>
                        <div
                          style={{
                            fontFamily: MONO_FONT,
                            fontSize: 28,
                            fontWeight: 800,
                            color: item.c,
                          }}
                        >
                          {item.id}
                        </div>
                        <div
                          style={{
                            fontFamily: JAKARTA_FONT,
                            fontSize: 48,
                            fontWeight: 800,
                            color: "#FFFFFF",
                            marginTop: 4,
                          }}
                        >
                          {item.title}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </DarkCard>
        </div>
      ) : null}

      {/* BEAT 2: Larger 90% Apartment Buildings Exposure + Obsidian Towers */}
      {beat === 2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
          }}
        >
          <DarkPill
            label="APARTMENT BUILDINGS EXPOSURE"
            bg="rgba(217, 155, 30, 0.16)"
            border={COLORS.amber}
            color="#FFC857"
            icon={<Building2 size={38} />}
          />

          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "960px 1fr",
              alignItems: "center",
              gap: 44,
            }}
          >
            <div
              style={{
                width: 960,
                height: 960,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                scale: String(interpolate(towersEnter, [0, 1], [0.9, 1])),
              }}
            >
              <Img
                src={staticFile("videos/video-2/assets/cre-towers.jpg")}
                style={{
                  width: 960,
                  height: 960,
                  objectFit: "contain",
                  mixBlendMode: "lighten",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 28,
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 800,
                  color: COLORS.amber,
                }}
              >
                TOTAL LOAN BOOK SHARE
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 230,
                  fontWeight: 800,
                  lineHeight: 0.9,
                  letterSpacing: "-0.04em",
                  color: "#FFFFFF",
                }}
              >
                ~{Math.round((bar90Progress / 0.9) * 90)}%
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 60,
                  fontWeight: 800,
                  color: "#E4E4EE",
                  lineHeight: 1.15,
                }}
              >
                Poured Into One Asset Class
              </div>
            </div>
          </div>

          <div style={{ width: "100%" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: MONO_FONT,
                fontSize: 36,
                fontWeight: 800,
                marginBottom: 18,
              }}
            >
              <span style={{ color: COLORS.amber }}>
                APARTMENT BUILDINGS (~90%)
              </span>
              <span style={{ color: COLORS.pureBlackTextSecondary }}>
                OTHER (~10%)
              </span>
            </div>
            <div
              style={{
                width: "100%",
                height: 82,
                borderRadius: 999,
                backgroundColor: "#14141B",
                border: "3px solid #2D2D3C",
                padding: 10,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${(bar90Progress * 100).toFixed(1)}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${COLORS.amber}, ${COLORS.red})`,
                }}
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* BEAT 3: Vault Drain 3D Core + Inverted Margin Cash Bleed Valves */}
      {beat === 3 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
          }}
        >
          <DarkPill
            label="NEGATIVE INTEREST SPREAD"
            bg="rgba(217, 45, 32, 0.16)"
            border={COLORS.red}
            color="#FF786E"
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
            {/* Custom 3D Obsidian Bleeding Vault */}
            <div
              style={{
                width: 820,
                height: 920,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Img
                src={staticFile("videos/video-2/assets/vault-drain.jpg")}
                style={{
                  width: 820,
                  height: 920,
                  objectFit: "contain",
                  mixBlendMode: "lighten",
                }}
              />
            </div>

            <DarkCard
              padding="50px 48px"
              borderColor="#323244"
              bg="#0A0A0F"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 44,
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 16,
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      fontFamily: MONO_FONT,
                      fontSize: 32,
                      fontWeight: 800,
                      color: COLORS.green,
                    }}
                  >
                    <ArrowUpRight size={38} />
                    EARNED ON LOANS
                  </span>
                  <span
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 44,
                      fontWeight: 800,
                      color: COLORS.green,
                    }}
                  >
                    LESS
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 76,
                    borderRadius: 24,
                    backgroundColor: "#14141C",
                    padding: 8,
                  }}
                >
                  <div
                    style={{
                      width: `${earnWidth.toFixed(1)}%`,
                      height: "100%",
                      borderRadius: 18,
                      backgroundColor: COLORS.green,
                    }}
                  />
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 16,
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      fontFamily: MONO_FONT,
                      fontSize: 32,
                      fontWeight: 800,
                      color: COLORS.red,
                    }}
                  >
                    <ArrowDownRight size={38} />
                    PAID TO DEPOSITORS
                  </span>
                  <span
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 44,
                      fontWeight: 800,
                      color: COLORS.red,
                    }}
                  >
                    MORE
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 76,
                    borderRadius: 24,
                    backgroundColor: "#14141C",
                    padding: 8,
                  }}
                >
                  <div
                    style={{
                      width: `${payWidth.toFixed(1)}%`,
                      height: "100%",
                      borderRadius: 18,
                      background: `linear-gradient(90deg, ${COLORS.amber}, ${COLORS.red})`,
                    }}
                  />
                </div>
              </div>

              <div style={{ borderTop: "2.5px solid #242430", paddingTop: 28 }}>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 66,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  Internal Cash Bleed
                </div>
                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 36,
                    fontWeight: 500,
                    color: COLORS.pureBlackTextSecondary,
                    marginTop: 8,
                    lineHeight: 1.3,
                  }}
                >
                  Bleeding cash silently behind closed doors
                </div>
              </div>
            </DarkCard>
          </div>
        </div>
      ) : null}
    </BlackExplainerScene>
  );
};
