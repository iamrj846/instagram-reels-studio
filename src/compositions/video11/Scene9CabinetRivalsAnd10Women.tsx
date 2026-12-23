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
  MinisterMatrix25,
  V11_RED,
} from "./Video11Visuals";

export const Scene9CabinetRivalsAnd10Women: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..235f, global 3260..3495): Bitter Rivals Fanned Portrait Cards (Avigdor Liberman DEFENSE + Yair Lapid FOREIGN)
  // Micro-beat B (235..471f, global 3495..3731): 25 Ministers / 10 Women Matrix + Liran Avisar Ben-Horin (1st Female Finance Minister)
  const isWomenPhase = frame >= 235;
  const shake = useCameraShake(235, 6, 15);

  const libermanIn = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: SPRING_SNAPPY,
  });
  const lapidIn = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: SPRING_SNAPPY,
  });
  const liranIn = spring({
    frame: Math.max(0, frame - 295),
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg)`,
      }}
    >
      <EditorialCrimsonBackdrop
        src="images/video11/plates/parliament_noir.jpg"
        opacity={0.42}
        redWash={0.3}
      />

      {!isWomenPhase ? (
        <div
          style={{
            position: "absolute",
            left: 110,
            right: 110,
            top: 980,
            bottom: 1200,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Two towering 3D-tilted Rival Cabinet Cards */}
          <div
            style={{
              width: 1760,
              height: 1220,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 40,
              alignItems: "stretch",
            }}
          >
            {/* Avigdor Liberman - Defense Minister */}
            <div
              style={{
                position: "relative",
                background: "rgba(9,9,13,0.95)",
                border: `5px solid ${V11_RED}`,
                borderRadius: 32,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                boxShadow: "0 36px 90px rgba(0,0,0,0.88)",
                opacity: libermanIn,
                transform: `perspective(1200px) rotateY(${interpolate(libermanIn, [0, 1], [-14, -2])}deg) translateY(${interpolate(libermanIn, [0, 1], [60, 0])}px)`,
              }}
            >
              <Img
                src={staticFile("images/video11/cutouts/liberman_portrait.png")}
                style={{
                  height: 820,
                  width: "auto",
                  marginBottom: 170,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  padding: "32px 28px",
                  background: V11_RED,
                  borderTop: "4px solid #FFFFFF",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 38,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    letterSpacing: 2.5,
                  }}
                >
                  DEFENSE MINISTER
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 64,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  Avigdor Liberman
                </div>
              </div>
            </div>

            {/* Yair Lapid - Foreign Minister */}
            <div
              style={{
                position: "relative",
                background: "rgba(9,9,13,0.95)",
                border: "5px solid #FFFFFF",
                borderRadius: 32,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                boxShadow: "0 36px 90px rgba(0,0,0,0.88)",
                opacity: lapidIn,
                transform: `perspective(1200px) rotateY(${interpolate(lapidIn, [0, 1], [14, 2])}deg) translateY(${interpolate(lapidIn, [0, 1], [60, 0])}px)`,
              }}
            >
              <Img
                src={staticFile("images/video11/cutouts/lapid_portrait.png")}
                style={{
                  height: 820,
                  width: "auto",
                  marginBottom: 170,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  padding: "32px 28px",
                  background: "#09090D",
                  borderTop: `5px solid ${V11_RED}`,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 38,
                    fontWeight: 900,
                    color: "#FECDD3",
                    letterSpacing: 2.5,
                  }}
                >
                  FOREIGN MINISTER
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 64,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  Yair Lapid
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "24px 54px",
              background: "rgba(9,9,13,0.92)",
              border: "3px solid rgba(255,255,255,0.28)",
              borderRadius: 20,
              fontFamily: MONO_FONT,
              fontSize: 44,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: 3,
            }}
          >
            CROSS-SPECTRUM UNITY CABINET
          </div>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            left: 110,
            right: 110,
            top: 980,
            bottom: 1200,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Signature Video-40191 5x5 Minister Matrix */}
          <MinisterMatrix25 />

          {/* Liran Avisar Ben-Horin clean framed portrait card */}
          <div
            style={{
              width: 1760,
              padding: "34px 48px",
              background: "rgba(9, 9, 13, 0.95)",
              border: "5px solid #FFFFFF",
              borderRadius: 30,
              boxShadow: "0 36px 95px rgba(0,0,0,0.88)",
              display: "flex",
              alignItems: "center",
              gap: 44,
              opacity: liranIn,
              transform: `translateY(${interpolate(liranIn, [0, 1], [34, 0])}px)`,
            }}
          >
            <div
              style={{
                width: 440,
                height: 480,
                borderRadius: 24,
                overflow: "hidden",
                border: `5px solid ${V11_RED}`,
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile("images/video11/plates/liran_portrait.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 12%",
                }}
              />
            </div>

            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "inline-block",
                  padding: "10px 26px",
                  background: V11_RED,
                  borderRadius: 12,
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: 2,
                }}
              >
                ISRAEL’S 1ST FEMALE FINANCE MINISTER
              </div>
              <div
                style={{
                  marginTop: 22,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 82,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.04,
                }}
              >
                Liran Avisar Ben-Horin
              </div>
              <div
                style={{
                  marginTop: 16,
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 800,
                  color: "#FECDD3",
                  letterSpacing: 1.5,
                }}
              >
                HISTORIC CABINET APPOINTMENT
              </div>
            </div>
          </div>
        </div>
      )}

      <TacticalAtmosphere alarmPulse={0.22} />
    </AbsoluteFill>
  );
};
