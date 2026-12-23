import React from "react";
import { AlertTriangle, Flame, Users } from "lucide-react";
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
import { Video5PhotoBackdrop } from "./Video5Visuals";

/**
 * Scene 1 (0..503f): Ultra-Dynamic Viral Cold Open — Walk-In Chaos -> 19% Gut-Punch.
 * Beats matched 1:1 to voiceover:
 *   - Beat 1 (0..153f): Pune 100 IT jobs vs 3,000+ engineers (Serpentine Queue photo)
 *   - Beat 2 (153..327f): Gujarat 10 vacancies vs 1,800 crowd, railing broke (Crush photo)
 *   - Beat 3 & 4 (327..503f): 19% Urban Youth Unemployment + Question Hook (Lone Graduate silhouette)
 */
export const Scene1WalkInChaosHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 153 ? 1 : frame < 327 ? 2 : 3;

  // Fast energetic 7-frame whip-pan slide between Pune (Beat 1) and Gujarat (Beat 2)
  const whipT = interpolate(frame, [148, 156], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const punePanX = interpolate(whipT, [0, 1], [0, -240]);
  const gujPanX = interpolate(whipT, [0, 1], [240, 0]);

  // Subtle camera tension shake right when "hotel ki railing tak toot gayi" lands (270..312)
  const railingShakeX =
    frame >= 270 && frame <= 310 ? Math.sin(frame * 1.9) * 14 : 0;
  const railingFlash =
    frame >= 272 && frame <= 308
      ? Math.max(0, Math.sin((frame - 272) * 0.45)) * 0.24
      : 0;

  // Counters
  const puneCount = Math.round(
    interpolate(frame, [28, 110], [100, 3000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const puneBarPct = interpolate(frame, [32, 118], [8, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gujCount = Math.round(
    interpolate(frame, [160, 232], [10, 1800], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const gujBarPct = interpolate(frame, [165, 240], [8, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pct19 = Math.round(
    interpolate(frame, [332, 396], [0, 19], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const card1Enter = spring({ frame: frame - 4, fps, config: SPRING_SNAPPY });
  const card2Enter = spring({ frame: frame - 153, fps, config: SPRING_BOUNCY });
  const stat19Enter = spring({ frame: frame - 327, fps, config: SPRING_BOUNCY });
  const qEnter = spring({ frame: frame - 441, fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {/* Photo 1: Pune Queue */}
      {frame < 160 ? (
        <AbsoluteFill style={{ opacity: 1 - whipT }}>
          <Video5PhotoBackdrop
            assetPath="videos/video-5/assets/s1-01-pune-crowd.jpg"
            opacity={0.72}
            startScale={1.0}
            endScale={1.12}
            durationFrames={160}
            panX={punePanX}
          />
        </AbsoluteFill>
      ) : null}

      {/* Photo 2: Gujarat Railing Chaos */}
      {frame >= 148 && frame < 332 ? (
        <AbsoluteFill style={{ opacity: whipT }}>
          <Video5PhotoBackdrop
            assetPath="videos/video-5/assets/s1-02-gujarat-crowd.jpg"
            opacity={0.72}
            startScale={1.02}
            endScale={1.12}
            durationFrames={184}
            panX={gujPanX + railingShakeX}
            tintOverlay={
              railingFlash > 0
                ? `rgba(255, 59, 48, ${railingFlash.toFixed(3)})`
                : undefined
            }
          />
        </AbsoluteFill>
      ) : null}

      {/* Photo 3: Lone Graduate on Dark Overpass */}
      {frame >= 327 ? (
        <Video5PhotoBackdrop
          assetPath="videos/video-5/assets/s1-03-lone-grad.jpg"
          opacity={0.68}
          startScale={1.08}
          endScale={1.0}
          durationFrames={176}
        />
      ) : null}

      <BlackExplainerScene
        paddingTop={1140}
        paddingBottom={360}
        paddingHorizontal={150}
        accentGlow={
          beat === 3
            ? "radial-gradient(circle at 50% 60%, rgba(255, 59, 48, 0.22) 0%, rgba(0, 0, 0, 0) 64%)"
            : "radial-gradient(circle at 50% 66%, rgba(245, 158, 11, 0.16) 0%, rgba(0, 0, 0, 0) 68%)"
        }
        style={{ backgroundColor: "transparent" }}
      >
        {/* BEAT 1: ONE Huge High-Impact Pune Shock Card */}
        {beat === 1 ? (
          <div
            style={{
              width: "100%",
              opacity: interpolate(card1Enter, [0, 0.35], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(card1Enter, [0, 1], [64, 0]).toFixed(1)}px)`,
            }}
          >
            <DarkCard
              borderColor="rgba(245, 158, 11, 0.85)"
              bg="rgba(8, 10, 16, 0.86)"
              padding="58px 56px"
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 28,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 44,
                    fontWeight: 900,
                    color: "#FBBF24",
                    letterSpacing: "0.05em",
                  }}
                >
                  PUNE IT WALK-IN
                </span>
                <Users size={62} color="#F59E0B" />
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: 24,
                  marginBottom: 34,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 168,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      lineHeight: 0.92,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {puneCount.toLocaleString("en-IN")}+
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      fontFamily: INTER_FONT,
                      fontSize: 52,
                      fontWeight: 900,
                      color: "#FDE68A",
                    }}
                  >
                    ENGINEERS IN LINE
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 108,
                      fontWeight: 900,
                      color: "#94A3B8",
                      lineHeight: 0.95,
                    }}
                  >
                    100
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: MONO_FONT,
                      fontSize: 40,
                      fontWeight: 800,
                      color: "#CBD5E1",
                    }}
                  >
                    IT JOBS
                  </div>
                </div>
              </div>

              {/* Dynamic Ratio Pressure Bar */}
              <div
                style={{
                  width: "100%",
                  height: 44,
                  borderRadius: 999,
                  backgroundColor: "#141824",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${puneBarPct.toFixed(1)}%`,
                    height: "100%",
                    borderRadius: 999,
                    background:
                      "linear-gradient(90deg, #F59E0B 0%, #FF3B30 100%)",
                  }}
                />
              </div>
            </DarkCard>
          </div>
        ) : null}

        {/* BEAT 2: Gujarat Chaos Whip-Cut Shock Card */}
        {beat === 2 ? (
          <div
            style={{
              width: "100%",
              opacity: interpolate(card2Enter, [0, 0.3], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateX(${railingShakeX.toFixed(1)}px) scale(${interpolate(card2Enter, [0, 1], [0.92, 1]).toFixed(3)})`,
            }}
          >
            <DarkCard
              borderColor="rgba(255, 59, 48, 0.9)"
              bg="rgba(14, 8, 12, 0.88)"
              padding="58px 56px"
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 28,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 44,
                    fontWeight: 900,
                    color: "#FF6961",
                    letterSpacing: "0.05em",
                  }}
                >
                  GUJARAT WALK-IN
                </span>
                <AlertTriangle size={62} color="#FF3B30" />
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: 24,
                  marginBottom: 34,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 168,
                      fontWeight: 900,
                      color: "#FF3B30",
                      lineHeight: 0.92,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {gujCount.toLocaleString("en-IN")}
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      fontFamily: INTER_FONT,
                      fontSize: 52,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    PEOPLE CRUSHED IN
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 108,
                      fontWeight: 900,
                      color: "#94A3B8",
                      lineHeight: 0.95,
                    }}
                  >
                    10
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: MONO_FONT,
                      fontSize: 40,
                      fontWeight: 800,
                      color: "#CBD5E1",
                    }}
                  >
                    VACANCY
                  </div>
                </div>
              </div>

              <div
                style={{
                  width: "100%",
                  height: 44,
                  borderRadius: 999,
                  backgroundColor: "#1F1216",
                  overflow: "hidden",
                  marginBottom: 30,
                }}
              >
                <div
                  style={{
                    width: `${gujBarPct.toFixed(1)}%`,
                    height: "100%",
                    borderRadius: 999,
                    background:
                      "linear-gradient(90deg, #EF4444 0%, #FF3B30 100%)",
                  }}
                />
              </div>

              {frame >= 260 ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    fontFamily: MONO_FONT,
                    fontSize: 46,
                    fontWeight: 900,
                    color: "#FCA5A5",
                  }}
                >
                  <Flame size={46} color="#FF3B30" />
                  180 : 1 RATIO • RAILING BROKE
                </div>
              ) : null}
            </DarkCard>
          </div>
        ) : null}

        {/* BEAT 3 & 4: Colossal 19% Typography Gut-Punch (Pure Minimal Contrast!) */}
        {beat === 3 ? (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 34,
              opacity: interpolate(stat19Enter, [0, 0.35], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `scale(${interpolate(stat19Enter, [0, 1], [0.88, 1]).toFixed(3)})`,
            }}
          >
            <div
              style={{
                fontFamily: INTER_FONT,
                fontSize: 310,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.88,
                letterSpacing: "-0.04em",
                textShadow:
                  "0 0 90px rgba(255, 59, 48, 0.85), 0 18px 60px rgba(0, 0, 0, 0.9)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {pct19}%
            </div>

            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 48,
                fontWeight: 900,
                color: "#FCA5A5",
                letterSpacing: "0.06em",
              }}
            >
              URBAN YOUTH UNEMPLOYMENT
            </div>

            {frame >= 441 ? (
              <div
                style={{
                  marginTop: 18,
                  padding: "28px 56px",
                  borderRadius: 999,
                  backgroundColor: "rgba(255, 59, 48, 0.22)",
                  border: "3.5px solid #FF3B30",
                  fontFamily: INTER_FONT,
                  fontSize: 52,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  opacity: interpolate(qEnter, [0, 0.4], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  transform: `scale(${interpolate(qEnter, [0, 1], [0.9, 1]).toFixed(3)})`,
                }}
              >
                WHY IS THIS HAPPENING? ↓
              </div>
            ) : null}
          </div>
        ) : null}
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
