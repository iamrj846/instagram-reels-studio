import React from "react";
import { ArrowDownRight, ServerCrash } from "lucide-react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ArticleScreenshot,
  BlackExplainerScene,
  MicroStatCard,
  SPRING_BOUNCY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { DarkCard, DarkPill, SCALE_4K } from "../video2/Video2Shared";

/**
 * Scene 2 (8.23s - 24.38s / local frames 0 - 492):
 *   Beat 1 (0 - 246f): CoreWeave Crash (-69% from High) beside 3D Obsidian AI Server Towers
 *   Beat 2 (246 - 492f): $66B+ Debt + ~1/4th Revenue Going to Interest (vault-drain.jpg + 25% Arc)
 */
export const Scene2CoreWeaveCrash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 246 ? 1 : 2;

  const plungeProgress = interpolate(frame, [45, 195], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pctDrop = Math.round(plungeProgress * 69);

  const debtPop = spring({ frame: frame - 252, fps, config: SPRING_BOUNCY });
  const interestArc = interpolate(frame, [295, 420], [0, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const radius = 148;
  const circ = 2 * Math.PI * radius;

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock
        mood="shocked"
        companionSide="left"
        character="buddy"
        dark
        accentColor={COLORS.red}
        delayFrames={4}
        scaleFactor={SCALE_4K}
      >
        <ArticleScreenshot
          outletName="FINANCIAL TIMES"
          outletInitials="FT"
          outletColor="#9A3412"
          dateLabel="SHOCK 01 / 03"
          byline="Cloud Infrastructure Desk"
          headlinePrefix="AI cloud giant CoreWeave "
          highlightedPhrase="crashes 69% from peak"
          leadSnippet="Heavy leverage and debt servicing weigh on cloud hyper-growth."
          sparklinePath="M8 10 L36 16 L62 30 L88 44 L112 50"
          sparklineColor={COLORS.red}
          delayFrames={6}
          highlightDelayFrames={130}
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock
        mood="panic"
        companionSide="right"
        character="buddy"
        dark
        accentColor={COLORS.red}
        delayFrames={248}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="COREWEAVE DEBT AUTOPSY"
          pill="$66B+ DEBT"
          pillColor={COLORS.red}
          title="1/4th of Revenue Goes Just to Interest"
          detail="Massive debt burden straining cloud margins"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    );

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow="radial-gradient(circle at 50% 65%, rgba(217, 45, 32, 0.22) 0%, rgba(0, 0, 0, 0) 64%)"
    >
      {/* BEAT 1: AI Server Towers + CoreWeave -69% Plunge */}
      {beat === 1 ? (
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
            label="SHOCK #1 • COREWEAVE AI CLOUD"
            bg="rgba(217, 45, 32, 0.16)"
            border={COLORS.red}
            color="#FF786E"
            icon={<ServerCrash size={38} />}
          />

          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "860px 1fr",
              alignItems: "center",
              gap: 38,
            }}
          >
            <div
              style={{
                width: 860,
                height: 920,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Img
                src={staticFile("videos/video-3/assets/ai-servers.jpg")}
                style={{
                  width: 860,
                  height: 920,
                  objectFit: "contain",
                  mixBlendMode: "lighten",
                }}
              />
            </div>

            <DarkCard
              padding="52px 48px"
              borderColor={COLORS.red}
              bg="#0B0B11"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 28,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  fontFamily: MONO_FONT,
                  fontSize: 34,
                  fontWeight: 800,
                  color: "#FF786E",
                }}
              >
                <ArrowDownRight size={42} />
                SHARE DROP FROM HIGH
              </div>

              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 210,
                  fontWeight: 800,
                  lineHeight: 0.9,
                  letterSpacing: "-0.04em",
                  color: COLORS.red,
                }}
              >
                -{pctDrop}%
              </div>

              <svg width="880" height="280" viewBox="0 0 880 280" fill="none">
                <line x1="20" y1="36" x2="860" y2="36" stroke="#2D2D3C" strokeDasharray="12 12" strokeWidth="3" />
                <path
                  d="M28 40 L210 56 L410 130 L610 198 L845 256"
                  stroke={COLORS.red}
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={1000}
                  strokeDashoffset={1000 * (1 - plungeProgress)}
                />
                {plungeProgress > 0.85 ? (
                  <circle cx="845" cy="256" r="22" fill={COLORS.red} stroke="#FFFFFF" strokeWidth="5" />
                ) : null}
              </svg>
            </DarkCard>
          </div>
        </div>
      ) : null}

      {/* BEAT 2: Vault Drain + $66B+ Debt + 1/4th Revenue Interest Gauge */}
      {beat === 2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            scale: String(interpolate(debtPop, [0, 1], [0.94, 1])),
          }}
        >
          <DarkPill
            label="$66B+ DEBT LOAD • INTEREST BLEED"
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
              gap: 38,
            }}
          >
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
                src={staticFile("videos/video-3/assets/vault-drain.jpg")}
                style={{
                  width: 820,
                  height: 920,
                  objectFit: "contain",
                  mixBlendMode: "lighten",
                }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
              <DarkCard padding="44px 48px" borderColor="#323244" bg="#0B0B11">
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.pureBlackTextSecondary,
                  }}
                >
                  TOTAL DEBT ON BOOKS
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 164,
                    fontWeight: 800,
                    color: COLORS.red,
                    lineHeight: 0.94,
                    marginTop: 8,
                  }}
                >
                  $66B+
                </div>
              </DarkCard>

              <DarkCard
                padding="42px 46px"
                borderColor={COLORS.amber}
                bg="#0B0B11"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 28,
                }}
              >
                <svg width="340" height="340" viewBox="0 0 360 360">
                  <circle cx="180" cy="180" r={radius} fill="none" stroke="#1B1B26" strokeWidth="36" />
                  <circle
                    cx="180"
                    cy="180"
                    r={radius}
                    fill="none"
                    stroke={COLORS.amber}
                    strokeWidth="36"
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    strokeDashoffset={circ * (1 - interestArc)}
                    transform="rotate(-90 180 180)"
                  />
                  <text
                    x="180"
                    y="196"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily={JAKARTA_FONT}
                    fontSize="84"
                    fontWeight="800"
                  >
                    1/4
                  </text>
                </svg>

                <div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 30,
                      fontWeight: 800,
                      color: COLORS.amber,
                    }}
                  >
                    REVENUE DRAIN
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 52,
                      fontWeight: 800,
                      color: "#FFFFFF",
                      lineHeight: 1.12,
                      marginTop: 8,
                    }}
                  >
                    Paid Just for Interest
                  </div>
                </div>
              </DarkCard>
            </div>
          </div>
        </div>
      ) : null}
    </BlackExplainerScene>
  );
};
