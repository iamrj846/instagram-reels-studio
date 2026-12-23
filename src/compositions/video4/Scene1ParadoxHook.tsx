import React from "react";
import { Building2, TrendingUp } from "lucide-react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BlackExplainerScene,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
} from "../../components";
import { INTER_FONT, MONO_FONT } from "../../theme";
import { DarkCard } from "../video2/Video2Shared";
import { SceneBackdropPhoto } from "./Video4Visuals";

/**
 * Scene 1 (0..282f): Viral Cover & India Housing Paradox Hook.
 * Mobile-first large typography & full-height Grid 3 presence without box clutter.
 */
export const Scene1ParadoxHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const luxuryMix = interpolate(frame, [95, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const leftEnter = spring({
    frame: frame - 8,
    fps,
    config: SPRING_SNAPPY,
  });
  const rightEnter = spring({
    frame: frame - 98,
    fps,
    config: SPRING_SNAPPY,
  });
  const ctaEnter = spring({
    frame: frame - 204,
    fps,
    config: SPRING_BOUNCY,
  });

  const unsoldCount = interpolate(frame, [10, 65], [0, 6.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const priceSurge = Math.round(
    interpolate(frame, [106, 175], [0, 43], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const curveDraw = interpolate(frame, [110, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <SceneBackdropPhoto
        assetPath="videos/video-4/assets/s1-01-ghost-towers.jpg"
        opacity={0.58 * (1 - luxuryMix)}
        startScale={1.0}
        endScale={1.07}
        durationFrames={282}
      />

      <AbsoluteFill style={{ opacity: luxuryMix, pointerEvents: "none" }}>
        <SceneBackdropPhoto
          assetPath="videos/video-4/assets/s1-02-luxury-facade.jpg"
          opacity={0.56}
          startScale={1.02}
          endScale={1.08}
          durationFrames={282}
        />
      </AbsoluteFill>

      <BlackExplainerScene
        paddingTop={1140}
        paddingBottom={340}
        accentGlow="radial-gradient(circle at 50% 62%, rgba(245, 158, 11, 0.16) 0%, rgba(0,0,0,0) 68%)"
        style={{ backgroundColor: "transparent" }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 48,
          }}
        >
          {/* Side-by-side Split Paradox Cards — Tall & High-Impact */}
          <div
            style={{
              width: "100%",
              display: "flex",
              gap: 36,
              alignItems: "stretch",
            }}
          >
            {/* Left Card: 6.30L Unsold Homes */}
            <div
              style={{
                flex: 1,
                opacity: interpolate(leftEnter, [0, 0.4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(leftEnter, [0, 1], [60, 0]).toFixed(1)}px)`,
              }}
            >
              <DarkCard
                borderColor="rgba(255, 59, 48, 0.78)"
                bg="rgba(12, 12, 16, 0.88)"
                padding="56px 46px"
                style={{
                  minHeight: 740,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 34,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 44,
                      fontWeight: 900,
                      color: "#FF6961",
                      letterSpacing: "0.04em",
                    }}
                  >
                    EMPTY HOMES
                  </span>
                  <Building2 size={64} color="#FF3B30" strokeWidth={2.4} />
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 184,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      lineHeight: 0.94,
                      letterSpacing: "-0.03em",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {unsoldCount.toFixed(2)}L
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      fontFamily: INTER_FONT,
                      fontSize: 50,
                      fontWeight: 800,
                      color: "#CBD5E1",
                    }}
                  >
                    Flats Unsold
                  </div>
                </div>

                {/* Bold simplified 4x3 apartment windows */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 16,
                  }}
                >
                  {Array.from({ length: 12 }).map((_, i) => {
                    const isLit = i % 4 === 1;
                    return (
                      <div
                        key={i}
                        style={{
                          height: 48,
                          borderRadius: 10,
                          backgroundColor: isLit
                            ? "rgba(255, 59, 48, 0.42)"
                            : "#15161F",
                          border: `2px solid ${isLit ? "#FF3B30" : "#2D3042"}`,
                        }}
                      />
                    );
                  })}
                </div>
              </DarkCard>
            </div>

            {/* Right Card: +43% Price Surge */}
            <div
              style={{
                flex: 1,
                opacity: interpolate(rightEnter, [0, 0.4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(rightEnter, [0, 1], [60, 0]).toFixed(1)}px)`,
              }}
            >
              <DarkCard
                borderColor="rgba(16, 185, 129, 0.78)"
                bg="rgba(12, 12, 16, 0.88)"
                padding="56px 46px"
                style={{
                  minHeight: 740,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 34,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 44,
                      fontWeight: 900,
                      color: "#34D399",
                      letterSpacing: "0.04em",
                    }}
                  >
                    FLAT PRICES
                  </span>
                  <TrendingUp size={64} color="#10B981" strokeWidth={2.5} />
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 184,
                      fontWeight: 900,
                      color: "#10B981",
                      lineHeight: 0.94,
                      letterSpacing: "-0.03em",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    +{priceSurge}%
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      fontFamily: INTER_FONT,
                      fontSize: 50,
                      fontWeight: 800,
                      color: "#CBD5E1",
                    }}
                  >
                    Prices Jumping
                  </div>
                </div>

                <svg width="100%" height={164} viewBox="0 0 780 164" fill="none">
                  <path
                    d="M20 144 L240 100 L480 62 L750 18"
                    stroke="#10B981"
                    strokeWidth={16}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={900}
                    strokeDashoffset={900 * (1 - curveDraw)}
                  />
                  {curveDraw > 0.92 ? (
                    <circle
                      cx={750}
                      cy={18}
                      r={20}
                      fill="#10B981"
                      stroke="#000000"
                      strokeWidth={5}
                    />
                  ) : null}
                </svg>
              </DarkCard>
            </div>
          </div>

          {/* Bold Full-Width Teaser Strip */}
          <div
            style={{
              width: "100%",
              opacity: interpolate(ctaEnter, [0, 0.45], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `scale(${interpolate(ctaEnter, [0, 1], [0.92, 1]).toFixed(3)})`,
            }}
          >
            <DarkCard
              borderColor="rgba(245, 158, 11, 0.85)"
              bg="rgba(18, 14, 8, 0.94)"
              padding="44px 54px"
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    fontFamily: INTER_FONT,
                    fontSize: 64,
                    fontWeight: 900,
                    color: "#FBBF24",
                    letterSpacing: "-0.015em",
                  }}
                >
                  4 WEIRD REASONS WHY
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 52,
                    fontWeight: 900,
                    color: "#FDE68A",
                    letterSpacing: "0.08em",
                  }}
                >
                  01 · 02 · 03 · 04
                </div>
              </div>
            </DarkCard>
          </div>
        </div>
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
