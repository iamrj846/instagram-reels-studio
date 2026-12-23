import React from "react";
import { Fuel, Plane, ShoppingBag, Utensils } from "lucide-react";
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
import { Video6PhotoBackdrop } from "./Video6Visuals";

const NICHE_CARDS = [
  {
    name: "DINING",
    perk: "FOOD PERKS",
    color: "#F59E0B",
    Icon: Utensils,
    enterFrame: 110,
  },
  {
    name: "SHOPPING",
    perk: "CASHBACK",
    color: "#06B6D4",
    Icon: ShoppingBag,
    enterFrame: 145,
  },
  {
    name: "FUEL",
    perk: "WAIVER",
    color: "#10B981",
    Icon: Fuel,
    enterFrame: 180,
  },
  {
    name: "LOUNGE",
    perk: "FREE ACCESS",
    color: "#8B5CF6",
    Icon: Plane,
    enterFrame: 215,
  },
];

/**
 * Scene 3 (942..1394f, dur 460f): 3–5 Niche Cards & Reward Point Devaluation Illusion.
 * Full-height Zone 3 layout combining 4 Niche Card visual + Overspend vs Devalued meter.
 */
export const Scene3NicheWalletIllusion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const devalPhase = frame >= 260;
  const overspendW = interpolate(frame, [268, 360], [35, 92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pointValW = interpolate(frame, [320, 415], [75, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampEnter = spring({
    frame: frame - 355,
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Video6PhotoBackdrop
        assetPath="videos/video-6/assets/luxury-city.jpg"
        opacity={0.38}
        startScale={1.0}
        endScale={1.07}
        durationFrames={460}
      />

      <BlackExplainerScene
        paddingTop={1020}
        paddingBottom={340}
        paddingHorizontal={150}
        accentGlow="radial-gradient(circle at 50% 62%, rgba(245, 158, 11, 0.18) 0%, rgba(0, 0, 0, 0) 68%)"
        style={{ backgroundColor: "transparent" }}
        zone3={
          <Zone3Dock
            character="buddy"
            mood={devalPhase ? "shocked" : "think"}
            companionSide="left"
            dark
            accentColor="#F59E0B"
            scaleFactor={SCALE_4K}
            delayFrames={4}
          >
            <ArticleScreenshot
              outletName="LIVEMINT"
              outletInitials="LM"
              outletColor="#F59E0B"
              dateLabel="REWARD ILLUSION"
              headlinePrefix="Banks quietly "
              highlightedPhrase="devalue reward points"
              leadSnippet="3–5 cards push overspending for 1–2% cashback."
              sparklinePath="M6 12 L58 20 L114 38 L168 48"
              sparklineColor="#FF3B30"
              highlightColor="rgba(255, 59, 48, 0.34)"
              highlightDelayFrames={350}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        <DarkCard
          borderColor={
            devalPhase ? "rgba(255, 59, 48, 0.72)" : "rgba(245, 158, 11, 0.72)"
          }
          bg="rgba(10, 11, 16, 0.92)"
          padding="50px 52px"
          style={{
            height: 1520,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Top Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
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
              ONE WALLET • MULTIPLE CARDS
            </span>
            <span
              style={{
                fontFamily: INTER_FONT,
                fontSize: 54,
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              3–5 CARDS
            </span>
          </div>

          {/* 2x2 Big Tactile Niche Credit Card Tiles */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 28,
            }}
          >
            {NICHE_CARDS.map((card) => {
              const enter = spring({
                frame: frame - card.enterFrame,
                fps,
                config: SPRING_SNAPPY,
              });
              const Icon = card.Icon;
              const active = enter > 0.05;

              return (
                <div
                  key={card.name}
                  style={{
                    padding: "42px 36px",
                    borderRadius: 28,
                    background: `linear-gradient(155deg, rgba(22,24,34,0.96) 0%, rgba(10,11,16,0.96) 100%)`,
                    border: `3.5px solid ${active ? card.color : "#272A38"}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 22,
                    opacity: active ? 1 : 0.45,
                    transform: `scale(${active ? interpolate(enter, [0, 1], [0.95, 1]).toFixed(3) : "0.95"})`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Icon size={58} color={card.color} />
                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: 32,
                        fontWeight: 900,
                        color: card.color,
                      }}
                    >
                      {card.perk}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 58,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    {card.name}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Lower Unified Overspend vs Devaluation Bars */}
          <div
            style={{
              paddingTop: 34,
              borderTop: "3px solid #232634",
              display: "flex",
              flexDirection: "column",
              gap: 32,
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 50,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  YOUR SPENDING (1–2% BAIT)
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FBBF24",
                  }}
                >
                  OVERSPEND ↑
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 46,
                  borderRadius: 999,
                  backgroundColor: "#171A24",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${overspendW}%`,
                    height: "100%",
                    borderRadius: 999,
                    background:
                      "linear-gradient(90deg, #F59E0B 0%, #EA580C 100%)",
                  }}
                />
              </div>
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 50,
                    fontWeight: 900,
                    color: "#FCA5A5",
                  }}
                >
                  POINT VALUE BY BANKS
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FF3B30",
                    transform: `scale(${devalPhase ? interpolate(stampEnter, [0, 1], [1.15, 1]).toFixed(3) : "1"})`,
                  }}
                >
                  DEVALUED ↓
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 46,
                  borderRadius: 999,
                  backgroundColor: "#1F1416",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${pointValW}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: "#FF3B30",
                  }}
                />
              </div>
            </div>
          </div>
        </DarkCard>
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
