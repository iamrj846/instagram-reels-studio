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
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { INTER_FONT, MONO_FONT } from "../../theme";
import { DarkCard, SCALE_4K } from "../video2/Video2Shared";
import { type IndiaMetroCity, IndiaMetroMap4K } from "./Video4Visuals";

const INDIA_CITIES: readonly IndiaMetroCity[] = [
  {
    id: "ncr",
    name: "DELHI-NCR",
    lon: 77.21,
    lat: 28.61,
    badge: "+43% UP",
    color: "#F59E0B",
    enterFrame: 120,
    labelOffset: [42, -55],
  },
  {
    id: "mum",
    name: "MUMBAI",
    lon: 72.88,
    lat: 19.08,
    badge: "PRIME",
    color: "#F59E0B",
    enterFrame: 270,
    labelOffset: [-435, -30],
  },
  {
    id: "hyd",
    name: "HYDERABAD",
    lon: 78.49,
    lat: 17.38,
    badge: "RISING",
    color: "#10B981",
    enterFrame: 405,
    labelOffset: [46, -40],
  },
  {
    id: "blr",
    name: "BENGALURU",
    lon: 77.59,
    lat: 12.97,
    badge: "₹9,714",
    color: "#10B981",
    enterFrame: 495,
    labelOffset: [-440, -18],
  },
];

type PriceMilestone = {
  readonly year: string;
  readonly price: string;
  readonly x: number;
  readonly y: number;
  readonly enterFrame: number;
  readonly color: string;
};

const MILESTONES: readonly PriceMilestone[] = [
  {
    year: "2023",
    price: "₹6,800",
    x: 110,
    y: 235,
    enterFrame: 92,
    color: "#CBD5E1",
  },
  {
    year: "2024 (+23%)",
    price: "₹8,390",
    x: 350,
    y: 152,
    enterFrame: 262,
    color: "#F59E0B",
  },
  {
    year: "2025",
    price: "₹9,105",
    x: 590,
    y: 94,
    enterFrame: 397,
    color: "#F59E0B",
  },
  {
    year: "2026",
    price: "₹9,714",
    x: 830,
    y: 44,
    enterFrame: 495,
    color: "#10B981",
  },
];

/**
 * Scene 3 (780..1480f, dur 708f): Pan-India Metro Price Surge (+43% in 3 Years).
 */
export const Scene3PriceSurgeIndiaMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineProgress = interpolate(frame, [92, 515], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stampEnter = spring({
    frame: frame - 605,
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <BlackExplainerScene
        paddingTop={1040}
        paddingBottom={340}
        accentGlow="radial-gradient(circle at 50% 62%, rgba(245, 158, 11, 0.16) 0%, rgba(0, 0, 0, 0) 68%)"
        zone3={
          <Zone3Dock
            character="buddy"
            mood="magnify"
            companionSide="left"
            dark
            accentColor="#F59E0B"
            scaleFactor={SCALE_4K}
            delayFrames={6}
          >
            <ArticleScreenshot
              outletName="KNIGHT FRANK"
              outletInitials="KF"
              outletColor="#F59E0B"
              dateLabel="2023–2026"
              headlinePrefix="Flat prices jump "
              highlightedPhrase="43% to ₹9,714/sq.ft"
              leadSnippet="Top 7 metros surged from ₹6,800 in 2023."
              sparklinePath="M6 48 L48 30 L108 18 L168 8"
              sparklineColor="#F59E0B"
              highlightColor="rgba(245, 158, 11, 0.34)"
              highlightDelayFrames={610}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        <DarkCard
          borderColor="rgba(245, 158, 11, 0.58)"
          bg="#090A0F"
          padding="28px 32px"
          style={{ display: "flex", flexDirection: "column", gap: 26 }}
        >
          {/* Large India Metro Vector Map */}
          <div style={{ position: "relative", width: "100%", borderRadius: 28, overflow: "hidden" }}>
            <IndiaMetroMap4K
              width={1860}
              height={940}
              accentColor="#F59E0B"
              cities={INDIA_CITIES}
              radarStartFrame={24}
            />

            {stampEnter > 0.05 ? (
              <div
                style={{
                  position: "absolute",
                  top: 32,
                  left: 32,
                  padding: "24px 40px",
                  borderRadius: 26,
                  backgroundColor: "rgba(16, 185, 129, 0.2)",
                  border: "3.5px solid #10B981",
                  boxShadow: "0 18px 46px rgba(0,0,0,0.82)",
                  transform: `scale(${interpolate(stampEnter, [0, 1], [0.85, 1]).toFixed(3)})`,
                  opacity: Math.min(1, stampEnter * 1.4),
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 34,
                    fontWeight: 900,
                    color: "#6EE7B7",
                    letterSpacing: "0.05em",
                  }}
                >
                  3-YEAR JUMP
                </div>
                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 96,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 0.98,
                  }}
                >
                  +43%
                </div>
              </div>
            ) : null}
          </div>

          {/* Open Trajectory Strip (No nested box border!) */}
          <div
            style={{
              width: "100%",
              paddingTop: 20,
              borderTop: "3px solid #222534",
            }}
          >
            <svg width="100%" height={365} viewBox="0 -28 940 345" fill="none">
              <path
                d="M110 235 L350 152 L590 94 L830 44"
                stroke="#F59E0B"
                strokeWidth={11}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={920}
                strokeDashoffset={920 * (1 - lineProgress)}
              />

              {MILESTONES.map((m) => {
                const pop = spring({
                  frame: frame - m.enterFrame,
                  fps,
                  config: SPRING_SNAPPY,
                });
                if (pop <= 0.02) return null;
                return (
                  <g key={m.year} opacity={Math.min(1, pop * 1.4)}>
                    <circle
                      cx={m.x}
                      cy={m.y}
                      r={18 * pop}
                      fill={m.color}
                      stroke="#000000"
                      strokeWidth={5}
                    />
                    <text
                      x={m.x}
                      y={m.y - 30}
                      textAnchor="middle"
                      fill={m.color}
                      fontSize={44}
                      fontWeight={900}
                      fontFamily={INTER_FONT}
                    >
                      {m.price}
                    </text>
                    <text
                      x={m.x}
                      y={292}
                      textAnchor="middle"
                      fill="#E2E8F0"
                      fontSize={36}
                      fontWeight={900}
                      fontFamily={MONO_FONT}
                    >
                      {m.year}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </DarkCard>
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
