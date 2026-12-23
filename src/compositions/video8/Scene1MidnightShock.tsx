import React from "react";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, JAKARTA_FONT, MONO_FONT, SERIF_FONT } from "../../theme";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import {
  Video8AmbientParticles,
  Video8PhotoBackdrop,
  WhipBeatStage,
} from "./Video8Visuals";

/**
 * Scene 1 (0 -> 476f, first 15.8s): BENCHMARK-GRADE HYPER-DYNAMIC COLD OPEN!
 * Zero static holds — changes beat state every 1.2s–2.5s modeled on Video-56798.MP4:
 * - Beat 1A (0..48f): Spinning Midnight Analog/Digital Watch (11:55 -> 12:30 AM) + rotating rings
 * - Beat 1B (48..145f): Whip-pan onto 12:30 AM Fed Timeline Node -> glowing stem -> White FOMC URGENT Release + Rate Staircase
 * - Beat 1C (145..272f): Whip-pan onto Gold Crash Rule Trap + Spiky Dropping Crimson Tape + Red Targeting Scanner
 * - Beat 1D (272..340f): "GALAT ✕" Shockwave + Screen Shake + Red Alert Vignette
 * - Beat 1E (340..476f): High-volatility V-Reversal Spike Ride (+2% ROCKET ↑) panning across milestones -> smoothly docks into Lower Chart!
 */
