import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ArticleScreenshot,
  BlackExplainerScene,
  SPRING_BOUNCY,
  Zone3Dock,
} from "../../components";
import { INTER_FONT, MONO_FONT } from "../../theme";
import { DarkCard, SCALE_4K } from "../video2/Video2Shared";
import { Video5PhotoBackdrop } from "./Video5Visuals";

/**
 * Scene 3 (1471..2243f, dur 780f): Nov 2026 Hiring Report (3.7% Freshers vs >50% Seniors)
 * -> ₹10L–25L Private College Fees vs 15-Year ₹3.5L Salary Flatline.
 */
export const Scene3FresherShockFees: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = frame < 410 ? 1 : 2;

  const seniorFill = interpolate(frame, [160, 290], [0, 56], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fresherEnter = spring({
    frame: frame - 145,
    fps,
    config: SPRING_BOUNCY,
  });

  // Divergence Graph Progress (Phase 2)
  const feeDraw = interpolate(frame, [420, 540], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const salDraw = interpolate(frame, [540, 670], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Video5PhotoBackdrop
        assetPath="videos/video-5/assets/s3-01-campus-night.jpg"
        opacity={0.48}
        startScale={1.0}
        endScale={1.07}
        durationFrames={780}
      />

      <BlackExplainerScene
        paddingTop={1040}
        paddingBottom={340}
        paddingHorizontal={150}
        accentGlow={
          phase === 1
            ? "radial-gradient(circle at 50% 62%, rgba(16, 185, 129, 0.16) 0%, rgba(0, 0, 0, 0) 68%)"
            : "radial-gradient(circle at 50% 62%, rgba(245, 158, 11, 0.18) 0%, rgba(0, 0, 0, 0) 68%)"
        }
        style={{ backgroundColor: "transparent" }}
        zone3={
          <Zone3Dock
            character="buddy"
            mood={phase === 1 ? "magnify" : "panic"}
            companionSide="left"
            dark
            accentColor={phase === 1 ? "#10B981" : "#F59E0B"}
            scaleFactor={SCALE_4K}
            delayFrames={6}
          >
            <ArticleScreenshot
              outletName="ECONOMIC TIMES"
              outletInitials="ET"
              outletColor="#10B981"
              dateLabel="NOV 2026 REPORT"
              headlinePrefix="Hiring report: "
              highlightedPhrase="only 3.7% freshers"
              headlineSuffix=" vs 50%+ seniors"
              leadSnippet="Private fees soar while fresher pay stays flat."
              sparklinePath="M6 14 L56 18 L112 36 L168 48"
              sparklineColor="#FF3B30"
              highlightColor="rgba(255, 59, 48, 0.34)"
              highlightDelayFrames={180}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        {/* PHASE 1: 3.7% Freshers vs >50% Seniors */}
        {phase === 1 ? (
          <DarkCard
            borderColor="rgba(16, 185, 129, 0.72)"
            bg="rgba(10, 12, 16, 0.92)"
            padding="56px 54px"
          >
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 42,
                fontWeight: 900,
                color: "#CBD5E1",
                letterSpacing: "0.04em",
                marginBottom: 42,
              }}
            >
              NOV 2026 TECH HIRING SHARE
            </div>

            {/* Giant Senior Majority Bar (>50%) */}
            <div style={{ marginBottom: 56 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 18,
                }}
              >
                <span
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 58,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  SENIOR ROLES
                </span>
                <span
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 108,
                    fontWeight: 900,
                    color: "#10B981",
                    lineHeight: 0.92,
                  }}
                >
                  50%+
                </span>
              </div>

              <div
                style={{
                  width: "100%",
                  height: 68,
                  borderRadius: 24,
                  backgroundColor: "#141A22",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${seniorFill}%`,
                    height: "100%",
                    borderRadius: 24,
                    background:
                      "linear-gradient(90deg, #059669 0%, #10B981 100%)",
                  }}
                />
              </div>
            </div>

            {/* Shockingly Tiny Fresher Sliver (3.7%) */}
            <div
              style={{
                opacity: interpolate(fresherEnter, [0, 0.4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `scale(${interpolate(fresherEnter, [0, 1], [0.94, 1]).toFixed(3)})`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 18,
                }}
              >
                <span
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 58,
                    fontWeight: 900,
                    color: "#FCA5A5",
                  }}
                >
                  FRESHERS ONLY
                </span>
                <span
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 156,
                    fontWeight: 900,
                    color: "#FF3B30",
                    lineHeight: 0.88,
                  }}
                >
                  3.7%
                </span>
              </div>

              <div
                style={{
                  width: "100%",
                  height: 68,
                  borderRadius: 24,
                  backgroundColor: "#1F1418",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "4.5%",
                    height: "100%",
                    borderRadius: 24,
                    backgroundColor: "#FF3B30",
                    boxShadow: "0 0 36px rgba(255, 59, 48, 0.9)",
                  }}
                />
              </div>
            </div>
          </DarkCard>
        ) : null}

        {/* PHASE 2: ₹10L-₹25L Fees Skyrocketing vs 15-Year ₹3.5L Salary Flatline */}
        {phase === 2 ? (
          <DarkCard
            borderColor="rgba(245, 158, 11, 0.72)"
            bg="rgba(10, 10, 15, 0.93)"
            padding="50px 52px"
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#FBBF24",
                }}
              >
                15-YEAR COLLEGE ROI TRAP
              </span>
            </div>

            <svg width="100%" height={780} viewBox="0 0 920 430" fill="none">
              {/* Minimal horizontal guide lines */}
              <line
                x1={60}
                y1={360}
                x2={860}
                y2={360}
                stroke="#272A3A"
                strokeWidth={3}
              />

              {/* Line 1: Private College Fees (₹10L -> ₹25L) */}
              <path
                d="M70 300 L320 218 L600 124 L840 52"
                stroke="#F59E0B"
                strokeWidth={13}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={920}
                strokeDashoffset={920 * (1 - feeDraw)}
              />
              {feeDraw > 0.35 ? (
                <text
                  x={295}
                  y={104}
                  textAnchor="middle"
                  fill="#FBBF24"
                  fontSize={44}
                  fontWeight={900}
                  fontFamily={INTER_FONT}
                >
                  FEES: ₹10L – ₹25L ↑
                </text>
              ) : null}

              {/* Line 2: IT Fresher Salary Flatline (₹3.5L stuck 15 yrs) */}
              <path
                d="M70 344 L840 344"
                stroke="#FF3B30"
                strokeWidth={13}
                strokeLinecap="round"
                strokeDasharray={800}
                strokeDashoffset={800 * (1 - salDraw)}
              />
              {salDraw > 0.35 ? (
                <>
                  <text
                    x={555}
                    y={308}
                    textAnchor="middle"
                    fill="#FF6961"
                    fontSize={42}
                    fontWeight={900}
                    fontFamily={INTER_FONT}
                  >
                    FRESHER PAY: ₹3.5L (STUCK 15 YRS)
                  </text>
                  <circle
                    cx={840}
                    cy={344}
                    r={16}
                    fill="#FF3B30"
                    stroke="#000000"
                    strokeWidth={4}
                  />
                </>
              ) : null}

              {/* Axis Years */}
              <text
                x={70}
                y={408}
                fill="#CBD5E1"
                fontSize={36}
                fontWeight={900}
                fontFamily={MONO_FONT}
              >
                15 YRS AGO
              </text>
              <text
                x={840}
                y={408}
                textAnchor="end"
                fill="#FFFFFF"
                fontSize={36}
                fontWeight={900}
                fontFamily={MONO_FONT}
              >
                2026
              </text>
            </svg>
          </DarkCard>
        ) : null}
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
