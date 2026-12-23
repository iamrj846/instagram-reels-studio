import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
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
  DynamicBackdropStage,
  FramedClipCard,
  FullScreenWallStMap,
  V12_RED,
  Video12Stamp,
} from "./Video12Visuals";

export const Scene1ClosingBellWallStMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..112f): Full-screen zooming Wall Street vector map + live NYC aerial feed + 4:00 PM bell shock
  // Micro-beat B (112..244f): Full-bleed AI NYSE Closing Bell crash photo + giant tall DEC 10 crash scoreboard
  const isBellMacro = frame >= 112;
  const shake = useCameraShake(16, 7, 22);
  const bellShake = useCameraShake(118, 7, 20);

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_SNAPPY });
  const dec10Pop = spring({ frame: Math.max(0, frame - 116), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x + bellShake.x}px, ${shake.y + bellShake.y}px, 0) rotate(${shake.rot + bellShake.rot}deg)`,
      }}
    >
      {!isBellMacro ? (
        <>
          {/* Live Manhattan Financial District drone video subtly blended under full-screen vector map */}
          <AbsoluteFill style={{ background: "#070709" }}>
            <OffthreadVideo
              src={staticFile("videos/video-12/clips/nyc_wallst.mp4")}
              muted
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.34,
                filter: "contrast(1.2) saturate(0.45)",
              }}
            />
            <AbsoluteFill
              style={{
                background:
                  "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.28) 34%, rgba(7,7,9,0.88) 100%)",
              }}
            />
          </AbsoluteFill>

          {/* FULL-SCREEN 2160x3840 zooming vector map + pulsing NYC beacon */}
          <FullScreenWallStMap />

          {/* Expanded bottom-stage cards (y = 2040..2940px) leaving upper full-screen map showcase wide open */}
          <div
            style={{
              position: "absolute",
              left: 130,
              right: 130,
              bottom: 880,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 36,
              opacity: cardPop,
              transform: `translateY(${interpolate(cardPop, [0, 1], [40, 0])}px)`,
            }}
          >
            <div
              style={{
                padding: "46px 40px",
                background: "rgba(9, 9, 13, 0.94)",
                border: `4px solid ${V12_RED}`,
                borderRadius: 28,
                boxShadow: "0 30px 80px rgba(0,0,0,0.88)",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FECDD3",
                  letterSpacing: 2,
                }}
              >
                NEW YORK CLOSE
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 138,
                  fontWeight: 900,
                  lineHeight: 0.92,
                  color: "#FFFFFF",
                }}
              >
                4:00<span style={{ fontSize: 64, color: V12_RED }}> PM</span>
              </div>
            </div>

            <div
              style={{
                padding: "46px 40px",
                background: V12_RED,
                border: "5px solid #FFFFFF",
                borderRadius: 28,
                boxShadow: "0 30px 80px rgba(220,20,36,0.5)",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: 2,
                }}
              >
                THURSDAY
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 122,
                  fontWeight: 900,
                  lineHeight: 0.92,
                  color: "#FFFFFF",
                }}
              >
                DEC 10
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <DynamicBackdropStage
            src="images/video12/ai/nyse_bell_crash.jpg"
            opacity={0.58}
            startScale={1.02}
            endScale={1.12}
            redWash={0.34}
          />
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
            <FramedClipCard
              src="videos/video-12/clips/nyc_wallst.mp4"
              tag="MANHATTAN • NYSE DISTRICT"
              caption="CLOSING BELL TRIGGERS WORST CRASH IN A MONTH"
              width={1840}
              height={1020}
            />

            <div
              style={{
                position: "relative",
                width: 1840,
                height: 920,
                display: "grid",
                gridTemplateColumns: "0.85fr 1.15fr",
                gap: 36,
                opacity: dec10Pop,
                transform: `scale(${interpolate(dec10Pop, [0, 1], [0.92, 1])})`,
              }}
            >
              <div
                style={{
                  borderRadius: 32,
                  overflow: "hidden",
                  border: "5px solid rgba(255,255,255,0.85)",
                  boxShadow: "0 38px 95px rgba(0,0,0,0.9)",
                }}
              >
                <Img
                  src={staticFile("images/video12/ai/nyse_bell_crash.jpg")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <div
                style={{
                  padding: "56px 50px",
                  background: "rgba(9, 9, 13, 0.94)",
                  border: "5px solid #FFFFFF",
                  borderRadius: 32,
                  boxShadow: "0 38px 95px rgba(0,0,0,0.9)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#FECDD3",
                    letterSpacing: 2.5,
                  }}
                >
                  WALL STREET ALERT
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 112,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 0.96,
                  }}
                >
                  WORST DROP IN 30+ DAYS
                </div>
                <div>
                  <Video12Stamp text="CRASH" delay={122} tiltDeg={-5} fontSize={84} />
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <TacticalAtmosphere alarmPulse={0.35} />
    </AbsoluteFill>
  );
};
