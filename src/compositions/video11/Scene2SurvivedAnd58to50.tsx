import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AlertTriangle, Gavel, ShieldAlert } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalAtmosphere, useCameraShake } from "../video9/Video9Visuals";
import {
  EditorialCrimsonBackdrop,
  FramedPoliticianVideo,
  V11_RED,
  Video11StampBanner,
} from "./Video11Visuals";

export const Scene2SurvivedAnd58to50: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..136f): Framed Netanyahu video + 3 escalating tall crisis tiles (Wars, Trials, 5 Elections)
  // Micro-beat B (136..353f): Real Knesset chamber live video + 58 YES vs 50 NO scoreboard + NO MAJORITY stamp
  const isVotePhase = frame >= 134;
  const shake = useCameraShake(195, 7, 20);

  const cards = [
    {
      label: "WARS",
      sub: "MULTI-FRONT",
      start: 6,
      Icon: ShieldAlert,
    },
    {
      label: "TRIALS",
      sub: "CORRUPTION",
      start: 42,
      Icon: Gavel,
    },
    {
      label: "5 VOTES",
      sub: "SNAP ELECTIONS",
      start: 78,
      Icon: AlertTriangle,
    },
  ];

  const yesCount = Math.round(
    interpolate(frame, [152, 185], [0, 58], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const noCount = Math.round(
    interpolate(frame, [158, 192], [0, 50], {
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
      <EditorialCrimsonBackdrop
        src={
          isVotePhase
            ? "images/video11/plates/parliament_noir.jpg"
            : "images/video11/plates/knesset_exterior_noir.jpg"
        }
        opacity={0.44}
        redWash={isVotePhase ? 0.34 : 0.24}
      />

      {!isVotePhase ? (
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
          {/* Real speaking clip of Benjamin Netanyahu */}
          <FramedPoliticianVideo
            src="videos/video-11/clips/netanyahu_podium.mp4"
            tag="PRIME MINISTER • ARCHIVE"
            title="BENJAMIN NETANYAHU"
            subtitle="SURVIVED EVERY POLITICAL STORM — UNTIL LAST NIGHT"
            width={1760}
            height={880}
          />

          {/* Three tall crisp crisis cards inside Center Zone */}
          <div
            style={{
              width: 1760,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 32,
            }}
          >
            {cards.map((c) => {
              const s = spring({
                frame: Math.max(0, frame - c.start),
                fps,
                config: SPRING_BOUNCY,
              });
              const IconComp = c.Icon;
              return (
                <div
                  key={c.label}
                  style={{
                    padding: "40px 28px",
                    background: "rgba(10, 10, 14, 0.94)",
                    border: `4px solid ${V11_RED}`,
                    borderRadius: 26,
                    boxShadow: "0 26px 70px rgba(0,0,0,0.85)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    opacity: s,
                    transform: `translateY(${interpolate(s, [0, 1], [35, 0])}px) scale(${interpolate(s, [0, 1], [0.9, 1])})`,
                  }}
                >
                  <div
                    style={{
                      width: 96,
                      height: 96,
                      borderRadius: "50%",
                      background: "rgba(220,20,36,0.22)",
                      border: `3px solid ${V11_RED}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 22,
                    }}
                  >
                    <IconComp size={52} color="#FFFFFF" strokeWidth={2.5} />
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 72,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      lineHeight: 1,
                    }}
                  >
                    {c.label}
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      fontFamily: MONO_FONT,
                      fontSize: 36,
                      fontWeight: 900,
                      color: "#FECDD3",
                      letterSpacing: 2,
                    }}
                  >
                    {c.sub}
                  </div>
                </div>
              );
            })}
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
          {/* Real Knesset Plenary Hall session video */}
          <FramedPoliticianVideo
            src="videos/video-11/clips/knesset_session.mp4"
            tag="THE KNESSET • PLENARY"
            title="HISTORIC NO-CONFIDENCE FLOOR VOTE"
            subtitle="JERUSALEM PARLIAMENT CHAMBER"
            width={1760}
            height={780}
          />

          {/* Slanted NO MAJORITY stamp neatly positioned cleanly ABOVE the scoreboard without covering card labels */}
          <div style={{ marginTop: -12, marginBottom: -12, zIndex: 30 }}>
            <Video11StampBanner
              text="NO MAJORITY"
              delay={200}
              tiltDeg={-3}
              fontSize={72}
              bg="#09090D"
              textColor="#FFFFFF"
              borderColor="#FFFFFF"
            />
          </div>

          {/* Bold 58 YES vs 50 NO Scoreboard */}
          <div
            style={{
              position: "relative",
              width: 1760,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 36,
            }}
          >
            <div
              style={{
                padding: "42px 36px",
                background: V11_RED,
                border: "5px solid #FFFFFF",
                borderRadius: 28,
                textAlign: "center",
                boxShadow: "0 30px 80px rgba(220,20,36,0.48)",
                transform: `scale(${interpolate(
                  spring({ frame: Math.max(0, frame - 140), fps, config: SPRING_SNAPPY }),
                  [0, 1],
                  [0.9, 1],
                )})`,
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 44,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: 3,
                }}
              >
                YES VOTES (OUST)
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 204,
                  fontWeight: 900,
                  lineHeight: 0.9,
                  color: "#FFFFFF",
                }}
              >
                {yesCount}
              </div>
            </div>

            <div
              style={{
                padding: "42px 36px",
                background: "rgba(14, 14, 20, 0.96)",
                border: "4px solid rgba(255,255,255,0.45)",
                borderRadius: 28,
                textAlign: "center",
                boxShadow: "0 30px 80px rgba(0,0,0,0.85)",
                transform: `scale(${interpolate(
                  spring({ frame: Math.max(0, frame - 146), fps, config: SPRING_SNAPPY }),
                  [0, 1],
                  [0.9, 1],
                )})`,
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 44,
                  fontWeight: 900,
                  color: "rgba(255,255,255,0.7)",
                  letterSpacing: 3,
                }}
              >
                NO VOTES (RETAIN)
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 204,
                  fontWeight: 900,
                  lineHeight: 0.9,
                  color: "#E4E4E7",
                }}
              >
                {noCount}
              </div>
            </div>
          </div>
        </div>
      )}

      <TacticalAtmosphere alarmPulse={isVotePhase ? 0.45 : 0.2} />
    </AbsoluteFill>
  );
};
