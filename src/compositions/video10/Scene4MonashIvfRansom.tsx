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
import { FileLock2, HeartPulse } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  AttackTimelineRibbon,
  EditorialStampBanner,
  TacticalAtmosphere,
  V9_BLACK,
  V9_PAPER,
  V9_RED,
  V9_RED_BRIGHT,
  useCameraShake,
} from "./Video10Visuals";

/**
 * Scene 4 (1787 -> 2050f, 263f): Monash IVF Extortion Vault
 * Tall Balanced Center-Zone Card featuring lab.jpg Microscope Subject Photo!
 */
export const Scene4MonashIvfRansom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame, fps, config: SPRING_SNAPPY });
  const ransomPop = spring({ frame: frame - 140, fps, config: SPRING_BOUNCY });

  const patientCount = Math.round(
    interpolate(frame, [45, 118], [0, 18000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const shakeRansom = useCameraShake(140, 6, 18);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: V9_BLACK,
        overflow: "hidden",
        transform: `translate(${shakeRansom.x}px, ${shakeRansom.y}px)`,
      }}
    >
      <Img
        src={staticFile("images/video10/server_rack_crimson.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.42,
          transform: `scale(${interpolate(frame, [0, 263], [1.04, 1.15])})`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(220,20,36,0.34) 0%, rgba(7,7,9,0.94) 80%)",
          pointerEvents: "none",
        }}
      />

      {/* Tall Hero Medical Dossier strictly anchored in Center Zone (y = 1020..2260) */}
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
          alignItems: "center",
          gap: 30,
        }}
      >
        <div
          style={{
            width: "100%",
            borderRadius: 28,
            background: V9_PAPER,
            color: "#09090B",
            border: "6px solid #09090B",
            overflow: "hidden",
            boxShadow: "0 34px 100px rgba(0,0,0,0.92)",
            transform: `translateY(${interpolate(cardPop, [0, 1], [120, 0])}px)`,
          }}
        >
          {/* Top Subject Photograph: Lab Microscope */}
          <div style={{ position: "relative", height: 420, width: "100%" }}>
            <Img
              src={staticFile("images/video10/subjects/lab.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(9,9,11,0.9) 100%)",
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
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <HeartPulse size={56} color={V9_RED_BRIGHT} strokeWidth={2.5} />
                <span style={{ fontFamily: JAKARTA_FONT, fontSize: 64, fontWeight: 900, color: "#FFFFFF" }}>
                  MONASH IVF
                </span>
              </div>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "12px 26px",
                  background: V9_RED,
                  color: "#FFFFFF",
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 900,
                }}
              >
                <FileLock2 size={38} color="#FFFFFF" strokeWidth={2.5} />
                RANSOM THREAT
              </span>
            </div>
          </div>

          <div style={{ padding: "36px 56px 46px" }}>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 192,
                fontWeight: 900,
                color: V9_RED,
                lineHeight: 0.9,
                letterSpacing: -4,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {patientCount.toLocaleString("en-US")}
            </div>

            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 64,
                fontWeight: 900,
                color: "#09090B",
                marginTop: 12,
              }}
            >
              FERTILITY PATIENT RECORDS
            </div>

            <div
              style={{
                marginTop: 20,
                padding: "18px 30px",
                background: "#09090B",
                borderRadius: 14,
                fontFamily: MONO_FONT,
                fontSize: 40,
                fontWeight: 900,
                color: V9_RED_BRIGHT,
                letterSpacing: 2,
              }}
            >
              DEADLINE: SUNDAY • PAY OR LEAKS
            </div>
          </div>
        </div>

        {frame >= 140 && (
          <EditorialStampBanner
            text="PAY OR LEAK"
            variant="crimson"
            tiltDeg={-2.5}
            fontSize={96}
            scale={interpolate(ransomPop, [0, 1], [1.22, 1])}
          />
        )}
      </div>

      <AttackTimelineRibbon
        activeStage="DEC6"
        statsLabel="18,000 PATIENT FILES"
      />
      <TacticalAtmosphere alarmPulse={frame >= 140 ? 0.6 : 0} />
    </AbsoluteFill>
  );
};
