import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Lock, Share2 } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  EditorialStampBanner,
  TacticalAtmosphere,
  V9_BLACK,
  V9_RED,
  V9_RED_BRIGHT,
  useCameraShake,
} from "./Video9Visuals";

/**
 * Scene 7 (2300 -> 2650f):
 * - 0..205f: Capitol House Chamber Night Backdrop + Animated Semicircle Congressional Vote Seat Arc + "IF IT FAILS -> THIS WEEKEND?"
 * - 205..350f: Locked Chained National Park Gate Backdrop + "NOT JUST PARKS ✕" Reality Reveal + Bold "SHARE THIS BRIEFING ↗" CTA
 */
export const Scene7CongressVoteOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bFails = 104;
  const bWeekend = 148;
  const bOutro = 205;
  const isOutro = frame >= bOutro;

  const votePop = spring({ frame: frame - 18, fps, config: SPRING_SNAPPY });
  const weekendSpring = spring({
    frame: frame - bWeekend,
    fps,
    config: SPRING_BOUNCY,
  });
  const outroPop = spring({
    frame: frame - bOutro,
    fps,
    config: SPRING_SNAPPY,
  });

  const shakeFails = useCameraShake(bWeekend, 6, 18);
  const shakeOutro = useCameraShake(bOutro, 6, 16);
  const sx = shakeFails.x + shakeOutro.x;
  const sy = shakeFails.y + shakeOutro.y;

  // Build 105 semicircle chamber seats inspired by Parliamentary graphic style
  const seats = useMemo(() => {
    const pts: Array<{ x: number; y: number; sideRatio: number; idx: number }> = [];
    const rows = [
      { radius: 340, count: 16 },
      { radius: 440, count: 22 },
      { radius: 540, count: 29 },
      { radius: 640, count: 38 },
    ];
    let idx = 0;
    for (const r of rows) {
      for (let i = 0; i < r.count; i++) {
        const t = i / (r.count - 1);
        const angle = Math.PI + t * Math.PI;
        pts.push({
          x: 880 + Math.cos(angle) * r.radius,
          y: 740 + Math.sin(angle) * r.radius,
          sideRatio: t,
          idx: idx++,
        });
      }
    }
    return pts;
  }, []);

  const failMode = frame >= bFails;
  const voteProgress = interpolate(frame, [6, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: V9_BLACK,
        overflow: "hidden",
        transform: `translate(${sx}px, ${sy}px)`,
      }}
    >
      {/* PHASE 0: U.S. Capitol Chamber + Animated Vote Semicircle + Weekend Alert */}
      {!isOutro && (
        <AbsoluteFill>
          <Img
            src={staticFile("images/video9/house_chamber_dark.jpg")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.62,
              transform: `scale(${interpolate(frame, [0, bOutro], [1.04, 1.16])})`,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,7,9,0.9) 0%, rgba(7,7,9,0.34) 30%, rgba(7,7,9,0.88) 100%)",
            }}
          />

          {/* Semicircle House Floor Vote Diagram */}
          <div
            style={{
              position: "absolute",
              left: 200,
              right: 200,
              top: 1090,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <svg width={1760} height={880} viewBox="0 0 1760 880">
              {seats.map((s) => {
                const visible = s.idx / seats.length <= voteProgress;
                const isRed = failMode
                  ? s.sideRatio >= 0.45
                  : s.sideRatio >= 0.52;
                return (
                  <circle
                    key={s.idx}
                    cx={s.x}
                    cy={s.y}
                    r={16}
                    fill={
                      !visible
                        ? "rgba(255,255,255,0.08)"
                        : isRed
                          ? V9_RED_BRIGHT
                          : "#FFFFFF"
                    }
                    opacity={visible ? 0.95 : 0.25}
                  />
                );
              })}
              <rect
                x={390}
                y={778}
                width={980}
                height={74}
                rx={12}
                fill="rgba(7,7,9,0.9)"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth={2.5}
              />
              <text
                x={880}
                y={829}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={MONO_FONT}
                fontSize={42}
                fontWeight={900}
                letterSpacing={4}
              >
                {failMode ? "VOTE THRESHOLD BROKEN" : "CONGRESS FLOOR VOTE • THIS WEEK"}
              </text>
            </svg>
          </div>

          <div
            style={{
              position: "absolute",
              left: 140,
              right: 140,
              bottom: 920,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 28,
            }}
          >
            {frame < bWeekend ? (
              <EditorialStampBanner
                text={failMode ? "IF IT FAILS..." : "STOPGAP BILL VOTE"}
                subtext="SHORT-TERM FUNDING • THIS WEEK"
                variant={failMode ? "crimson" : "outline"}
                tiltDeg={-2.0}
                fontSize={96}
                scale={interpolate(votePop, [0, 1], [1.14, 1])}
              />
            ) : (
              <EditorialStampBanner
                text="ACTIVE THIS WEEKEND"
                subtext="ORDER TAKES EFFECT IMMEDIATELY"
                variant="crimson"
                tiltDeg={-2.5}
                fontSize={96}
                scale={interpolate(weekendSpring, [0, 1], [1.22, 1])}
              />
            )}
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 1: Locked Chained National Park Gate vs Reality + Bold Share CTA */}
      {isOutro && (
        <AbsoluteFill>
          <Img
            src={staticFile("images/video9/park_locked_gate.jpg")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.72,
              transform: `scale(${interpolate(frame, [bOutro, 350], [1.05, 1.15])})`,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(160, 12, 26, 0.88) 0%, rgba(7,7,9,0.45) 35%, rgba(7,7,9,0.92) 90%)",
            }}
          />

          <div
            style={{
              position: "absolute",
              left: 140,
              right: 140,
              bottom: 920,
              display: "flex",
              flexDirection: "column",
              alignItems: "stretch",
              gap: 32,
              transform: `translateY(${interpolate(outroPop, [0, 1], [140, 0])}px)`,
            }}
          >
            {/* Myth Card vs Reality */}
            <div
              style={{
                padding: "36px 50px",
                background: "rgba(9, 9, 11, 0.94)",
                border: "4px solid rgba(255,255,255,0.4)",
                borderRadius: 24,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 24px 80px rgba(0,0,0,0.9)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <Lock size={58} color="#94A3B8" strokeWidth={2.5} />
                <div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 34,
                      fontWeight: 900,
                      color: "#94A3B8",
                      letterSpacing: 3,
                    }}
                  >
                    COMMON MYTH
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 64,
                      fontWeight: 900,
                      color: "#E2E8F0",
                      textDecoration: "line-through",
                      textDecorationColor: V9_RED_BRIGHT,
                      textDecorationThickness: "7px",
                    }}
                  >
                    ONLY CLOSES PARKS
                  </div>
                </div>
              </div>
              <div
                style={{
                  padding: "12px 28px",
                  background: V9_RED,
                  color: "#FFFFFF",
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 900,
                }}
              >
                FALSE ✕
              </div>
            </div>

            {/* Reality Highlight */}
            <div
              style={{
                padding: "42px 54px",
                background: V9_RED,
                border: "5px solid #FFFFFF",
                borderRadius: 24,
                boxShadow: "0 28px 90px rgba(0,0,0,0.85)",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 900,
                  color: "#FFE4E6",
                  letterSpacing: 3,
                  marginBottom: 8,
                }}
              >
                REALITY CHECK • DEC 11 DEADLINE
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 74,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.08,
                }}
              >
                80,000 TROOPS & UKRAINE AID AT RISK
              </div>
            </div>

            {/* Huge CTA Button */}
            <div
              style={{
                padding: "36px 56px",
                background: "#FFFFFF",
                color: "#09090B",
                borderRadius: 24,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 24px 70px rgba(0,0,0,0.85)",
              }}
            >
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 72,
                  fontWeight: 900,
                  letterSpacing: -1,
                }}
              >
                SHARE THIS NOW
              </span>
              <Share2 size={66} color={V9_RED} strokeWidth={2.8} />
            </div>
          </div>
        </AbsoluteFill>
      )}

      <TacticalAtmosphere alarmPulse={frame >= bFails && !isOutro ? 0.65 : 0} />
    </AbsoluteFill>
  );
};
