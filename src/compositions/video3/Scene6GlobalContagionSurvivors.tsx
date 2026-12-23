import React from "react";
import { Globe2, ShieldCheck, Skull } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ArticleScreenshot,
  BlackExplainerScene,
  MicroStatCard,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { DarkCard, DarkPill, SCALE_4K, USMap4K, type MapArc, type MapPin } from "../video2/Video2Shared";
import { ThreeAssetCanvas } from "./ThreeAssetCanvas";

/**
 * Scene 6 (67.10s - 79.04s / local frames 0 - 366):
 *   Beat 1 (0 - 200f): Heavy US Market AI Dependence -> Global Crash Contagion (USMap4K)
 *   Beat 2 (200 - 366f): 3D Debt Wireframe vs Cash-Rich Fortress (ThreeAssetCanvas mode="cash")
 */
export const Scene6GlobalContagionSurvivors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 200 ? 1 : 2;
  const mapPop = spring({ frame: frame - 6, fps, config: SPRING_SNAPPY });
  const cashPop = spring({ frame: frame - 204, fps, config: SPRING_BOUNCY });

  const pins: MapPin[] = [
    {
      id: "ny-ws",
      lon: -74.0,
      lat: 40.71,
      label: "Wall Street (NY)",
      color: COLORS.red,
      enterFrame: 10,
      radius: 28,
    },
    {
      id: "ca-sv",
      lon: -122.0,
      lat: 37.38,
      label: "Silicon Valley (CA)",
      color: COLORS.amber,
      enterFrame: 20,
      radius: 28,
    },
  ];

  const arcs: MapArc[] = [
    {
      id: "sv-ny",
      fromLonLat: [-122.0, 37.38],
      toLonLat: [-74.0, 40.71],
      color: COLORS.red,
      startFrame: 30,
      durationFrames: 36,
    },
  ];

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock
        mood="pointDown"
        companionSide="right"
        character="buddy"
        dark
        accentColor={COLORS.red}
        delayFrames={4}
        scaleFactor={SCALE_4K}
      >
        <ArticleScreenshot
          outletName="THE ECONOMIST"
          outletInitials="E"
          outletColor="#DC2626"
          dateLabel="GLOBAL RISK"
          byline="Global Markets Desk"
          headlinePrefix="Heavy US market reliance on AI "
          highlightedPhrase="risks global stock crash"
          leadSnippet="Index concentration leaves worldwide equities exposed to AI drawdown."
          sparklinePath="M8 10 L44 16 L76 32 L112 50"
          sparklineColor={COLORS.red}
          delayFrames={6}
          highlightDelayFrames={80}
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock
        mood="shield"
        companionSide="left"
        character="buddy"
        dark
        accentColor={COLORS.green}
        delayFrames={202}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="GREAT AI SHAKEOUT"
          pill="SURVIVORS"
          pillColor={COLORS.green}
          title="Cash-Rich Giants Survive Debt Wipeout"
          detail="Leveraged startups fold while cash fortresses endure"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    );

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow={
        beat === 1
          ? "radial-gradient(circle at 50% 65%, rgba(217, 45, 32, 0.22) 0%, rgba(0, 0, 0, 0) 64%)"
          : "radial-gradient(circle at 50% 65%, rgba(34, 169, 71, 0.18) 0%, rgba(0, 0, 0, 0) 64%)"
      }
    >
      {/* BEAT 1: US AI Stock Concentration -> Global Crash Contagion */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            opacity: interpolate(mapPop, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DarkPill
            label="GLOBAL CONTAGION RISK"
            bg="rgba(217, 45, 32, 0.16)"
            border={COLORS.red}
            color="#FF786E"
            icon={<Globe2 size={38} />}
          />

          <USMap4K
            width={1940}
            height={1020}
            pins={pins}
            arcs={arcs}
            highlightedStateIds={["06", "36"]}
          />

          <DarkCard padding="38px 50px" borderColor={COLORS.red} bg="rgba(217, 45, 32, 0.12)">
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 66,
                fontWeight: 800,
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              US AI Heaviness →{" "}
              <span style={{ color: COLORS.red }}>Global Market Crash Risk</span>
            </div>
          </DarkCard>
        </div>
      ) : null}

      {/* BEAT 2: 3D Debt Wireframe vs Solid Cash-Rich Fortress */}
      {beat === 2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            scale: String(interpolate(cashPop, [0, 1], [0.94, 1])),
          }}
        >
          <DarkPill
            label="DEBT-LOADED VS CASH-RICH"
            bg="rgba(34, 169, 71, 0.16)"
            border={COLORS.green}
            color={COLORS.green}
            icon={<ShieldCheck size={38} />}
          />

          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <ThreeAssetCanvas mode="cash" width={900} height={820} />
          </div>

          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 32,
            }}
          >
            <DarkCard
              padding="42px 38px"
              borderColor={COLORS.red}
              bg="rgba(217, 45, 32, 0.12)"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
              }}
            >
              <Skull size={76} color={COLORS.red} />
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 28,
                    fontWeight: 800,
                    color: "#FF786E",
                  }}
                >
                  DEBT-LOADED AI
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 54,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  Wiped Out
                </div>
              </div>
            </DarkCard>

            <DarkCard
              padding="42px 38px"
              borderColor={COLORS.green}
              bg="rgba(34, 169, 71, 0.12)"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
              }}
            >
              <ShieldCheck size={76} color={COLORS.green} />
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 28,
                    fontWeight: 800,
                    color: COLORS.green,
                  }}
                >
                  CASH-RICH GIANTS
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 54,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  Survive
                </div>
              </div>
            </DarkCard>
          </div>
        </div>
      ) : null}
    </BlackExplainerScene>
  );
};
