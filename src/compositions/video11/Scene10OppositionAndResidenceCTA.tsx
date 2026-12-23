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
import { Send } from "lucide-react";
import { SPRING_BOUNCY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalAtmosphere, useCameraShake } from "../video9/Video9Visuals";
import {
  EditorialCrimsonBackdrop,
  PoliticianCutoutStage,
  V11_PAPER,
  V11_RED,
  Video11StampBanner,
} from "./Video11Visuals";

export const Scene10OppositionAndResidenceCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..174f, global 3723..3897): Vibrant crimson Netanyahu OPPOSITION stamp + PM Residence move-in Sunday
  // Micro-beat B (174..307f, global 3897..4030): Midnight residence gate + bold viral Share closer inside Center Zone
  const isCTA = frame >= 172;
  const shake = useCameraShake(22, 6, 18);
  const ctaEnter = spring({
    frame: Math.max(0, frame - 176),
    fps,
    config: SPRING_BOUNCY,
  });
  const btnPulse = 1 + 0.04 * Math.sin(frame * 0.25);

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg)`,
      }}
    >
      {!isCTA ? (
        <AbsoluteFill>
          <PoliticianCutoutStage
            src="images/video11/cutouts/netanyahu_front.png"
            bgText="NETANYAHU"
            nameTag="BENJAMIN NETANYAHU"
            roleTag="EISENKOT MOVES IN • THIS SUNDAY"
            portraitHeight={1320}
            bottomOffset={1160}
            noirBAndW
            flipX
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 1720,
              transform: "translateX(-50%)",
              zIndex: 35,
            }}
          >
            <Video11StampBanner
              text="OPPOSITION"
              delay={18}
              tiltDeg={-6}
              fontSize={124}
              bg="#09090D"
              textColor="#FFFFFF"
              borderColor="#FFFFFF"
            />
          </div>
        </AbsoluteFill>
      ) : (
        <>
          <EditorialCrimsonBackdrop
            src="images/video11/plates/residence_noir.jpg"
            opacity={0.5}
            redWash={0.38}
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
            {/* Framed Prime Minister's Residence (Beit Aghion) + Closer Prompt */}
            <div
              style={{
                width: 1760,
                padding: "36px 46px",
                background: "rgba(9, 9, 13, 0.94)",
                border: `5px solid ${V11_RED}`,
                borderRadius: 34,
                boxShadow: "0 38px 95px rgba(0,0,0,0.88)",
                opacity: ctaEnter,
                transform: `translateY(${interpolate(ctaEnter, [0, 1], [40, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 900,
                  color: "#FECDD3",
                  letterSpacing: 3,
                }}
              >
                BEIT AGHION • PM RESIDENCE MOVE-IN SUNDAY
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 82,
                  fontWeight: 900,
                  lineHeight: 1.08,
                  color: "#FFFFFF",
                }}
              >
                Thought Netanyahu would{" "}
                <span style={{ color: V11_RED }}>never</span> leave power?
              </div>
            </div>

            <div
              style={{
                width: 1760,
                height: 620,
                borderRadius: 28,
                overflow: "hidden",
                border: "4px solid rgba(255,255,255,0.6)",
                boxShadow: "0 32px 85px rgba(0,0,0,0.88)",
                position: "relative",
              }}
            >
              <Img
                src={staticFile("images/video11/plates/beit_aghion.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "contrast(1.14) saturate(0.82)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(7,7,9,0.88) 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 38,
                  bottom: 26,
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: 2,
                }}
              >
                OFFICIAL PM RESIDENCE • JERUSALEM
              </div>
            </div>

            {/* Tactile Paper Share CTA Pill anchored cleanly in Center Zone */}
            <div
              style={{
                width: 1580,
                padding: "42px 54px",
                background: V11_PAPER,
                border: "5px solid #09090D",
                borderRadius: 30,
                boxShadow: "0 30px 85px rgba(0,0,0,0.8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `scale(${btnPulse})`,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                    color: V11_RED,
                    letterSpacing: 2.5,
                  }}
                >
                  THE KNESSET SHIFT
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 64,
                    fontWeight: 900,
                    color: "#09090D",
                  }}
                >
                  Send this Reel to them.
                </div>
              </div>
              <div
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: V11_RED,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 14px 35px rgba(220,20,36,0.45)",
                }}
              >
                <Send size={56} color="#FFFFFF" strokeWidth={2.8} />
              </div>
            </div>
          </div>
        </>
      )}

      <TacticalAtmosphere alarmPulse={0.28} />
    </AbsoluteFill>
  );
};
