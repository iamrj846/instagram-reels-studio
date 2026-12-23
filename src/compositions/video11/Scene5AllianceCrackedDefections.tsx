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
import { ArrowRight, Zap } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalAtmosphere, useCameraShake } from "../video9/Video9Visuals";
import {
  CoalitionTimelineTracker,
  EditorialCrimsonBackdrop,
  V11_RED,
  V11_RED_BRIGHT,
  Video11StampBanner,
} from "./Video11Visuals";

export const Scene5AllianceCrackedDefections: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..180f, global 1500..1680): Netanyahu bet he'd fail -> ALLIANCE CRACKED
  // Micro-beat B (180..425f, global 1680..1925): 6 defect from Bennett -> Yashar ties Likud 27 = 27
  // Micro-beat C (425..703f, global 1925..2203): UTJ (Moshe Gafni) breaks ranks & cuts deal
  const beat = frame < 180 ? "A" : frame < 425 ? "B" : "C";
  const shake = useCameraShake(90, 7, 22);
  const utjShake = useCameraShake(515, 7, 18);

  const crackSplit = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: SPRING_SNAPPY,
  });
  const bennettPop = spring({
    frame: Math.max(0, frame - 184),
    fps,
    config: SPRING_SNAPPY,
  });
  const utjFlip = spring({
    frame: Math.max(0, frame - 485),
    fps,
    config: SPRING_BOUNCY,
  });
  const tieNum = Math.round(
    interpolate(frame, [260, 325], [21, 27], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x + utjShake.x}px, ${shake.y + utjShake.y}px, 0) rotate(${shake.rot + utjShake.rot}deg)`,
      }}
    >
      <EditorialCrimsonBackdrop
        src="images/video11/plates/coalition_corkboard_noir.jpg"
        opacity={0.44}
        redWash={0.3}
      />

      {beat === "A" ? (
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
          {/* Splitting coalition card */}
          <div
            style={{
              width: 1760,
              height: 1160,
              position: "relative",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: interpolate(crackSplit, [0, 1], [10, 90]),
              alignItems: "stretch",
            }}
          >
            <div
              style={{
                background: "rgba(9,9,13,0.94)",
                border: "4px solid rgba(255,255,255,0.45)",
                borderRadius: 30,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                overflow: "hidden",
                transform: `rotate(${interpolate(crackSplit, [0, 1], [0, -3.5])}deg)`,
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
                  top: 34,
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#FECDD3",
                }}
              >
                BET ON FAILURE
              </div>
            </div>

            <div
              style={{
                background: V11_RED,
                border: "5px solid #FFFFFF",
                borderRadius: 30,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-end",
                overflow: "hidden",
                transform: `rotate(${interpolate(crackSplit, [0, 1], [0, 3.5])}deg)`,
              }}
            >
              <Img
                src={staticFile("images/video11/cutouts/eisenkot_suit.png")}
                style={{ height: 920, width: "auto" }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 34,
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                FLIPS THE BLOC
              </div>
            </div>

            {/* Slanted ALLIANCE CRACKED stamp across split seam */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 460,
                transform: "translateX(-50%)",
                zIndex: 30,
              }}
            >
              <Video11StampBanner
                text="ALLIANCE CRACKED"
                delay={86}
                tiltDeg={-5}
                fontSize={86}
                bg="#09090D"
                textColor="#FFFFFF"
                borderColor="#FFFFFF"
              />
            </div>
          </div>

          <CoalitionTimelineTracker activeIndex={1} />
        </div>
      ) : beat === "B" ? (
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
          {/* Bennett +6 Defections card with glowing flow particles -> Yashar ties Likud 27 = 27 */}
          <div
            style={{
              width: 1760,
              padding: "44px 48px",
              background: "rgba(9,9,13,0.94)",
              border: "4px solid rgba(255,255,255,0.3)",
              borderRadius: 32,
              boxShadow: "0 36px 90px rgba(0,0,0,0.88)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 32,
              opacity: bennettPop,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
              <Img
                src={staticFile("images/video11/cutouts/bennett_portrait.png")}
                style={{
                  height: 360,
                  width: "auto",
                  background: "#18181B",
                  borderRadius: 22,
                  border: "3px solid rgba(255,255,255,0.35)",
                  padding: "10px 16px 0",
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 38,
                    fontWeight: 900,
                    color: "#FECDD3",
                  }}
                >
                  NAFTALI BENNETT BLOC
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 124,
                    fontWeight: 900,
                    lineHeight: 0.9,
                    color: V11_RED_BRIGHT,
                  }}
                >
                  6 MKs
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: MONO_FONT,
                    fontSize: 38,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  DEFECT TO EISENKOT
                </div>
              </div>
            </div>

            {/* Animated crimson flow arrows */}
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              {[0, 1, 2].map((i) => (
                <ArrowRight
                  key={i}
                  size={68}
                  color={V11_RED_BRIGHT}
                  strokeWidth={3.5}
                  style={{
                    opacity:
                      0.35 +
                      0.65 *
                        Math.max(0, Math.sin(frame * 0.25 - i * 1.1)),
                  }}
                />
              ))}
            </div>
          </div>

          {/* Glowing Coalition Transfer Bridge filling center stage smoothly */}
          <div
            style={{
              width: 1760,
              padding: "36px 50px",
              background: "rgba(9,9,13,0.92)",
              border: `4px dashed ${V11_RED}`,
              borderRadius: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 900,
                  color: "#FECDD3",
                  letterSpacing: 2,
                }}
              >
                BALANCE OF POWER SHIFTED
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 70,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                +6 MKs lock Yashar & Likud in dead heat
              </div>
            </div>
            <div
              style={{
                padding: "18px 36px",
                background: V11_RED,
                borderRadius: 18,
                fontFamily: JAKARTA_FONT,
                fontSize: 72,
                fontWeight: 900,
                color: "#FFFFFF",
                whiteSpace: "nowrap",
              }}
            >
              27 = 27
            </div>
          </div>

          {/* 27 = 27 Dead Heat Duel Scale */}
          <div
            style={{
              width: 1760,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 36,
            }}
          >
            <div
              style={{
                padding: "46px 40px",
                background: V11_RED,
                border: "5px solid #FFFFFF",
                borderRadius: 28,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: 2,
                }}
              >
                EISENKOT (YASHAR)
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 210,
                  fontWeight: 900,
                  lineHeight: 0.9,
                  color: "#FFFFFF",
                }}
              >
                {tieNum}
              </div>
            </div>

            <div
              style={{
                padding: "46px 40px",
                background: "rgba(12,12,18,0.95)",
                border: "4px solid rgba(255,255,255,0.45)",
                borderRadius: 28,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "rgba(255,255,255,0.72)",
                  letterSpacing: 2,
                }}
              >
                NETANYAHU (LIKUD)
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 210,
                  fontWeight: 900,
                  lineHeight: 0.9,
                  color: "#E4E4E7",
                }}
              >
                27
              </div>
            </div>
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
          {/* Moshe Gafni / United Torah Judaism Shock Switch Card */}
          <div
            style={{
              position: "relative",
              width: 1760,
              padding: "64px 56px",
              minHeight: 1020,
              background:
                utjFlip > 0.5 ? "rgba(12,12,18,0.96)" : "rgba(14, 42, 32, 0.94)",
              border: `5px solid ${utjFlip > 0.5 ? V11_RED : "#10B981"}`,
              borderRadius: 34,
              boxShadow: "0 38px 95px rgba(0,0,0,0.88)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 44,
            }}
          >
            <Img
              src={staticFile("images/video11/cutouts/gafni_utj.png")}
              style={{
                height: 760,
                width: "auto",
                background: utjFlip > 0.5 ? V11_RED : "#065F46",
                borderRadius: 24,
                padding: "16px 24px 0",
              }}
            />

            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "12px 28px",
                  background: utjFlip > 0.5 ? V11_RED : "#059669",
                  borderRadius: 12,
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                <Zap size={34} />
                {utjFlip > 0.5 ? "ALLY FLIPPED" : "NETANYAHU ALLY"}
              </div>

              <div
                style={{
                  marginTop: 26,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 98,
                  fontWeight: 900,
                  lineHeight: 1.04,
                  color: "#FFFFFF",
                }}
              >
                United Torah Judaism
              </div>

              <div
                style={{
                  marginTop: 22,
                  fontFamily: MONO_FONT,
                  fontSize: 44,
                  fontWeight: 900,
                  color: "#FECDD3",
                  letterSpacing: 1.5,
                }}
              >
                CUTS DEAL WITH EISENKOT
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                right: 70,
                bottom: -36,
              }}
            >
              <Video11StampBanner
                text="BROKE RANKS"
                delay={510}
                tiltDeg={-6}
                fontSize={72}
                bg={V11_RED}
                textColor="#FFFFFF"
                borderColor="#FFFFFF"
              />
            </div>
          </div>

          <CoalitionTimelineTracker activeIndex={2} />
        </div>
      )}

      <TacticalAtmosphere alarmPulse={0.3} />
    </AbsoluteFill>
  );
};
