import React from "react";
import { AlertCircle, Cpu, Link2Off, ServerCrash } from "lucide-react";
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
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { DarkCard, DarkPill, SCALE_4K } from "../video2/Video2Shared";
import { ThreeAssetCanvas } from "./ThreeAssetCanvas";

/**
 * Scene 5 (56.90s - 67.10s / local frames 0 - 314):
 *   Beat 1 (0 - 185f): London Business School Study -> 97% AI Bubble Probability + 3D Bubble Gyro
 *   Beat 2 (185 - 314f): Domino Contagion -> If Debt-Loaded Data Center Funding Stops -> Chip Orders Break
 */
export const Scene5LBSStudyBubble: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 185 ? 1 : 2;
  const lbsProgress = interpolate(frame, [40, 150], [0, 0.97], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pct97 = Math.round(lbsProgress * 100);
  const lbsPop = spring({ frame: frame - 8, fps, config: SPRING_BOUNCY });
  const chainPop = spring({ frame: frame - 188, fps, config: SPRING_SNAPPY });

  const radius = 152;
  const circ = 2 * Math.PI * radius;

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock
        mood="magnify"
        companionSide="right"
        character="buddy"
        dark
        accentColor={COLORS.red}
        delayFrames={4}
        scaleFactor={SCALE_4K}
      >
        <ArticleScreenshot
          outletName="LBS RESEARCH BRIEF"
          outletInitials="L"
          outletColor="#991B1B"
          dateLabel="LONDON STUDY"
          byline="London Business School • 4 min read"
          headlinePrefix="New academic study sees "
          highlightedPhrase="97% AI bubble odds"
          leadSnippet="Debt-fueled infrastructure buildout triggers systemic bubble warning."
          sparklinePath="M8 46 L38 38 L70 22 L112 6"
          sparklineColor={COLORS.red}
          delayFrames={6}
          highlightDelayFrames={95}
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock
        mood="panic"
        companionSide="left"
        character="buddy"
        dark
        accentColor={COLORS.amber}
        delayFrames={186}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="FUNDING DOMINO EFFECT"
          pill="CHAIN REACTION"
          pillColor={COLORS.red}
          title="Funding Freeze Breaks Chip Orders"
          detail="Credit tightening stops leveraged data center expansion"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    );

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow="radial-gradient(circle at 50% 65%, rgba(217, 45, 32, 0.24) 0%, rgba(0, 0, 0, 0) 64%)"
    >
      {/* BEAT 1: 3D Gyroscope Core + London Business School 97% AI Bubble Odds */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            scale: String(interpolate(lbsPop, [0, 1], [0.94, 1])),
          }}
        >
          <DarkPill
            label="LONDON BUSINESS SCHOOL STUDY"
            bg="rgba(217, 45, 32, 0.16)"
            border={COLORS.red}
            color="#FF786E"
            icon={<AlertCircle size={38} />}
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
                height: 880,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ThreeAssetCanvas mode="bubble" width={820} height={820} />
            </div>

            <DarkCard
              padding="56px 48px"
              borderColor={COLORS.red}
              bg="#0B0B11"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 24,
              }}
            >
              <svg width="360" height="360" viewBox="0 0 360 360">
                <circle cx="180" cy="180" r={radius} fill="none" stroke="#1E1E2A" strokeWidth="36" />
                <circle
                  cx="180"
                  cy="180"
                  r={radius}
                  fill="none"
                  stroke={COLORS.red}
                  strokeWidth="36"
                  strokeLinecap="round"
                  strokeDasharray={circ}
                  strokeDashoffset={circ * (1 - lbsProgress)}
                  transform="rotate(-90 180 180)"
                />
                <text
                  x="180"
                  y="198"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily={JAKARTA_FONT}
                  fontSize="106"
                  fontWeight="800"
                >
                  {pct97}%
                </text>
              </svg>

              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 32,
                  fontWeight: 800,
                  color: "#FF786E",
                }}
              >
                AI BUBBLE PROBABILITY
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 54,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  textAlign: "center",
                  lineHeight: 1.12,
                }}
              >
                Near-Certain Bubble Territory
              </div>
            </DarkCard>
          </div>
        </div>
      ) : null}

      {/* BEAT 2: Debt Funding Stops -> Chip Orders Break Chain */}
      {beat === 2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: interpolate(chainPop, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DarkPill
            label="IF DATA CENTER FUNDING HALTS"
            bg="rgba(217, 45, 32, 0.16)"
            border={COLORS.red}
            color="#FF786E"
            icon={<Link2Off size={38} />}
          />

          <DarkCard padding="52px 52px" borderColor="#323244" bg="#0B0B11">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 140px 1fr",
                alignItems: "center",
                gap: 24,
              }}
            >
              {/* Node 1: Debt-Loaded Data Centers */}
              <div
                style={{
                  padding: "40px 32px",
                  borderRadius: 30,
                  backgroundColor: "#14141E",
                  border: `3px solid ${COLORS.amber}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 20,
                  textAlign: "center",
                }}
              >
                <Img
                  src={staticFile("videos/video-3/assets/ai-servers.jpg")}
                  style={{
                    width: 340,
                    height: 340,
                    objectFit: "contain",
                    mixBlendMode: "lighten",
                  }}
                />
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 30,
                    fontWeight: 800,
                    color: COLORS.amber,
                  }}
                >
                  STEP 01 • CREDIT FREEZE
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 52,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    lineHeight: 1.1,
                  }}
                >
                  Data Center Funding Stops
                </div>
              </div>

              <div
                style={{
                  textAlign: "center",
                  fontFamily: JAKARTA_FONT,
                  fontSize: 82,
                  fontWeight: 800,
                  color: COLORS.red,
                }}
              >
                ✕
              </div>

              {/* Node 2: Chip Orders Snap */}
              <div
                style={{
                  padding: "56px 32px",
                  borderRadius: 30,
                  backgroundColor: "rgba(217, 45, 32, 0.12)",
                  border: `3px dashed ${COLORS.red}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 28,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: 240,
                    height: 240,
                    borderRadius: 999,
                    backgroundColor: "rgba(217, 45, 32, 0.2)",
                    border: `3px solid ${COLORS.red}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Cpu size={120} color="#FF786E" />
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 30,
                    fontWeight: 800,
                    color: "#FF786E",
                  }}
                >
                  STEP 02 • DEMAND SHOCK
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 54,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    lineHeight: 1.1,
                  }}
                >
                  Chip Orders Break
                </div>
                <ServerCrash size={52} color={COLORS.red} />
              </div>
            </div>
          </DarkCard>
        </div>
      ) : null}
    </BlackExplainerScene>
  );
};
