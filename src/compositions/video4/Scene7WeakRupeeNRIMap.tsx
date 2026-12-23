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
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { INTER_FONT, MONO_FONT } from "../../theme";
import { DarkCard, SCALE_4K } from "../video2/Video2Shared";
import { GlobalNRIMap4K, type NriFlowSource } from "./Video4Visuals";

const NRI_FLOWS: readonly NriFlowSource[] = [
  {
    id: "sf",
    city: "SAN FRANCISCO",
    currencyTag: "USD EARNERS",
    fromLonLat: [-122.42, 37.77],
    toLonLat: [77.59, 12.97],
    color: "#10B981",
    startFrame: 270,
    labelOffset: [16, -86],
  },
  {
    id: "nyc",
    city: "NEW YORK",
    currencyTag: "USD INFLOW",
    fromLonLat: [-74.01, 40.71],
    toLonLat: [72.88, 19.08],
    color: "#06B6D4",
    startFrame: 315,
    labelOffset: [-65, 24],
  },
  {
    id: "lon",
    city: "LONDON",
    currencyTag: "GBP CAPITAL",
    fromLonLat: [-0.13, 51.51],
    toLonLat: [77.21, 28.61],
    color: "#10B981",
    startFrame: 365,
    labelOffset: [-140, -102],
  },
  {
    id: "dxb",
    city: "DUBAI",
    currencyTag: "AED / USD",
    fromLonLat: [55.27, 25.2],
    toLonLat: [72.88, 19.08],
    color: "#F59E0B",
    startFrame: 420,
    labelOffset: [-300, 24],
  },
  {
    id: "sin",
    city: "SINGAPORE",
    currencyTag: "SGD CAPITAL",
    fromLonLat: [103.82, 1.35],
    toLonLat: [77.59, 12.97],
    color: "#06B6D4",
    startFrame: 465,
    labelOffset: [-35, 22],
  },
];

/**
 * Scene 7 (3095..3787f, dur 700f): Reason 04 — Weak Rupee (-5.7% past ₹95) & Global NRI Buying Wave.
 */
export const Scene7WeakRupeeNRIMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fxEnter = spring({
    frame: frame - 90,
    fps,
    config: SPRING_SNAPPY,
  });
  const flatEnter = spring({
    frame: frame - 264,
    fps,
    config: SPRING_SNAPPY,
  });
  const nriEnter = spring({
    frame: frame - 489,
    fps,
    config: SPRING_SNAPPY,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <BlackExplainerScene
        paddingTop={1040}
        paddingBottom={340}
        accentGlow="radial-gradient(circle at 50% 62%, rgba(16, 185, 129, 0.16) 0%, rgba(0, 0, 0, 0) 68%)"
        zone3={
          <Zone3Dock
            character="buddy"
            mood="shocked"
            companionSide="left"
            dark
            accentColor="#10B981"
            scaleFactor={SCALE_4K}
            delayFrames={6}
          >
            <ArticleScreenshot
              outletName="BLOOMBERG FX"
              outletInitials="BL"
              outletColor="#10B981"
              dateLabel="INR & NRI 2026"
              headlinePrefix="Rupee falls "
              highlightedPhrase="5.7% past ₹95/$"
              headlineSuffix=" — NRIs get cheaper luxury"
              leadSnippet="Rich & NRI buyers absorb luxury stock despite high rates."
              sparklinePath="M6 12 L58 24 L112 36 L168 48"
              sparklineColor="#FF3B30"
              highlightColor="rgba(16, 185, 129, 0.34)"
              highlightDelayFrames={272}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          {/* Big Global World Map Card */}
          <DarkCard
            borderColor="rgba(16, 185, 129, 0.58)"
            bg="#080A0F"
            padding="22px"
          >
            <div style={{ borderRadius: 28, overflow: "hidden" }}>
              <GlobalNRIMap4K width={1900} height={880} flows={NRI_FLOWS} />
            </div>
          </DarkCard>

          {/* Direct 3-Column Bold FX Stat Cards (No nested box wrapper!) */}
          <div style={{ display: "flex", gap: 24, width: "100%" }}>
            <div
              style={{
                flex: 1,
                padding: "36px 34px",
                borderRadius: 30,
                backgroundColor: "rgba(255, 59, 48, 0.12)",
                border: "3px solid rgba(255, 59, 48, 0.65)",
                opacity: interpolate(fxEnter, [0, 0.4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 34,
                  fontWeight: 900,
                  color: "#FF6961",
                }}
              >
                USD / INR
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: INTER_FONT,
                  fontSize: 96,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 0.96,
                }}
              >
                ₹95+
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 900,
                  color: "#FCA5A5",
                }}
              >
                -5.7% INR
              </div>
            </div>

            <div
              style={{
                flex: 1,
                padding: "36px 34px",
                borderRadius: 30,
                backgroundColor: "rgba(245, 158, 11, 0.12)",
                border: "3px solid rgba(245, 158, 11, 0.65)",
                opacity: interpolate(flatEnter, [0, 0.4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 34,
                  fontWeight: 900,
                  color: "#FBBF24",
                }}
              >
                INR HIKE
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: INTER_FONT,
                  fontSize: 96,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 0.96,
                }}
              >
                +5%
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 900,
                  color: "#FDE68A",
                }}
              >
                FLAT RATE
              </div>
            </div>

            <div
              style={{
                flex: 1.15,
                padding: "36px 34px",
                borderRadius: 30,
                backgroundColor: "rgba(16, 185, 129, 0.14)",
                border: "3px solid #10B981",
                opacity: interpolate(nriEnter, [0, 0.4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 34,
                  fontWeight: 900,
                  color: "#34D399",
                }}
              >
                NRI COST
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: INTER_FONT,
                  fontSize: 76,
                  fontWeight: 900,
                  color: "#10B981",
                  lineHeight: 1.0,
                }}
              >
                CHEAPER
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 900,
                  color: "#A7F3D0",
                }}
              >
                IN DOLLARS ($)
              </div>
            </div>
          </div>
        </div>
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
