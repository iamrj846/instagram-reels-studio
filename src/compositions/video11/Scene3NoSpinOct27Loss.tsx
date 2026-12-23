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
  CoalitionTimelineTracker,
  EditorialCrimsonBackdrop,
  KnessetSemicircleChart,
  V11_PAPER,
  V11_RED,
  Video11StampBanner,
} from "./Video11Visuals";

export const Scene3NoSpinOct27Loss: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..145f, global 589..734): Dual faceoff Netanyahu vs Eisenkot + NO SPIN • JUST FACTS headline
  // Micro-beat B (145..275f, global 734..864): Shattered Ballot Box + OCT 27 ELECTION DAY + LIKUD -9 SEATS
  // Micro-beat C (275..536f, global 864..1125): 120-Seat Semicircle (53 seats vs 61 majority = 8 SHORT)
  const phase = frame < 145 ? "A" : frame < 275 ? "B" : "C";
  const shake = useCameraShake(275, 7, 18);

  const faceoffEnter = spring({ frame, fps, config: SPRING_SNAPPY });
  const datePop = spring({
    frame: Math.max(0, frame - 148),
    fps,
    config: SPRING_BOUNCY,
  });
  const seatsLost = Math.round(
    interpolate(frame, [195, 240], [0, 9], {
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
      {phase === "A" ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 48%, #E11D2E 0%, ${V11_RED} 55%, #6A0710 100%)`,
          }}
        >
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
            {/* Side-by-side Netanyahu vs Eisenkot rival cutouts */}
            <div
              style={{
                width: 1760,
                height: 1120,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 32,
                alignItems: "end",
                opacity: faceoffEnter,
              }}
            >
              <div
                style={{
                  position: "relative",
                  height: 1080,
                  background: "rgba(9,9,13,0.92)",
                  border: "4px solid rgba(255,255,255,0.45)",
                  borderRadius: 30,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                }}
              >
                <Img
                  src={staticFile("images/video11/cutouts/netanyahu_front.png")}
                  style={{
                    height: 920,
                    width: "auto",
                    filter: "grayscale(1) contrast(1.2)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 28,
                    padding: "10px 26px",
                    background: V11_RED,
                    borderRadius: 10,
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  OUSTED PM
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: 24,
                    padding: "12px 30px",
                    background: "rgba(9,9,13,0.92)",
                    borderRadius: 12,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  NETANYAHU
                </div>
              </div>

              <div
                style={{
                  position: "relative",
                  height: 1080,
                  background: "rgba(9,9,13,0.92)",
                  border: "5px solid #FFFFFF",
                  borderRadius: 30,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                }}
              >
                <Img
                  src={staticFile("images/video11/cutouts/eisenkot_suit.png")}
                  style={{
                    height: 920,
                    width: "auto",
                    filter: "contrast(1.1)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 28,
                    padding: "10px 26px",
                    background: "#FFFFFF",
                    borderRadius: 10,
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                    color: "#09090D",
                  }}
                >
                  NEW PM
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: 24,
                    padding: "12px 30px",
                    background: V11_RED,
                    borderRadius: 12,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 48,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  EISENKOT
                </div>
              </div>
            </div>

            {/* Bold NO SPIN • JUST FACTS paper headline strip */}
            <div
              style={{
                width: 1760,
                padding: "36px 50px",
                background: V11_PAPER,
                borderRadius: 24,
                border: "5px solid #09090D",
                boxShadow: "0 30px 75px rgba(0,0,0,0.65)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 82,
                  fontWeight: 900,
                  color: "#09090D",
                  letterSpacing: -1,
                }}
              >
                NO SPIN.{" "}
                <span style={{ color: V11_RED }}>JUST FACTS.</span>
              </span>
              <span
                style={{
                  padding: "14px 32px",
                  background: "#09090D",
                  borderRadius: 14,
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: 2,
                }}
              >
                TIMELINE
              </span>
            </div>
          </div>
        </AbsoluteFill>
      ) : phase === "B" ? (
        <>
          <EditorialCrimsonBackdrop
            src="images/video11/plates/ballot_shattered_noir.jpg"
            opacity={0.46}
            redWash={0.32}
          />
          <div
            style={{
              position: "absolute",
              left: 110,
              right: 110,
              top: 1000,
              bottom: 1200,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Large Flip Calendar + Shattered Likud Card */}
            <div
              style={{
                width: 1760,
                padding: "62px 58px",
                background: "rgba(9, 9, 13, 0.94)",
                border: `5px solid ${V11_RED}`,
                borderRadius: 34,
                boxShadow: "0 40px 100px rgba(0,0,0,0.88)",
                transform: `scale(${interpolate(datePop, [0, 1], [0.9, 1])})`,
                opacity: datePop,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 44,
                      fontWeight: 900,
                      color: "#FECDD3",
                      letterSpacing: 3,
                    }}
                  >
                    ELECTION DAY • ISRAEL 2026
                  </div>
                  <div
                    style={{
                      marginTop: 12,
                      fontFamily: JAKARTA_FONT,
                      fontSize: 152,
                      fontWeight: 900,
                      lineHeight: 0.92,
                      color: "#FFFFFF",
                    }}
                  >
                    OCT 27
                  </div>
                </div>

                <div
                  style={{
                    padding: "36px 52px",
                    background: V11_RED,
                    border: "5px solid #FFFFFF",
                    borderRadius: 28,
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
                    LIKUD PARTY
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: JAKARTA_FONT,
                      fontSize: 148,
                      fontWeight: 900,
                      lineHeight: 0.9,
                      color: "#FFFFFF",
                    }}
                  >
                    -{seatsLost} SEATS
                  </div>
                </div>
              </div>
            </div>

            {/* Large mid-stage drop meter visual filling Center Zone cleanly */}
            <div
              style={{
                width: 1760,
                padding: "46px 56px",
                background: "rgba(9, 9, 13, 0.94)",
                border: "4px solid rgba(255,255,255,0.28)",
                borderRadius: 30,
                boxShadow: "0 30px 80px rgba(0,0,0,0.85)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 44,
              }}
            >
              <Img
                src={staticFile("images/video11/cutouts/netanyahu_front.png")}
                style={{
                  height: 460,
                  width: "auto",
                  filter: "grayscale(1) contrast(1.2)",
                  background: "rgba(220,20,36,0.18)",
                  borderRadius: 22,
                  padding: "12px 16px 0",
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 40,
                    fontWeight: 900,
                    color: "#FECDD3",
                    letterSpacing: 2.5,
                  }}
                >
                  PARLIAMENTARY SEAT SLIP
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 78,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 1.04,
                  }}
                >
                  Likud drops 9 seats at the ballot box
                </div>
                <div
                  style={{
                    marginTop: 26,
                    height: 36,
                    width: "100%",
                    borderRadius: 18,
                    background: "rgba(255,255,255,0.12)",
                    overflow: "hidden",
                    border: "2px solid rgba(255,255,255,0.25)",
                  }}
                >
                  <div
                    style={{
                      width: `${Math.max(44, 88 - seatsLost * 4.5)}%`,
                      height: "100%",
                      background: V11_RED,
                      borderRadius: 18,
                    }}
                  />
                </div>
              </div>
            </div>

            <CoalitionTimelineTracker activeIndex={0} />
          </div>
        </>
      ) : (
        <>
          <EditorialCrimsonBackdrop
            src="images/video11/plates/ballot_shattered_noir.jpg"
            opacity={0.38}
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
            <KnessetSemicircleChart
              yesSeats={53}
              noSeats={0}
              showMajorityLine
              headline="53 SEATS"
              subline="RIGHT-WING BLOC — 8 SHORT OF 61 MAJORITY"
            />
            <div style={{ marginTop: -50 }}>
              <Video11StampBanner
                text="8 SEATS SHORT"
                delay={330}
                tiltDeg={-3}
                fontSize={72}
                bg={V11_RED}
                textColor="#FFFFFF"
                borderColor="#FFFFFF"
              />
            </div>
            <CoalitionTimelineTracker activeIndex={0} />
          </div>
        </>
      )}

      <TacticalAtmosphere alarmPulse={phase === "C" ? 0.35 : 0.2} />
    </AbsoluteFill>
  );
};
