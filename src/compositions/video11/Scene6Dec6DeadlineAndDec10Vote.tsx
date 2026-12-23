import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalAtmosphere, useCameraShake } from "../video9/Video9Visuals";
import {
  CoalitionTimelineTracker,
  EditorialCrimsonBackdrop,
  FramedPoliticianVideo,
  V11_RED,
  Video11StampBanner,
} from "./Video11Visuals";

export const Scene6Dec6DeadlineAndDec10Vote: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..188f, global 2195..2383): DEC 6 Midnight deadline clock sweeping -> NUMBERS SECURED
  // Micro-beat B (188..425f, global 2383..2620): DEC 10 Knesset shouting plenary -> 58 YES vs 50 NO OUST SLAM
  const isDec10 = frame >= 188;
  const shake = useCameraShake(290, 7, 22);

  const minutes = Math.round(
    interpolate(frame, [12, 118], [41, 59], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const minuteDeg = interpolate(frame, [12, 118], [246, 355], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardIn = spring({ frame, fps, config: SPRING_SNAPPY });
  const votePop = spring({
    frame: Math.max(0, frame - 245),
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
        opacity={isDec10 ? 0.44 : 0.36}
        redWash={isDec10 ? 0.34 : 0.24}
      />

      {!isDec10 ? (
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
          {/* Giant Midnight Deadline Clock + Secured Stamp */}
          <div
            style={{
              position: "relative",
              width: 1760,
              padding: "56px 56px",
              background: "rgba(9, 9, 13, 0.95)",
              border: `5px solid ${V11_RED}`,
              borderRadius: 36,
              boxShadow: "0 40px 100px rgba(0,0,0,0.88)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 48,
              opacity: cardIn,
            }}
          >
            {/* Tactical SVG Analog Midnight Clock */}
            <svg width={460} height={460} viewBox="0 0 460 460">
              <circle
                cx={230}
                cy={230}
                r={205}
                fill="#111116"
                stroke={V11_RED}
                strokeWidth={12}
              />
              {Array.from({ length: 12 }, (_, idx) => {
                const ang = (idx * 30 - 90) * (Math.PI / 180);
                return (
                  <line
                    key={idx}
                    x1={230 + Math.cos(ang) * 165}
                    y1={230 + Math.sin(ang) * 165}
                    x2={230 + Math.cos(ang) * 190}
                    y2={230 + Math.sin(ang) * 190}
                    stroke={idx === 0 ? "#FACC15" : "rgba(255,255,255,0.45)"}
                    strokeWidth={idx === 0 ? 10 : 5}
                    strokeLinecap="round"
                  />
                );
              })}
              {/* Hour hand near 12 */}
              <line
                x1={230}
                y1={230}
                x2={230}
                y2={125}
                stroke="#FFFFFF"
                strokeWidth={14}
                strokeLinecap="round"
              />
              {/* Sweeping minute hand */}
              <g transform={`rotate(${minuteDeg} 230 230)`}>
                <line
                  x1={230}
                  y1={230}
                  x2={230}
                  y2={68}
                  stroke={V11_RED}
                  strokeWidth={10}
                  strokeLinecap="round"
                />
              </g>
              <circle cx={230} cy={230} r={16} fill="#FFFFFF" />
            </svg>

            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 44,
                  fontWeight: 900,
                  color: "#FECDD3",
                  letterSpacing: 3,
                }}
              >
                DECEMBER 6 • DEADLINE
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 178,
                  fontWeight: 900,
                  lineHeight: 0.9,
                  color: "#FFFFFF",
                }}
              >
                23:{String(minutes).padStart(2, "0")}
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#E4E4E7",
                }}
              >
                EISENKOT ANNOUNCED COALITION
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                right: 60,
                bottom: -44,
              }}
            >
              <Video11StampBanner
                text="NUMBERS SECURED"
                delay={112}
                tiltDeg={-4}
                fontSize={72}
                bg={V11_RED}
                textColor="#FFFFFF"
                borderColor="#FFFFFF"
              />
            </div>
          </div>

          <CoalitionTimelineTracker activeIndex={2} />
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
          <FramedPoliticianVideo
            src="videos/video-11/clips/knesset_session.mp4"
            tag="DEC 10 • FINAL FLOOR VOTE"
            title="SHOUTING IN PARLIAMENT"
            subtitle="KNESSET VOTES TO OUST NETANYAHU"
            width={1760}
            height={840}
            startFrom={30}
          />

          <div
            style={{
              width: 1760,
              padding: "40px 56px",
              background: V11_RED,
              border: "5px solid #FFFFFF",
              borderRadius: 30,
              boxShadow: "0 34px 90px rgba(220,20,36,0.52)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: votePop,
              transform: `scale(${interpolate(votePop, [0, 1], [0.9, 1])})`,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: 3,
                }}
              >
                FINAL COUNT • DEC 10
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 144,
                  fontWeight: 900,
                  lineHeight: 0.9,
                  color: "#FFFFFF",
                }}
              >
                58 — 50
              </div>
            </div>
            <div
              style={{
                padding: "22px 44px",
                background: "#09090D",
                border: "4px solid #FFFFFF",
                borderRadius: 20,
                fontFamily: MONO_FONT,
                fontSize: 54,
                fontWeight: 900,
                color: "#FFFFFF",
                letterSpacing: 2,
              }}
            >
              OUSTED
            </div>
          </div>

          <CoalitionTimelineTracker activeIndex={3} />
        </div>
      )}

      <TacticalAtmosphere alarmPulse={isDec10 ? 0.45 : 0.25} />
    </AbsoluteFill>
  );
};