export const Scene1MidnightShock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bFedCard = 48; // "Fed ne byaj darein badha di"
  const bRuleTrap = 142; // "Niyam kehta hai..."
  const bGalat = 278; // "Galat." at 286f
  const bRocket = 336; // "Ulta kuch hi ghanton mein sona 2% uchhal gaya"

  const beat =
    frame < bFedCard
      ? 0
      : frame < bRuleTrap
        ? 1
        : frame < bGalat
          ? 2
          : frame < bRocket
            ? 3
            : 4;

  const shakeActive = frame >= 284 && frame <= 293;
  const shakeX = shakeActive ? Math.sin(frame * 3.1) * 22 : 0;
  const shakeY = shakeActive ? Math.cos(frame * 2.7) * 16 : 0;

  // Watch minute hand spinning rapidly to 12:30
  const minuteDeg = interpolate(frame, [0, 36], [300, 180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dialMin = Math.round(
    interpolate(frame, [0, 34], [55, 30], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const dialClockStr = frame < 34 ? `11:${dialMin < 10 ? "0" : ""}${dialMin} PM` : "12:30 AM";

  // Beat 1B FOMC stem + card morph
  const stemH = interpolate(frame, [bFedCard, bFedCard + 16], [0, 260], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardExpand = spring({
    frame: frame - (bFedCard + 10),
    fps,
    config: SPRING_SNAPPY,
  });
  const urgentSlam = spring({
    frame: frame - (bFedCard + 36),
    fps,
    config: SPRING_BOUNCY,
  });

  // Beat 1C Jagged Rule Fall + Lever Tilt
  const ruleFallProg = interpolate(frame, [bRuleTrap + 6, bGalat - 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const jaggedCrashPath =
    "M 110 90 L 230 130 L 310 105 L 450 220 L 540 190 L 690 325 L 780 288 L 930 420 L 1040 390 L 1220 495 L 1380 465 L 1490 525";
  const evolvedCrash = evolvePath(ruleFallProg, jaggedCrashPath);
  const crashTip = getPointAtLength(
    jaggedCrashPath,
    getLength(jaggedCrashPath) * ruleFallProg,
  ) ?? { x: 110, y: 90 };

  // Beat 1D GALAT Stamp
  const galatBurst = spring({
    frame: frame - 285,
    fps,
    config: SPRING_BOUNCY,
  });

  // Beat 1E Spiky V-Reversal Rocket Ride + Camera Pan
  const vReversalDrop = "M 90 230 L 175 275 L 250 250 L 365 375 L 440 350 L 540 465";
  const vReversalUp =
    "M 540 465 L 640 395 L 725 415 L 845 275 L 930 305 L 1065 170 L 1150 205 L 1295 82 L 1410 112 L 1510 42";
  const rocketProg = interpolate(frame, [bRocket + 4, 438], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const evolvedUp = evolvePath(rocketProg, vReversalUp);
  const rocketTip = getPointAtLength(
    vReversalUp,
    getLength(vReversalUp) * rocketProg,
  ) ?? { x: 1510, y: 42 };
  const counterPrice = Math.round(
    interpolate(rocketProg, [0, 1], [127200, 129800], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Compress smoothly downward at 440..476f ("poori timeline") to hand off cleanly to Lower Dock!
  const dockHandoffY = interpolate(frame, [440, 476], [0, 420], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dockHandoffScale = interpolate(frame, [440, 476], [1, 0.84], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.pureBlack,
        overflow: "hidden",
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      <Video8PhotoBackdrop
        assetPath={
          beat <= 1
            ? "images/video8/fed-columns-midnight.jpg"
            : "images/video8/gold-bar-obsidian.jpg"
        }
        opacity={beat === 1 ? 0.52 : 0.56}
        startScale={1.03}
        endScale={1.16}
        durationFrames={476}
        tintOverlay={
          beat === 3
            ? "linear-gradient(180deg, rgba(0,0,0,0.94) 0%, rgba(88,10,12,0.48) 50%, rgba(0,0,0,0.92) 100%)"
            : beat === 4
              ? "linear-gradient(180deg, rgba(0,0,0,0.94) 0%, rgba(6,46,32,0.44) 50%, rgba(0,0,0,0.92) 100%)"
              : "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(16,12,8,0.36) 50%, rgba(0,0,0,0.92) 100%)"
        }
      />

      <Video8AmbientParticles
        color={beat === 4 ? "#34D399" : beat >= 2 ? "#FF3B30" : "#F59E0B"}
        count={30}
      />

      {/* Full Center-Zone Stage (y: 880..2740) */}
      <AbsoluteFill
        style={{
          paddingTop: 880,
          paddingBottom: 1080,
          paddingLeft: 180,
          paddingRight: 180,
        }}
      >
        {/* BEAT 1A (0..48f): Spinning Midnight Clock Dial + Rotating Radar Rings */}
        {beat === 0 && (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: 44,
              transform: `scale(${interpolate(frame, [0, 48], [0.96, 1.08])})`,
            }}
          >
            {/* Glowing Orbital Analog Watch Rim */}
            <div
              style={{
                position: "relative",
                width: 680,
                height: 680,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width={680} height={680} viewBox="0 0 680 680">
                <circle
                  cx={340}
                  cy={340}
                  r={310}
                  fill="rgba(8, 10, 15, 0.85)"
                  stroke="#F59E0B"
                  strokeWidth={6}
                />
                <circle
                  cx={340}
                  cy={340}
                  r={270}
                  fill="none"
                  stroke="#FF3B30"
                  strokeWidth={4}
                  strokeDasharray="34 22"
                  transform={`rotate(${frame * 4} 340 340)`}
                />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
                  (deg) => (
                    <line
                      key={deg}
                      x1={340}
                      y1={48}
                      x2={340}
                      y2={74}
                      stroke={deg % 90 === 0 ? "#F59E0B" : "#64748B"}
                      strokeWidth={deg % 90 === 0 ? 8 : 4}
                      transform={`rotate(${deg} 340 340)`}
                    />
                  ),
                )}
                {/* Hour hand -> 12 */}
                <line
                  x1={340}
                  y1={340}
                  x2={340}
                  y2={185}
                  stroke="#FFFFFF"
                  strokeWidth={14}
                  strokeLinecap="round"
                  transform={`rotate(${interpolate(frame, [0, 36], [-18, 15], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })} 340 340)`}
                />
                {/* Sweeping minute hand -> 30 */}
                <line
                  x1={340}
                  y1={340}
                  x2={340}
                  y2={110}
                  stroke="#FF3B30"
                  strokeWidth={10}
                  strokeLinecap="round"
                  transform={`rotate(${minuteDeg} 340 340)`}
                />
                <circle cx={340} cy={340} r={18} fill="#F59E0B" />
              </svg>
            </div>

            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 52,
                  fontWeight: 900,
                  color: "#FBBF24",
                  letterSpacing: 6,
                }}
              >
                LAST NIGHT • WASHINGTON D.C.
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 184,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 0.98,
                  marginTop: 12,
                  textShadow: "0 0 60px rgba(255, 59, 48, 0.55)",
                }}
              >
                {dialClockStr}
              </div>
            </div>
          </div>
        )}

        {/* BEAT 1B (48..142f): Whip-Pan -> Glowing Fed Timeline Node + Stem -> White FOMC URGENT Release */}
        {beat === 1 && (
          <WhipBeatStage startFrame={bFedCard} direction="right">
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingBottom: 90,
                position: "relative",
              }}
            >
              {/* Expanding Official White FOMC Press Document */}
              <div
                style={{
                  width: 1460,
                  padding: "58px 72px",
                  borderRadius: 30,
                  background: "linear-gradient(180deg, #FFFFFF 0%, #E2E8F0 100%)",
                  color: "#0F172A",
                  boxShadow:
                    "0 30px 100px rgba(0,0,0,0.92), 0 0 90px rgba(245, 158, 11, 0.3)",
                  transform: `scale(${interpolate(cardExpand, [0, 1], [0.45, 1])})`,
                  opacity: interpolate(cardExpand, [0, 0.3], [0.2, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "3px solid #CBD5E1",
                    paddingBottom: 24,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: 44,
                        fontWeight: 900,
                        color: "#334155",
                        letterSpacing: 3,
                      }}
                    >
                      US FEDERAL RESERVE • FOMC
                    </div>
                    <div
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: 40,
                        fontWeight: 700,
                        color: "#64748B",
                        marginTop: 6,
                      }}
                    >
                      EMERGENCY RATE DECISION • 12:30 AM IST
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "16px 38px",
                      border: "6px solid #DC2626",
                      borderRadius: 14,
                      fontFamily: MONO_FONT,
                      fontSize: 52,
                      fontWeight: 900,
                      color: "#DC2626",
                      transform: `scale(${Math.max(0.85, urgentSlam)})`,
                    }}
                  >
                    URGENT
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: SERIF_FONT,
                    fontSize: 84,
                    fontWeight: 700,
                    color: "#090D16",
                    lineHeight: 1.14,
                    marginTop: 34,
                  }}
                >
                  Fed Hikes Interest Rates Again; Signals{" "}
                  <span
                    style={{
                      background: "rgba(220, 38, 38, 0.2)",
                      color: "#991B1B",
                      padding: "2px 16px",
                      borderRadius: 10,
                    }}
                  >
                    Higher For Longer ↑
                  </span>
                </div>

                {/* Live Rate Staircase Strip */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: 38,
                    padding: "26px 36px",
                    borderRadius: 22,
                    background: "#0F172A",
                    color: "#FFFFFF",
                  }}
                >
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 48,
                      fontWeight: 900,
                      color: "#FBBF24",
                    }}
                  >
                    POLICY RATE HIKE
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 74,
                      fontWeight: 900,
                      color: "#FF453A",
                    }}
                  >
                    +25 BPS ↑
                  </div>
                </div>
              </div>

              {/* Vertical Neon Cyan Stem */}
              <div
                style={{
                  width: 6,
                  height: stemH,
                  background: "linear-gradient(180deg, #38BDF8 0%, #FFFFFF 100%)",
                  boxShadow: "0 0 24px #38BDF8",
                }}
              />

              {/* Horizontal Rail + Glowing 12:30 AM Node */}
              <div
                style={{
                  width: "100%",
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: 3,
                    background:
                      "linear-gradient(90deg, transparent 0%, #38BDF8 50%, transparent 100%)",
                  }}
                />
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    background: "#FFFFFF",
                    border: "5px solid #38BDF8",
                    boxShadow: "0 0 36px #38BDF8",
                    marginTop: -18,
                  }}
                />
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 52,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    marginTop: 18,
                  }}
                >
                  12:30 AM • FED HIKE
                </div>
              </div>
            </div>
          </WhipBeatStage>
        )}

        {/* BEAT 1C (142..278f): Whip-Pan onto Textbook Crash Expectation + Jagged Dropping Tape */}
        {beat === 2 && (
          <WhipBeatStage startFrame={bRuleTrap} direction="right">
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: 20,
                paddingBottom: 40,
              }}
            >
              {/* Dynamic Cause -> Effect Pill Strip */}
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 32,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    padding: "36px 40px",
                    borderRadius: 36,
                    background: "rgba(38, 18, 8, 0.88)",
                    border: "3px solid #F59E0B",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 44,
                      fontWeight: 900,
                      color: "#FBBF24",
                    }}
                  >
                    TEXTBOOK RULE
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 78,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    FED RATES ↑
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 96,
                    fontWeight: 900,
                    color: "#FF3B30",
                  }}
                >
                  →
                </div>

                <div
                  style={{
                    flex: 1,
                    padding: "36px 40px",
                    borderRadius: 36,
                    background: "rgba(58, 10, 14, 0.9)",
                    border: "3.5px solid #FF3B30",
                    textAlign: "center",
                    boxShadow: "0 0 60px rgba(255, 59, 48, 0.35)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 44,
                      fontWeight: 900,
                      color: "#FCA5A5",
                    }}
                  >
                    EVERYONE EXPECTED
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 78,
                      fontWeight: 900,
                      color: "#FF453A",
                    }}
                  >
                    GOLD CRASH ↓
                  </div>
                </div>
              </div>

              {/* Spiky Dropping Red Neon Tape with Crosshair Scanner */}
              <div style={{ position: "relative", width: "100%", height: 680 }}>
                <svg
                  width={1800}
                  height={620}
                  viewBox="0 0 1600 580"
                  style={{ width: "100%", height: "100%", overflow: "visible" }}
                >
                  <defs>
                    <filter id="crashGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="8" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <line
                    x1={80}
                    y1={525}
                    x2={1520}
                    y2={525}
                    stroke="rgba(255,59,48,0.28)"
                    strokeWidth={3}
                    strokeDasharray="14 12"
                  />

                  <path
                    d={jaggedCrashPath}
                    fill="none"
                    stroke="#FF3B30"
                    strokeWidth={11}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={evolvedCrash.strokeDasharray}
                    strokeDashoffset={evolvedCrash.strokeDashoffset}
                    filter="url(#crashGlow)"
                  />

                  {/* Moving Radar Target Locked on Dropping Tip */}
                  <g transform={`translate(${crashTip.x}, ${crashTip.y})`}>
                    <circle
                      r={52}
                      fill="none"
                      stroke="#FF3B30"
                      strokeWidth={4}
                      strokeDasharray="18 14"
                      transform={`rotate(${frame * 4})`}
                    />
                    <circle r={24} fill="#FF3B30" opacity={0.34} />
                    <circle r={12} fill="#FFFFFF" stroke="#FF3B30" strokeWidth={5} />
                  </g>
                </svg>

                <div
                  style={{
                    position: "absolute",
                    left: 36,
                    bottom: 85,
                    fontFamily: MONO_FONT,
                    fontSize: 64,
                    fontWeight: 900,
                    color: "#FF453A",
                  }}
                >
                  PANIC SELLERS: “AAJ GOLD CRASH HOGA!”
                </div>
              </div>
            </div>
          </WhipBeatStage>
        )}

        {/* BEAT 1D (278..336f): Kinetic "GALAT ✕" Shock Slam + Red Border Pulse */}
        {beat === 3 && (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: 36,
            }}
          >
            <div
              style={{
                padding: "54px 120px",
                borderRadius: 44,
                background: "rgba(22, 4, 6, 0.94)",
                border: "7px solid #FF3B30",
                boxShadow:
                  "0 0 140px rgba(255, 59, 48, 0.72), inset 0 0 60px rgba(255, 59, 48, 0.22)",
                transform: `scale(${Math.max(0.85, galatBurst)})`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 54,
                  fontWeight: 900,
                  color: "#FCA5A5",
                  letterSpacing: 6,
                }}
              >
                TEXTBOOK RULE BROKEN
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 220,
                  fontWeight: 900,
                  color: "#FF3B30",
                  lineHeight: 0.96,
                  marginTop: 10,
                }}
              >
                GALAT ✕
              </div>
            </div>
          </div>
        )}

        {/* BEAT 1E (336..476f): High-Volatility V-Reversal Spike Ride -> Smoothly Handoffs to Dock */}
        {beat === 4 && (
          <WhipBeatStage startFrame={bRocket} direction="left">
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "center",
                transform: `translateY(${dockHandoffY}px) scale(${dockHandoffScale})`,
              }}
            >
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 48,
                      fontWeight: 900,
                      color: "#6EE7B7",
                      letterSpacing: 4,
                    }}
                  >
                    WITHIN HOURS • V-REVERSAL
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 102,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    ₹{counterPrice.toLocaleString("en-IN")}
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 176,
                      fontWeight: 900,
                      color: "#34D399",
                      lineHeight: 0.92,
                      textShadow: "0 0 60px rgba(52, 211, 153, 0.58)",
                    }}
                  >
                    +2% ↑
                  </div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 46,
                      fontWeight: 900,
                      color: "#A7F3D0",
                    }}
                  >
                    GOLD RALLIES HARD
                  </div>
                </div>
              </div>

              {/* Spiky Multi-Milestone V-Reversal Curve */}
              <div style={{ position: "relative", width: "100%", height: 580 }}>
                <svg
                  width={1800}
                  height={560}
                  viewBox="0 0 1600 540"
                  style={{ width: "100%", height: "100%", overflow: "visible" }}
                >
                  <defs>
                    <filter id="vGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="8" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <line
                    x1={70}
                    y1={465}
                    x2={1520}
                    y2={465}
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth={3}
                    strokeDasharray="12 12"
                  />

                  <path
                    d={vReversalDrop}
                    fill="none"
                    stroke="#FF3B30"
                    strokeWidth={10}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#vGlow)"
                  />

                  <path
                    d={vReversalUp}
                    fill="none"
                    stroke="#34D399"
                    strokeWidth={11}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={evolvedUp.strokeDasharray}
                    strokeDashoffset={evolvedUp.strokeDashoffset}
                    filter="url(#vGlow)"
                  />

                  {/* Live Milestone Popups along V-Rally */}
                  <circle cx={540} cy={465} r={10} fill="#FF3B30" stroke="#FFFFFF" strokeWidth={3} />
                  <text
                    x={540}
                    y={518}
                    textAnchor="middle"
                    fill="#FCA5A5"
                    fontFamily={MONO_FONT}
                    fontSize={38}
                    fontWeight={900}
                  >
                    12:30 AM DIP
                  </text>

                  {rocketProg > 0.55 && (
                    <g>
                      <circle cx={1065} cy={170} r={9} fill="#38BDF8" stroke="#FFFFFF" strokeWidth={3} />
                      <text
                        x={1020}
                        y={135}
                        textAnchor="middle"
                        fill="#7DD3FC"
                        fontFamily={MONO_FONT}
                        fontSize={38}
                        fontWeight={900}
                      >
                        01:00 AM TWIST
                      </text>
                    </g>
                  )}

                  <circle cx={rocketTip.x} cy={rocketTip.y} r={28} fill="#34D399" opacity={0.35} />
                  <circle
                    cx={rocketTip.x}
                    cy={rocketTip.y}
                    r={12}
                    fill="#FFFFFF"
                    stroke="#34D399"
                    strokeWidth={5}
                  />
                </svg>
              </div>

              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 52,
                  fontWeight: 900,
                  color: "#FBBF24",
                  letterSpacing: 4,
                }}
              >
                LOADING 3-MONTH FULL TIMELINE...
              </div>
            </div>
          </WhipBeatStage>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
