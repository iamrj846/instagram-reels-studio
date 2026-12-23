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
import { Flame, Lock } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalAtmosphere, useCameraShake } from "../video9/Video9Visuals";
import {
  DynamicBackdropStage,
  FramedClipCard,
  V12_RED,
  V12_RED_BRIGHT,
  Video12Stamp,
} from "./Video12Visuals";

export const Scene3FedDoubleShockNscale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..186f): Real Fed Chair Jerome Powell video + Fed AI facade + Hot Inflation + Rate Hike
  // Micro-beat B (186..470f): Halted AI Data Center AI art + Real Grace Hopper GPU Server video + Nscale x Anthropic Paused toggle
  const isDataCenter = frame >= 186;
  const shake = useCameraShake(44, 6, 16);
  const lockShake = useCameraShake(260, 7, 22);

  const powellIn = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_SNAPPY });
  const debtSwitch = spring({ frame: Math.max(0, frame - 245), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x + lockShake.x}px, ${shake.y + lockShake.y}px, 0) rotate(${shake.rot + lockShake.rot}deg)`,
      }}
    >
      <DynamicBackdropStage
        src={
          isDataCenter
            ? "images/video12/ai/datacenter_halted.jpg"
            : "images/video12/ai/fed_shock.jpg"
        }
        opacity={0.54}
        redWash={0.34}
      />

      {!isDataCenter ? (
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
          {/* Real public-domain Fed Chair Jerome Powell video */}
          <FramedClipCard
            src="videos/video-12/clips/powell_fed.mp4"
            tag="FEDERAL RESERVE • JEROME POWELL"
            caption="HOT INFLATION HITS AFTER FED RATE HIKE"
            width={1840}
            height={1020}
          />

          {/* Balanced Cutout + Shock Metric Two-Card Block */}
          <div
            style={{
              position: "relative",
              width: 1840,
              height: 920,
              display: "grid",
              gridTemplateColumns: "0.95fr 1.05fr",
              gap: 38,
              opacity: powellIn,
            }}
          >
            <div
              style={{
                background: V12_RED,
                border: "5px solid #FFFFFF",
                borderRadius: 32,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                position: "relative",
                boxShadow: "0 34px 90px rgba(220,20,36,0.5)",
              }}
            >
              <Img
                src={staticFile("images/video12/ai/fed_shock.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(7,7,9,0.88) 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 28,
                  padding: "14px 34px",
                  background: V12_RED,
                  border: "3px solid #FFFFFF",
                  borderRadius: 12,
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                FED RATE HIKE
              </div>
            </div>

            <div
              style={{
                padding: "50px 44px",
                background: "rgba(9, 9, 13, 0.95)",
                border: `5px solid ${V12_RED}`,
                borderRadius: 32,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 34px 90px rgba(0,0,0,0.88)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <Flame size={60} color={V12_RED_BRIGHT} />
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#FECDD3",
                  }}
                >
                  MACRO SQUEEZE
                </span>
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 108,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 0.96,
                }}
              >
                DOUBLE SHOCK
              </div>
              <div
                style={{
                  padding: "22px 30px",
                  background: "rgba(220,20,36,0.22)",
                  border: `3px solid ${V12_RED}`,
                  borderRadius: 18,
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                CPI HOT + RATE HIKE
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
          {/* Real Nvidia Grace Hopper Server Hardware Video */}
          <FramedClipCard
            src="videos/video-12/clips/gpu_server.mp4"
            tag="AI INFRASTRUCTURE • DEBT CRUNCH"
            caption="NSCALE PAUSES ANTHROPIC DATA-CENTER BUILD"
            width={1840}
            height={1020}
          />

          {/* Large Tall Data-Center Debt Lock Card */}
          <div
            style={{
              position: "relative",
              width: 1840,
              height: 920,
              padding: "56px 56px",
              background: "rgba(9, 9, 13, 0.94)",
              border: `5px solid ${debtSwitch > 0.5 ? V12_RED : "#10B981"}`,
              borderRadius: 34,
              boxShadow: "0 38px 95px rgba(0,0,0,0.9)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 44,
                    fontWeight: 900,
                    color: "#FECDD3",
                    letterSpacing: 2.5,
                  }}
                >
                  NSCALE × ANTHROPIC PROJECT
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 106,
                    fontWeight: 900,
                    lineHeight: 0.96,
                    color: "#FFFFFF",
                  }}
                >
                  EXPENSIVE DEBT CHOKES AI BOOM
                </div>
              </div>
              <div
                style={{
                  width: 170,
                  height: 170,
                  borderRadius: "50%",
                  background: V12_RED,
                  border: "5px solid #FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Lock size={88} color="#FFFFFF" strokeWidth={2.6} />
              </div>
            </div>

            {/* Interactive Power Toggle Switch snapping Green -> Red PAUSED */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "30px 40px",
                background: "rgba(255,255,255,0.06)",
                borderRadius: 24,
                border: "3px solid rgba(255,255,255,0.22)",
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 46,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                DATA-CENTER FUNDING PIPELINE
              </span>
              <div
                style={{
                  width: 300,
                  height: 112,
                  borderRadius: 56,
                  background: debtSwitch > 0.5 ? V12_RED : "#10B981",
                  border: "4px solid #FFFFFF",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 16px",
                }}
              >
                <div
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: "50%",
                    background: "#FFFFFF",
                    transform: `translateX(${interpolate(debtSwitch, [0, 1], [176, 0])}px)`,
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    right: 34,
                    fontFamily: MONO_FONT,
                    fontSize: 38,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    opacity: debtSwitch,
                  }}
                >
                  HALT
                </span>
              </div>
            </div>

            <div style={{ position: "absolute", right: 70, bottom: 260 }}>
              <Video12Stamp text="PAUSED" delay={258} tiltDeg={-7} fontSize={94} />
            </div>
          </div>
        </div>
      )}

      <TacticalAtmosphere alarmPulse={0.34} />
    </AbsoluteFill>
  );
};
