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
import { Clock } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalAtmosphere, useCameraShake } from "../video9/Video9Visuals";
import {
  CoalitionTimelineTracker,
  EditorialCrimsonBackdrop,
  FramedPoliticianVideo,
  V11_RED,
} from "./Video11Visuals";

export const Scene4HerzogMandateEisenkot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..192f, global 1117..1309): NOV 8 President Isaac Herzog video/cutout + 28-DAY MANDATE
  // Micro-beat B (192..391f, global 1309..1508): Gadi Eisenkot vibrant crimson stage + IDF Chief video + son killed in Gaza tribute
  const isEisenkot = frame >= 192;
  const shake = useCameraShake(192, 6, 16);
  const clockSpin = interpolate(frame, [20, 180], [0, 360], {
    extrapolateRight: "clamp",
  });
  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: SPRING_SNAPPY,
  });
  const eizPop = spring({
    frame: Math.max(0, frame - 196),
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg)`,
      }}
    >
      {!isEisenkot ? (
        <>
          <EditorialCrimsonBackdrop
            src="images/video11/plates/knesset_exterior_noir.jpg"
            opacity={0.38}
            redWash={0.28}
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
            {/* Framed real video clip of President Isaac Herzog */}
            <FramedPoliticianVideo
              src="videos/video-11/clips/herzog_meeting.mp4"
              tag="PRESIDENT ISAAC HERZOG"
              title="NOV 8 • MANDATE HANDOVER"
              subtitle="NETANYAHU UNABLE TO BUILD A COALITION"
              width={1760}
              height={840}
            />

            {/* Large 28-DAY MANDATE + Herzog portrait card */}
            <div
              style={{
                width: 1760,
                padding: "36px 46px",
                background: "rgba(9, 9, 13, 0.95)",
                border: `4px solid ${V11_RED}`,
                borderRadius: 28,
                boxShadow: "0 30px 80px rgba(0,0,0,0.86)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 36,
                opacity: cardPop,
              }}
            >
              <Img
                src={staticFile("images/video11/cutouts/herzog_portrait.png")}
                style={{
                  height: 330,
                  width: "auto",
                  borderRadius: 16,
                  background: V11_RED,
                  padding: "10px 18px 0",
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
                  CONSTITUTIONAL DEADLINE
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 118,
                    fontWeight: 900,
                    lineHeight: 0.94,
                    color: "#FFFFFF",
                  }}
                >
                  28 DAYS
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: MONO_FONT,
                    fontSize: 38,
                    fontWeight: 900,
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  HANDED TO GADI EISENKOT
                </div>
              </div>
              <div
                style={{
                  width: 180,
                  height: 180,
                  borderRadius: "50%",
                  border: `6px solid ${V11_RED}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(220,20,36,0.16)",
                }}
              >
                <Clock
                  size={108}
                  color="#FFFFFF"
                  style={{ transform: `rotate(${clockSpin}deg)` }}
                />
              </div>
            </div>

            <CoalitionTimelineTracker activeIndex={1} />
          </div>
        </>
      ) : (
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
            {/* Real IDF podium clip of General Gadi Eisenkot */}
            <FramedPoliticianVideo
              src="videos/video-11/clips/eisenkot_brief.mp4"
              tag="FORMER IDF ARMY CHIEF"
              title="LT. GEN. GADI EISENKOT"
              subtitle="21ST CHIEF OF THE GENERAL STAFF"
              width={1760}
              height={840}
              accentColor="#FFFFFF"
            />

            {/* Cutout portrait + Solemn GAZA sacrifice honor card */}
            <div
              style={{
                width: 1760,
                padding: "32px 46px",
                background: "rgba(9, 9, 13, 0.94)",
                border: "4px solid #FFFFFF",
                borderRadius: 28,
                boxShadow: "0 34px 90px rgba(0,0,0,0.82)",
                display: "flex",
                alignItems: "center",
                gap: 40,
                opacity: eizPop,
                transform: `translateY(${interpolate(eizPop, [0, 1], [32, 0])}px)`,
              }}
            >
              <Img
                src={staticFile("images/video11/cutouts/eisenkot_suit.png")}
                style={{
                  height: 360,
                  width: "auto",
                  background: V11_RED,
                  borderRadius: 20,
                  padding: "12px 16px 0",
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "inline-block",
                    padding: "8px 24px",
                    background: "#27272A",
                    border: "2px solid rgba(255,255,255,0.45)",
                    borderRadius: 10,
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                    color: "#E4E4E7",
                    letterSpacing: 2,
                  }}
                >
                  PERSONAL SACRIFICE
                </div>
                <div
                  style={{
                    marginTop: 18,
                    fontFamily: JAKARTA_FONT,
                    fontSize: 68,
                    fontWeight: 900,
                    lineHeight: 1.14,
                    color: "#FFFFFF",
                  }}
                >
                  Son was killed fighting in{" "}
                  <span style={{ color: "#FCA5A5" }}>Gaza</span>
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontFamily: MONO_FONT,
                    fontSize: 38,
                    fontWeight: 800,
                    color: "rgba(255,255,255,0.72)",
                  }}
                >
                  EX-IDF CHIEF STEPS UP FOR 28-DAY MANDATE
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      <TacticalAtmosphere alarmPulse={0.22} />
    </AbsoluteFill>
  );
};
