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
  KnessetSemicircleChart,
  PoliticianCutoutStage,
  V11_RED,
  Video11StampBanner,
} from "./Video11Visuals";

export const Scene8Eisenkot15thPMMinorityMath: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..130f, global 2798..2928): Vibrant crimson Gadi Eisenkot cutout ("15TH PRIME MINISTER" + NO MAJORITY)
  // Micro-beat B (130..470f, global 2928..3268): 120-Seat Semicircle ("MORE YES THAN NO") + Ra'am (Mansour Abbas) YES + Joint List ABSTAINED
  const isMathPhase = frame >= 130;
  const shake = useCameraShake(16, 6, 16);
  const swingEnter = spring({
    frame: Math.max(0, frame - 260),
    fps,
    config: SPRING_SNAPPY,
  });
  const raamPop = spring({
    frame: Math.max(0, frame - 320),
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg)`,
      }}
    >
      {!isMathPhase ? (
        <AbsoluteFill>
          <PoliticianCutoutStage
            src="images/video11/cutouts/eisenkot_suit.png"
            bgText="15TH PM"
            nameTag="GADI EISENKOT"
            roleTag="ISRAEL'S 15TH PRIME MINISTER"
            portraitHeight={1320}
            bottomOffset={1160}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 1900,
              transform: "translateX(-50%)",
              zIndex: 30,
            }}
          >
            <Video11StampBanner
              text="MINORITY GOVT"
              delay={18}
              tiltDeg={-4}
              fontSize={76}
              bg="#09090D"
              textColor="#FFFFFF"
              borderColor="#FFFFFF"
            />
          </div>
        </AbsoluteFill>
      ) : (
        <>
          <EditorialCrimsonBackdrop
            src="images/video11/plates/parliament_noir.jpg"
            opacity={0.4}
            redWash={0.3}
          />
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
            <div style={{ position: "relative" }}>
              <KnessetSemicircleChart
                yesSeats={58}
                noSeats={50}
                showMajorityLine
                headline="58 > 50"
                subline="ISRAELI LAW ONLY REQUIRES MORE YES THAN NO"
              />
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 300,
                  transform: "translateX(-50%)",
                }}
              >
                <Video11StampBanner
                  text="MORE YES THAN NO"
                  delay={178}
                  tiltDeg={-4}
                  fontSize={74}
                  bg={V11_RED}
                  textColor="#FFFFFF"
                  borderColor="#FFFFFF"
                />
              </div>
            </div>

            {/* Arab Party Swing Power Duo (Mansour Abbas RA'AM YES + JOINT LIST ABSTAINED) */}
            <div
              style={{
                width: 1760,
                display: "grid",
                gridTemplateColumns: "1.18fr 0.82fr",
                gap: 32,
                opacity: swingEnter,
                transform: `translateY(${interpolate(swingEnter, [0, 1], [32, 0])}px)`,
              }}
            >
              <div
                style={{
                  padding: "28px 34px",
                  background: "rgba(9,9,13,0.95)",
                  border: `5px solid ${V11_RED}`,
                  borderRadius: 28,
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                  transform: `scale(${interpolate(raamPop, [0, 1], [0.95, 1])})`,
                }}
              >
                <Img
                  src={staticFile("images/video11/cutouts/abbas_raam.png")}
                  style={{
                    height: 330,
                    width: "auto",
                    background: V11_RED,
                    borderRadius: 18,
                    padding: "10px 12px 0",
                  }}
                />
                <div>
                  <div
                    style={{
                      display: "inline-block",
                      padding: "8px 22px",
                      background: V11_RED,
                      borderRadius: 10,
                      fontFamily: MONO_FONT,
                      fontSize: 36,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    VOTED YES
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      fontFamily: JAKARTA_FONT,
                      fontSize: 78,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      lineHeight: 0.95,
                    }}
                  >
                    RA’AM
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: MONO_FONT,
                      fontSize: 34,
                      fontWeight: 800,
                      color: "#FECDD3",
                    }}
                  >
                    DECISIVE SWING BLOC
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: "36px 34px",
                  background: "rgba(18,18,24,0.95)",
                  border: "4px solid rgba(255,255,255,0.45)",
                  borderRadius: 28,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    alignSelf: "flex-start",
                    padding: "8px 22px",
                    background: "#3F3F46",
                    borderRadius: 10,
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  ABSTAINED
                </div>
                <div
                  style={{
                    marginTop: 18,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 68,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 1.0,
                  }}
                >
                  JOINT LIST
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: MONO_FONT,
                    fontSize: 34,
                    fontWeight: 800,
                    color: "rgba(255,255,255,0.7)",
                  }}
                >
                  LOWERED NO-VOTE CEILING
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <TacticalAtmosphere alarmPulse={0.28} />
    </AbsoluteFill>
  );
};
