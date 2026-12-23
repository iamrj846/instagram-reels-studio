import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Bot, Plane, ShieldCheck, Timer, Users } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  EditorialStampBanner,
  TacticalAtmosphere,
  V9_BLACK,
  V9_RED,
  V9_RED_BRIGHT,
  V9_RED_DARK,
  useCameraShake,
} from "./Video10Visuals";

/**
 * Scene 6 (2627 -> 3275f, 648f):
 * - 0..175f: Center-Zone Duel (HUMAN HACKERS vs AUTONOMOUS AI SWARMS)
 * - 175..445f: Center-Zone 31-MINUTE Radial Gauge + Speed Race (AI vs Human SOC)
 * - 445..648f: Center-Zone Tall Qantas Hero Card (airline.jpg + 2 BILLION + 1,000X)
 */
export const Scene6AiSwarmAndQantas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bClock = 175;
  const bQantas = 445;
  const phase = frame < bClock ? 0 : frame < bQantas ? 1 : 2;

  const swarmPop = spring({ frame: frame - 78, fps, config: SPRING_BOUNCY });
  const clockVal = Math.round(
    interpolate(frame, [bClock + 10, bClock + 175], [0, 31], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const aiProgress = interpolate(frame, [bClock + 25, bClock + 185], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const humanProgress = interpolate(frame, [bClock + 25, bClock + 220], [0, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const qantasPop = spring({ frame: frame - bQantas, fps, config: SPRING_SNAPPY });
  const spikePop = spring({
    frame: frame - (bQantas + 115),
    fps,
    config: SPRING_BOUNCY,
  });

  const shakeBreach = useCameraShake(bClock + 185, 6, 18);
  const shakeQantas = useCameraShake(bQantas + 115, 6, 16);
  const sx = shakeBreach.x + shakeQantas.x;
  const sy = shakeBreach.y + shakeQantas.y;

  const gaugeRadius = 250;
  const gaugeCirc = 2 * Math.PI * gaugeRadius;
  const clockRatio = clockVal / 60;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: V9_BLACK,
        overflow: "hidden",
        transform: `translate(${sx}px, ${sy}px)`,
      }}
    >
      {phase === 0 ? (
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, ${V9_RED} 0%, ${V9_RED_DARK} 100%)`,
          }}
        />
      ) : (
        <Img
          src={staticFile(
            phase === 1
              ? "images/video9/war_room_radar.jpg"
              : "images/video7/s1-bridge-jet-takeoff.jpg",
          )}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: phase === 1 ? 0.36 : 0.48,
            filter: phase === 2 ? "saturate(0.32) contrast(1.25)" : undefined,
            transform: `scale(${interpolate(frame, [bClock, 648], [1.03, 1.15])})`,
          }}
        />
      )}

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.34) 30%, rgba(7,7,9,0.94) 94%)",
          pointerEvents: "none",
        }}
      />

      {/* PHASE 0: CENTER ZONE DUEL */}
      {phase === 0 && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 1020,
            height: 1240,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "stretch",
            gap: 44,
          }}
        >
          <div
            style={{
              padding: "64px 56px",
              background: "rgba(9, 9, 11, 0.9)",
              border: "4px solid rgba(255,255,255,0.35)",
              borderRadius: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: 0.78,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
              <Users size={76} color="#94A3B8" strokeWidth={2.5} />
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 76,
                  fontWeight: 900,
                  color: "#CBD5E1",
                  textDecoration: "line-through",
                  textDecorationColor: "#09090B",
                  textDecorationThickness: "9px",
                }}
              >
                HUMAN HACKERS
              </span>
            </div>
            <span style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#94A3B8" }}>
              MANUAL
            </span>
          </div>

          {frame >= 78 && (
            <div
              style={{
                padding: "76px 56px",
                background: "#09090B",
                border: "6px solid #FFFFFF",
                borderRadius: 28,
                display: "flex",
                alignItems: "center",
                gap: 32,
                boxShadow: "0 30px 90px rgba(0,0,0,0.8)",
                transform: `scale(${interpolate(swarmPop, [0, 1], [1.18, 1])})`,
              }}
            >
              <Bot size={108} color={V9_RED_BRIGHT} strokeWidth={2.4} />
              <div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: V9_RED_BRIGHT, letterSpacing: 3 }}>
                  NEW THREAT ENGINE
                </div>
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.04 }}>
                  AUTONOMOUS AI SWARMS
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* PHASE 1: CENTER-ZONE 31-MINUTE RADIAL STOPWATCH GAUGE + RACE BARS */}
      {phase === 1 && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 1020,
            height: 1460,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Huge Circular Radial Gauge in Upper Center */}
          <div
            style={{
              width: "100%",
              padding: "46px 56px",
              background: "rgba(9, 9, 11, 0.94)",
              border: `4px solid ${V9_RED_BRIGHT}`,
              borderRadius: 28,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              boxShadow: "0 30px 90px rgba(0,0,0,0.92)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <Timer size={48} color={V9_RED_BRIGHT} strokeWidth={2.5} />
                <span style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: V9_RED_BRIGHT, letterSpacing: 2 }}>
                  SCAN TO BREACH
                </span>
              </div>
              <span style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#E2E8F0" }}>
                MICROSOFT & ACSC
              </span>
            </div>

            <div style={{ position: "relative", width: 580, height: 580, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width={580} height={580} viewBox="0 0 580 580" style={{ transform: "rotate(-90deg)" }}>
                <circle
                  cx={290}
                  cy={290}
                  r={gaugeRadius}
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth={34}
                />
                <circle
                  cx={290}
                  cy={290}
                  r={gaugeRadius}
                  fill="none"
                  stroke={V9_RED_BRIGHT}
                  strokeWidth={34}
                  strokeLinecap="round"
                  strokeDasharray={gaugeCirc}
                  strokeDashoffset={gaugeCirc * (1 - clockRatio)}
                />
              </svg>
              <div style={{ position: "absolute", textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 184,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 0.9,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {clockVal}
                </div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: V9_RED_BRIGHT, letterSpacing: 4 }}>
                  MINUTES
                </div>
              </div>
            </div>

            {/* AI vs Human Reaction Race Bars */}
            <div style={{ display: "flex", flexDirection: "column", gap: 24, width: "100%", marginTop: 12 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFFFFF" }}>
                    AI AGENT SWARM
                  </span>
                  <span style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: V9_RED_BRIGHT }}>
                    {aiProgress >= 99 ? "BREACHED" : `${Math.round(aiProgress)}%`}
                  </span>
                </div>
                <div style={{ height: 30, background: "rgba(255,255,255,0.12)", borderRadius: 999 }}>
                  <div
                    style={{
                      width: `${aiProgress}%`,
                      height: "100%",
                      background: V9_RED_BRIGHT,
                      borderRadius: 999,
                      boxShadow: `0 0 24px ${V9_RED_BRIGHT}`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#94A3B8" }}>
                    HUMAN TEAM
                  </span>
                  <span style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#94A3B8" }}>
                    TOO SLOW
                  </span>
                </div>
                <div style={{ height: 30, background: "rgba(255,255,255,0.12)", borderRadius: 999 }}>
                  <div
                    style={{
                      width: `${humanProgress}%`,
                      height: "100%",
                      background: "#64748B",
                      borderRadius: 999,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: CENTER-ZONE TALL QANTAS HERO CARD (airline.jpg + 2 BILLION + 1,000X) */}
      {phase === 2 && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 1020,
            height: 1460,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 34,
            transform: `translateY(${interpolate(qantasPop, [0, 1], [110, 0])}px)`,
          }}
        >
          <div
            style={{
              borderRadius: 28,
              background: "rgba(9, 9, 11, 0.96)",
              border: "4px solid #FFFFFF",
              overflow: "hidden",
              boxShadow: "0 32px 100px rgba(0,0,0,0.94)",
            }}
          >
            <div style={{ position: "relative", height: 520, width: "100%" }}>
              <Img
                src={staticFile("images/video10/subjects/airline.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(9,9,11,0.94) 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 48,
                  right: 48,
                  bottom: 24,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <Plane size={60} color={V9_RED_BRIGHT} strokeWidth={2.5} />
                  <span style={{ fontFamily: JAKARTA_FONT, fontSize: 74, fontWeight: 900, color: "#FFFFFF" }}>
                    QANTAS
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "12px 28px",
                    background: "#10B981",
                    color: "#09090B",
                    fontFamily: MONO_FONT,
                    fontSize: 38,
                    fontWeight: 900,
                  }}
                >
                  <ShieldCheck size={38} color="#09090B" strokeWidth={2.8} />
                  BLOCKING
                </div>
              </div>
            </div>

            <div style={{ padding: "42px 58px 52px" }}>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 208,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 0.9,
                  letterSpacing: -5,
                }}
              >
                2 BILLION
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 46,
                  fontWeight: 900,
                  color: V9_RED_BRIGHT,
                  letterSpacing: 3,
                  marginTop: 14,
                }}
              >
                CYBER THREATS BLOCKED / MONTH
              </div>
            </div>
          </div>

          {frame >= bQantas + 115 && (
            <div style={{ display: "flex", justifyContent: "center" }}>
              <EditorialStampBanner
                text="UP ~1,000X VS LAST YEAR"
                variant="crimson"
                tiltDeg={-2.2}
                fontSize={88}
                scale={interpolate(spikePop, [0, 1], [1.2, 1])}
              />
            </div>
          )}
        </div>
      )}

      <TacticalAtmosphere alarmPulse={phase === 1 && aiProgress >= 99 ? 0.65 : 0} />
    </AbsoluteFill>
  );
};
