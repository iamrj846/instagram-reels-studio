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
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { ArrowDownRight } from "lucide-react";
import { SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalAtmosphere, useCameraShake } from "../video9/Video9Visuals";
import {
  DynamicBackdropStage,
  V12_RED,
  V12_RED_BRIGHT,
  Video12Stamp,
} from "./Video12Visuals";

export const Scene5Oct6Nov5GapTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..180f): OCT 6 crack -> NOV 5 Dow -1,833 points evolving SVG curve + NYSE exterior photo
  // Micro-beat B (180..515f): 9:30 AM NY Open violent gap-up / gap-down oscillator + Institutions -> Retail trap
  const isTrap = frame >= 180;
  const shake = useCameraShake(96, 6, 18);
  const trapShake = useCameraShake(275, 7, 22);

  const curvePath = "M 60 120 L 420 140 L 680 280 L 960 220 L 1220 440 L 1580 560";
  const pathProg = interpolate(frame, [10, 120], [0.05, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const evolved = evolvePath(pathProg, curvePath);
  const curveTip = getPointAtLength(curvePath, getLength(curvePath) * pathProg);

  const novNum = Math.round(
    interpolate(frame, [30, 95], [0, 1833], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Violent gap-up/gap-down intraday wave
  const gapWave = "M 60 300 L 240 120 L 340 420 L 520 150 L 660 470 L 880 180 L 1060 510 L 1360 210 L 1580 540";
  const gapProg = interpolate(frame, [186, 280], [0.05, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const evolvedGap = evolvePath(gapProg, gapWave);
  const flowPhase = (frame * 0.04) % 1;
  const trapPop = spring({ frame: Math.max(0, frame - 186), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x + trapShake.x}px, ${shake.y + trapShake.y}px, 0) rotate(${shake.rot + trapShake.rot}deg)`,
      }}
    >
      <DynamicBackdropStage
        src={
          isTrap
            ? "images/video12/plates/wall_st_night.jpg"
            : "images/video12/plates/nyse_exterior.jpg"
        }
        opacity={0.44}
        redWash={0.34}
      />

      {!isTrap ? (
        <div
          style={{
            position: "absolute",
            left: 130,
            right: 130,
            top: 900,
            bottom: 880,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Large NYSE Exterior + OCT 6 / NOV 5 Milestone Cards */}
          <div
            style={{
              width: 1840,
              height: 820,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 36,
            }}
          >
            <div
              style={{
                borderRadius: 30,
                overflow: "hidden",
                border: "4px solid rgba(255,255,255,0.85)",
                position: "relative",
              }}
            >
              <Img
                src={staticFile("images/video12/plates/nyse_exterior.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(7,7,9,0.92) 100%)",
                }}
              />
              <div style={{ position: "absolute", left: 36, bottom: 32 }}>
                <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FECDD3" }}>
                  FIRST CRACK
                </div>
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 98, fontWeight: 900, color: "#FFFFFF" }}>
                  OCT 6
                </div>
              </div>
            </div>

            <div
              style={{
                padding: "48px 44px",
                background: V12_RED,
                border: "5px solid #FFFFFF",
                borderRadius: 30,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 34px 90px rgba(220,20,36,0.48)",
              }}
            >
              <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFFFFF" }}>
                NOV 5 • DOW CRASH
              </div>
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 174, fontWeight: 900, lineHeight: 0.9, color: "#FFFFFF" }}>
                -{novNum.toLocaleString()}
              </div>
              <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE4E6" }}>
                POINTS WIPED IN ONE SESSION
              </div>
            </div>
          </div>

          {/* Interactive Evolving Timeline Crash Curve */}
          <div
            style={{
              width: 1840,
              height: 1120,
              padding: "48px 50px",
              background: "rgba(9, 9, 13, 0.94)",
              border: `4px solid ${V12_RED}`,
              borderRadius: 34,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 38px 95px rgba(0,0,0,0.88)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3", letterSpacing: 2 }}>
                BUBBLE FRACTURE TIMELINE
              </span>
              <span style={{ padding: "12px 28px", background: V12_RED, borderRadius: 12, fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FFFFFF" }}>
                OCT 6 → NOV 5
              </span>
            </div>

            <svg width={1740} height={680} viewBox="0 0 1660 660">
              <line x1={40} y1={120} x2={1620} y2={120} stroke="rgba(255,255,255,0.22)" strokeDasharray="14 12" strokeWidth={3} />
              <path
                d={curvePath}
                fill="none"
                stroke={V12_RED_BRIGHT}
                strokeWidth={14}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={evolved.strokeDasharray}
                strokeDashoffset={evolved.strokeDashoffset}
              />
              <circle cx={60} cy={120} r={22} fill="#FFFFFF" stroke={V12_RED} strokeWidth={7} />
              {curveTip && (
                <circle cx={curveTip.x} cy={curveTip.y} r={28} fill={V12_RED_BRIGHT} stroke="#FFFFFF" strokeWidth={7} />
              )}
            </svg>
          </div>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            left: 130,
            right: 130,
            top: 900,
            bottom: 880,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* 9:30 AM Violent Gap-Up / Gap-Down Oscillator */}
          <div
            style={{
              position: "relative",
              width: 1840,
              height: 1020,
              padding: "46px 50px",
              background: "rgba(9, 9, 13, 0.94)",
              border: "5px solid #FFFFFF",
              borderRadius: 34,
              opacity: trapPop,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3" }}>
                  9:30 AM NEW YORK OPEN
                </div>
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, color: "#FFFFFF" }}>
                  VIOLENT GAP WHIPLASH
                </div>
              </div>
              <Video12Stamp text="BULL TRAP" delay={265} tiltDeg={-5} fontSize={74} />
            </div>

            <svg width={1740} height={620} viewBox="0 0 1660 600">
              <line x1={40} y1={300} x2={1620} y2={300} stroke="rgba(255,255,255,0.22)" strokeDasharray="12 12" strokeWidth={3} />
              <path
                d={gapWave}
                fill="none"
                stroke={V12_RED_BRIGHT}
                strokeWidth={12}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={evolvedGap.strokeDasharray}
                strokeDashoffset={evolvedGap.strokeDashoffset}
              />
            </svg>
          </div>

          {/* Flowing Money Trap: Institutions Unloading -> Retail Dip-Buyers */}
          <div
            style={{
              width: 1840,
              height: 920,
              display: "grid",
              gridTemplateColumns: "1fr 0.25fr 1fr",
              gap: 24,
              alignItems: "center",
            }}
          >
            <div
              style={{
                height: "100%",
                padding: "56px 44px",
                background: "rgba(18, 18, 24, 0.95)",
                border: "4px solid rgba(255,255,255,0.45)",
                borderRadius: 30,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FECDD3" }}>
                SMART MONEY EXIT
              </div>
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 92, fontWeight: 900, lineHeight: 0.96, color: "#FFFFFF" }}>
                BIG INSTITUTIONS
              </div>
              <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#E4E4E7" }}>
                UNLOAD ON REBOUNDS
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
              {[0, 1, 2].map((i) => (
                <ArrowDownRight
                  key={i}
                  size={74}
                  color={V12_RED_BRIGHT}
                  strokeWidth={3.5}
                  style={{ opacity: 0.3 + 0.7 * Math.max(0, Math.sin((flowPhase * Math.PI * 2) - i)) }}
                />
              ))}
            </div>

            <div
              style={{
                height: "100%",
                padding: "56px 44px",
                background: V12_RED,
                border: "5px solid #FFFFFF",
                borderRadius: 30,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFFFFF" }}>
                CAUGHT AT TOP
              </div>
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 92, fontWeight: 900, lineHeight: 0.96, color: "#FFFFFF" }}>
                RETAIL DIP-BUYERS
              </div>
              <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE4E6" }}>
                HOLDING THE BAG
              </div>
            </div>
          </div>
        </div>
      )}

      <TacticalAtmosphere alarmPulse={0.34} />
    </AbsoluteFill>
  );
};
