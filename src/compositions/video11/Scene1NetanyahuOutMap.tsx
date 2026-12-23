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
import {
  EditorialCrimsonBackdrop,
  IsraelCrimsonVectorMap,
  V11_RED,
  Video11StampBanner,
} from "./Video11Visuals";

export const Scene1NetanyahuOutMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase A (0-105f): Dark crimson Israel map + Netanyahu cutout + "OUT" slam
  // Phase B (105-252f): "~19 YEARS" giant rolling odometer + historical PM terms
  const isPhaseB = frame >= 102;
  const shake = useCameraShake(16, 7, 22);
  const punchZoom = isPhaseB
    ? interpolate(frame, [102, 118], [1.0, 1.04], { extrapolateRight: "clamp" })
    : interpolate(frame, [0, 102], [1.0, 1.03], { extrapolateRight: "clamp" });

  const portraitEnter = spring({ frame, fps, config: SPRING_SNAPPY });
  const counterYears = Math.round(
    interpolate(frame, [96, 152], [0, 19], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const termsEnter = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: SPRING_BOUNCY,
  });

  const termEras = [
    { span: "1996 – 1999", label: "TERM I" },
    { span: "2009 – 2021", label: "TERM II" },
    { span: "2022 – 2026", label: "TERM III" },
  ];

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg) scale(${punchZoom})`,
      }}
    >
      {/* Atmospheric Knesset backdrop + Scene-1-only Israel Crimson Tactical Map */}
      <EditorialCrimsonBackdrop
        src="images/video11/plates/knesset_exterior_noir.jpg"
        opacity={0.34}
        redWash={0.32}
      />
      <IsraelCrimsonVectorMap />

      {/* Center Zone Hero Anchor (y = 960..2600px) */}
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 980,
          bottom: 1220,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Massive monochrome/editorial Netanyahu studio portrait cutout */}
        <div
          style={{
            position: "relative",
            width: 1760,
            height: 1160,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          <Img
            src={staticFile("images/video11/cutouts/netanyahu_front.png")}
            style={{
              height: 1140,
              width: "auto",
              objectFit: "contain",
              opacity: portraitEnter,
              transform: `scale(${interpolate(portraitEnter, [0, 1], [0.92, 1])})`,
              filter: isPhaseB
                ? "grayscale(0.75) contrast(1.22) drop-shadow(0 30px 75px rgba(0,0,0,0.88))"
                : "contrast(1.12) saturate(0.88) drop-shadow(0 30px 75px rgba(0,0,0,0.88))",
            }}
          />

          {/* Slanted OUT crimson stamp slamming onto Netanyahu */}
          {!isPhaseB && (
            <div
              style={{
                position: "absolute",
                top: 420,
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 20,
              }}
            >
              <Video11StampBanner
                text="OUT"
                delay={14}
                tiltDeg={-6}
                fontSize={165}
                bg={V11_RED}
                textColor="#FFFFFF"
                borderColor="#FFFFFF"
              />
            </div>
          )}

          {/* Phase B: Giant ~19 YEARS Odometer overlay centered prominently */}
          {isPhaseB && (
            <div
              style={{
                position: "absolute",
                bottom: 20,
                left: "50%",
                transform: "translateX(-50%)",
                width: 1580,
                padding: "36px 56px",
                background: "rgba(9, 9, 13, 0.94)",
                border: "5px solid #FFFFFF",
                borderRadius: 30,
                boxShadow: "0 36px 95px rgba(0,0,0,0.92)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 40,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 40,
                    fontWeight: 900,
                    color: "#FECDD3",
                    letterSpacing: 3,
                  }}
                >
                  LONGEST RUN IN ISRAELI HISTORY
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 184,
                    fontWeight: 900,
                    lineHeight: 0.88,
                    color: "#FFFFFF",
                  }}
                >
                  ~{counterYears} <span style={{ color: V11_RED }}>YRS</span>
                </div>
              </div>
              <div
                style={{
                  padding: "20px 38px",
                  background: V11_RED,
                  borderRadius: 18,
                  border: "4px solid #FFFFFF",
                  fontFamily: MONO_FONT,
                  fontSize: 52,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: 3,
                }}
              >
                PM OUSTED
              </div>
            </div>
          )}
        </div>

        {/* Bottom-of-Center-Zone Term Pills (y ~ 2260-2520px, well above IG safe line!) */}
        <div
          style={{
            width: 1760,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 28,
            opacity: isPhaseB ? termsEnter : portraitEnter,
            transform: `translateY(${interpolate(
              isPhaseB ? termsEnter : portraitEnter,
              [0, 1],
              [28, 0],
            )}px)`,
          }}
        >
          {termEras.map((term, idx) => (
            <div
              key={term.span}
              style={{
                padding: "28px 26px",
                background:
                  idx === 2 ? "rgba(220,20,36,0.92)" : "rgba(12,12,16,0.92)",
                border:
                  idx === 2
                    ? "4px solid #FFFFFF"
                    : "3px solid rgba(255,255,255,0.28)",
                borderRadius: 22,
                textAlign: "center",
                boxShadow: "0 20px 55px rgba(0,0,0,0.75)",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 900,
                  color: idx === 2 ? "#FFFFFF" : "#FECDD3",
                  letterSpacing: 2.5,
                }}
              >
                {term.label}
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 58,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                {term.span}
              </div>
            </div>
          ))}
        </div>
      </div>

      <TacticalAtmosphere alarmPulse={frame < 40 ? 0.55 : 0.25} />
    </AbsoluteFill>
  );
};
