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
import { SPRING_BOUNCY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalAtmosphere, useCameraShake } from "../video9/Video9Visuals";
import {
  DynamicBackdropStage,
  V12_PAPER,
  V12_RED,
  V12_RED_BRIGHT,
  Video12Stamp,
} from "./Video12Visuals";

export const Scene7DotCom2000Comparison: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..162f): 40%+ S&P 500 Concentration 10x10 pulsing market matrix + NYSE floor photo
  // Micro-beat B (162..327f): AI Dot-Com 2000 backdrop + Nasdaq Times Square photo + 15 YEARS JUST TO RECOVER clock
  const isDotCom = frame >= 162;
  const shake = useCameraShake(172, 6, 18);
  const dotPop = spring({ frame: Math.max(0, frame - 166), fps, config: SPRING_BOUNCY });

  const litTiles = Math.round(
    interpolate(frame, [10, 68], [0, 42], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const recoveryYears = Math.round(
    interpolate(frame, [205, 275], [0, 15], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg)`,
      }}
    >
      <DynamicBackdropStage
        src={
          isDotCom
            ? "images/video12/ai/dotcom_2000.jpg"
            : "images/video12/plates/nyse_floor.jpg"
        }
        opacity={0.5}
        redWash={0.34}
      />

      {!isDotCom ? (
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
          {/* Large 10x10 S&P 500 Concentration Square Matrix */}
          <div
            style={{
              width: 1840,
              height: 1180,
              padding: "50px 56px",
              background: "rgba(9, 9, 13, 0.94)",
              border: `5px solid ${V12_RED}`,
              borderRadius: 34,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 56,
              boxShadow: "0 38px 95px rgba(0,0,0,0.88)",
            }}
          >
            {/* 10x10 glowing matrix grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(10, 68px)",
                gap: 16,
              }}
            >
              {Array.from({ length: 100 }, (_, i) => {
                const active = i < litTiles;
                return (
                  <div
                    key={i}
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 12,
                      background: active ? V12_RED_BRIGHT : "rgba(255,255,255,0.12)",
                      border: active ? "3px solid #FFFFFF" : "2px solid rgba(255,255,255,0.2)",
                      boxShadow: active ? `0 0 18px ${V12_RED_BRIGHT}` : "none",
                    }}
                  />
                );
              })}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3", letterSpacing: 2 }}>
                S&P 500 WEIGHT
              </div>
              <div style={{ marginTop: 12, fontFamily: JAKARTA_FONT, fontSize: 210, fontWeight: 900, lineHeight: 0.88, color: "#FFFFFF" }}>
                &gt;40%
              </div>
              <div style={{ marginTop: 18, fontFamily: JAKARTA_FONT, fontSize: 64, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.06 }}>
                HELD BY AI GIANTS ALONE
              </div>
            </div>
          </div>

          <div
            style={{
              width: 1840,
              height: 760,
              display: "grid",
              gridTemplateColumns: "0.78fr 1.22fr",
              gap: 36,
            }}
          >
            <div
              style={{
                borderRadius: 30,
                overflow: "hidden",
                border: "5px solid rgba(255,255,255,0.85)",
                boxShadow: "0 34px 90px rgba(0,0,0,0.85)",
              }}
            >
              <Img
                src={staticFile("images/video12/ai/dotcom_2000.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div
              style={{
                padding: "48px 50px",
                background: V12_PAPER,
                borderRadius: 30,
                border: "5px solid #09090D",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 34px 90px rgba(0,0,0,0.85)",
              }}
            >
              <div style={{ padding: "12px 26px", alignSelf: "flex-start", background: "#09090D", borderRadius: 12, fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FFFFFF" }}>
                CONCENTRATION WARNING
              </div>
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 82, fontWeight: 900, lineHeight: 1.04, color: "#09090D" }}>
                More top-heavy than <span style={{ color: V12_RED }}>2000 dot-com</span> stocks
              </div>
            </div>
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
          {/* Large Framed Nasdaq Times Square + 2000 Dot-Com Era Contrast */}
          <div
            style={{
              width: 1840,
              height: 980,
              borderRadius: 32,
              overflow: "hidden",
              border: "5px solid #FFFFFF",
              position: "relative",
              boxShadow: "0 36px 95px rgba(0,0,0,0.88)",
            }}
          >
            <Img
              src={staticFile("images/video12/plates/nasdaq_times_square.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${interpolate(frame, [162, 327], [1.0, 1.09], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })})`,
                filter: "contrast(1.16) saturate(0.75)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(7,7,9,0.92) 100%)",
              }}
            />
            <div style={{ position: "absolute", left: 46, bottom: 38 }}>
              <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3" }}>
                YEAR 2000 DOT-COM BUST
              </div>
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 96, fontWeight: 900, color: "#FFFFFF" }}>
                NASDAQ CRASH PARALLEL
              </div>
            </div>
            <div style={{ position: "absolute", right: 44, top: 40 }}>
              <Video12Stamp text="YEAR 2000" delay={172} tiltDeg={-4} fontSize={74} />
            </div>
          </div>

          <div
            style={{
              width: 1840,
              height: 980,
              padding: "56px 58px",
              background: V12_RED,
              border: "5px solid #FFFFFF",
              borderRadius: 34,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: dotPop,
              boxShadow: "0 38px 95px rgba(220,20,36,0.52)",
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFFFFF", letterSpacing: 2.5 }}>
              NASDAQ BREAKEVEN WAIT
            </div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 220, fontWeight: 900, lineHeight: 0.88, color: "#FFFFFF" }}>
              {recoveryYears} YEARS
            </div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 64, fontWeight: 900, color: "#FFE4E6" }}>
              JUST TO RECOVER BACK TO ZERO
            </div>
          </div>
        </div>
      )}

      <TacticalAtmosphere alarmPulse={0.3} />
    </AbsoluteFill>
  );
};
