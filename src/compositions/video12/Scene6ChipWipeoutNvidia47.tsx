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
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalAtmosphere, useCameraShake } from "../video9/Video9Visuals";
import { V12_RED, Video12Stamp } from "./Video12Visuals";

export const Scene6ChipWipeoutNvidia47: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shake = useCameraShake(140, 7, 22);
  const chipPct = Math.round(interpolate(frame, [10, 56], [0, 35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const nvdaPct = Math.round(interpolate(frame, [62, 118], [0, 47], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const intcPct = Math.round(interpolate(frame, [185, 248], [0, 60], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const erasedT = interpolate(frame, [122, 178], [0, 2.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cutoutIn = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_SNAPPY });
  const statIn = spring({ frame: Math.max(0, frame - 120), fps, config: SPRING_BOUNCY });

  const bars = [
    { name: "CHIPS INDEX", val: `-${chipPct}%`, pct: chipPct / 65, delay: 8, dark: false },
    { name: "NVIDIA", val: `-${nvdaPct}%`, pct: nvdaPct / 65, delay: 58, dark: true },
    { name: "INTEL", val: `-${intcPct}%+`, pct: intcPct / 65, delay: 182, dark: false },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 48%, #E11D2E 0%, ${V12_RED} 55%, #6A0710 100%)`,
        transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg)`,
      }}
    >
      {/* Subtle halftone texture */}
      <AbsoluteFill
        style={{
          opacity: 0.14,
          backgroundImage: "radial-gradient(rgba(0,0,0,0.65) 2px, transparent 2px)",
          backgroundSize: "24px 24px",
        }}
      />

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
        {/* Top half: Jensen Huang studio portrait + $2.7T Market Cap Erased hero block */}
        <div
          style={{
            position: "relative",
            width: 1840,
            height: 980,
            display: "grid",
            gridTemplateColumns: "0.88fr 1.12fr",
            gap: 36,
            opacity: cutoutIn,
          }}
        >
          <div
            style={{
              background: "rgba(9, 9, 13, 0.94)",
              border: "5px solid #FFFFFF",
              borderRadius: 32,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              position: "relative",
              boxShadow: "0 34px 90px rgba(0,0,0,0.68)",
            }}
          >
            <Img
              src={staticFile("images/video12/cutouts/jensen_huang.png")}
              style={{ height: 840, width: "auto" }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 24,
                padding: "12px 30px",
                background: V12_RED,
                border: "3px solid #FFFFFF",
                borderRadius: 12,
                fontFamily: MONO_FONT,
                fontSize: 38,
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              SINCE OCT PEAK
            </div>
          </div>

          <div
            style={{
              padding: "56px 50px",
              background: "rgba(9, 9, 13, 0.95)",
              border: "5px solid #FFFFFF",
              borderRadius: 32,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 34px 90px rgba(0,0,0,0.68)",
              transform: `scale(${interpolate(statIn, [0, 1], [0.95, 1])})`,
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3", letterSpacing: 2 }}>
              NVIDIA VALUE ERASED
            </div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 190, fontWeight: 900, lineHeight: 0.88, color: "#FFFFFF" }}>
              -${erasedT.toFixed(1)}<span style={{ color: V12_RED, fontSize: 132 }}>T</span>
            </div>
            <div>
              <Video12Stamp text="-$2.7 TRILLION" delay={140} tiltDeg={-3} fontSize={72} />
            </div>
          </div>
        </div>

        {/* Bottom half: 3 Monumental Vertical Crash Drawdown Pillars */}
        <div
          style={{
            width: 1840,
            height: 980,
            padding: "46px 50px",
            background: "rgba(9, 9, 13, 0.94)",
            border: "5px solid #FFFFFF",
            borderRadius: 34,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 44,
            alignItems: "end",
            boxShadow: "0 38px 95px rgba(0,0,0,0.72)",
          }}
        >
          {bars.map((b) => {
            const p = spring({ frame: Math.max(0, frame - b.delay), fps, config: SPRING_SNAPPY });
            const barH = Math.max(140, Math.round(b.pct * 520 * p));
            return (
              <div
                key={b.name}
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.9 }}>
                  {b.val}
                </div>
                <div
                  style={{
                    width: "100%",
                    height: barH,
                    background: b.dark ? "#FFFFFF" : V12_RED,
                    border: "4px solid #FFFFFF",
                    borderRadius: 24,
                    boxShadow: "0 20px 55px rgba(220,20,36,0.45)",
                  }}
                />
                <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FECDD3", letterSpacing: 2 }}>
                  {b.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <TacticalAtmosphere alarmPulse={0.28} />
    </AbsoluteFill>
  );
};
