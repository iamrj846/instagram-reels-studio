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
import { SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalAtmosphere, useCameraShake } from "../video9/Video9Visuals";
import {
  DynamicBackdropStage,
  FramedClipCard,
  V12_PAPER,
  V12_RED,
  Video12Stamp,
} from "./Video12Visuals";

export const Scene4NvidiaLawsuitsChipTumble: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..145f): Fractured 3D GPU AI backdrop + Jensen Huang & Lisa Su cutouts + AI Cloud -10% & Intel/AMD/Nvidia plunge
  // Micro-beat B (145..331f): Real Jensen Huang + C-SPAN Senate oversight videos + SEC Filing Lawsuits paper dossier
  const isLawsuits = frame >= 145;
  const shake = useCameraShake(160, 7, 20);
  const swipe = interpolate(frame, [185, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg)`,
      }}
    >
      <DynamicBackdropStage
        src="images/video12/ai/gpu_fractured.jpg"
        opacity={0.56}
        redWash={0.34}
      />

      {!isLawsuits ? (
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
          {/* Large AI Cloud -10% square-proportioned hero feature */}
          <div
            style={{
              width: 1840,
              height: 680,
              padding: "46px 54px",
              background: V12_RED,
              border: "5px solid #FFFFFF",
              borderRadius: 32,
              display: "grid",
              gridTemplateColumns: "0.62fr 1.38fr",
              gap: 44,
              alignItems: "center",
              boxShadow: "0 34px 90px rgba(220,20,36,0.5)",
              opacity: cardPop,
            }}
          >
            <div
              style={{
                height: "100%",
                borderRadius: 24,
                overflow: "hidden",
                border: "4px solid #FFFFFF",
              }}
            >
              <Img
                src={staticFile("images/video12/ai/gpu_fractured.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#FFE4E6",
                  letterSpacing: 2.5,
                }}
              >
                AI CLOUD & SEMICONDUCTORS
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 168,
                  fontWeight: 900,
                  lineHeight: 0.88,
                  color: "#FFFFFF",
                }}
              >
                -10%
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 66,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.04,
                }}
              >
                CLOUD, INTEL, AMD & NVIDIA DROP
              </div>
            </div>
          </div>

          {/* Balanced Two-Up Portrait Cutout Cards: NVIDIA (Jensen Huang) & AMD (Lisa Su) + INTEL alert */}
          <div
            style={{
              width: 1840,
              height: 1220,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 38,
            }}
          >
            <div
              style={{
                position: "relative",
                background: "rgba(9,9,13,0.94)",
                border: `5px solid ${V12_RED}`,
                borderRadius: 32,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
              }}
            >
              <Img
                src={staticFile("images/video12/cutouts/jensen_huang.png")}
                style={{ height: 840, width: "auto", marginBottom: 170 }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  padding: "32px 26px",
                  background: V12_RED,
                  borderTop: "4px solid #FFFFFF",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 40,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  NVIDIA CEO • TUMBLED
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 66,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  Jensen Huang
                </div>
              </div>
            </div>

            <div
              style={{
                position: "relative",
                background: "rgba(9,9,13,0.94)",
                border: "5px solid #FFFFFF",
                borderRadius: 32,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
              }}
            >
              <Img
                src={staticFile("images/video12/cutouts/lisa_su_portrait.png")}
                style={{ height: 840, width: "auto", marginBottom: 170 }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  padding: "32px 26px",
                  background: "#09090D",
                  borderTop: `5px solid ${V12_RED}`,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 40,
                    fontWeight: 900,
                    color: "#FECDD3",
                  }}
                >
                  AMD + INTEL • ALL RED
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 66,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  Lisa Su
                </div>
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
          {/* Side-by-side Live Videos: Jensen Huang + C-SPAN Oversight */}
          <div
            style={{
              width: 1840,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 32,
            }}
          >
            <FramedClipCard
              src="videos/video-12/clips/jensen_nvidia.mp4"
              tag="NVIDIA • JENSEN HUANG"
              width={904}
              height={960}
            />
            <FramedClipCard
              src="videos/video-12/clips/senate_regulatory.mp4"
              tag="CAPITOL OVERSIGHT"
              width={904}
              height={960}
            />
          </div>

          {/* Large Tactile Paper SEC Delayed Filing & Lawsuits Dossier */}
          <div
            style={{
              position: "relative",
              width: 1840,
              padding: "56px 60px",
              background: V12_PAPER,
              borderRadius: 30,
              borderTop: `16px solid ${V12_RED}`,
              boxShadow: "0 38px 95px rgba(0,0,0,0.9)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: MONO_FONT,
                fontSize: 40,
                fontWeight: 900,
                color: V12_RED,
                borderBottom: "3px solid rgba(9,9,13,0.16)",
                paddingBottom: 20,
                marginBottom: 28,
              }}
            >
              <span>NVIDIA DELAYED SEC FILING</span>
              <span>REGULATORY DISCLOSURE</span>
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 78,
                fontWeight: 900,
                lineHeight: 1.2,
                color: "#09090D",
              }}
            >
              Filing revealed mounting{" "}
              <span
                style={{
                  padding: "4px 16px",
                  borderRadius: 8,
                  background: `linear-gradient(90deg, ${V12_RED} ${swipe * 100}%, rgba(220,20,36,0.12) ${swipe * 100}%)`,
                  color: swipe > 0.35 ? "#FFFFFF" : "#09090D",
                }}
              >
                lawsuits & regulatory risks
              </span>
              .
            </div>
            <div style={{ position: "absolute", right: 44, top: -68 }}>
              <Video12Stamp text="FILING ALERT" delay={170} tiltDeg={4} fontSize={64} />
            </div>
          </div>
        </div>
      )}

      <TacticalAtmosphere alarmPulse={0.34} />
    </AbsoluteFill>
  );
};
