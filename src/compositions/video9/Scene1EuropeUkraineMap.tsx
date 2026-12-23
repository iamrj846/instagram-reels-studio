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
import { ShieldAlert, ZapOff } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  EditorialStampBanner,
  EuropeTacticalMap,
  ISO_EUROPE,
  ISO_UKRAINE,
  ISO_USA,
  TacticalAtmosphere,
  TacticalGlobe3D,
  V9_BLACK,
  V9_RED,
  V9_RED_BRIGHT,
  useCameraShake,
} from "./Video9Visuals";

/**
 * Scene 1 (0 -> 268f):
 * - 0..112f: Dynamic 3D Rotating Tactical Globe sweeping Washington -> Kyiv, then SEVERED on "cut off Ukraine" + shake
 * - 112..205f: 2.5D Tilted Europe Tactical War Map + radar wedge + NATO evacuation vectors & jets
 * - 205..268f: Full-impact editorial punch cut "THE FACTS. NO SPIN."
 */
export const Scene1EuropeUkraineMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bEurope = 112; // "...and pull U.S. troops out of Europe"
  const bFacts = 205; // "Here are the facts—no spin."
  const isGlobe = frame < bEurope;
  const isMap = frame >= bEurope && frame < bFacts;
  const isFacts = frame >= bFacts;

  const shakeCut = useCameraShake(72, 7, 22);
  const shakeFacts = useCameraShake(bFacts, 6, 18);
  const shakeX = shakeCut.x + shakeFacts.x;
  const shakeY = shakeCut.y + shakeFacts.y;

  // Globe rapid sweep from Atlantic (-55 lon) onto Europe/Ukraine (+26 lon -> rotate [-24, -46])
  const globeLon = interpolate(frame, [0, 78], [52, -26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const globeLat = interpolate(frame, [0, 78], [-34, -46], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const globeScale = interpolate(frame, [0, 112], [0.96, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const arcProgress = interpolate(frame, [6, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isSevered = frame >= 72;

  const globeHighlight = new Set<string>([ISO_USA, ISO_UKRAINE]);
  const alertPop = spring({
    frame: frame - 14,
    fps,
    config: SPRING_SNAPPY,
  });
  const cutBannerSpring = spring({
    frame: frame - 72,
    fps,
    config: SPRING_BOUNCY,
  });

  // Europe phase animations
  const withdrawProg = interpolate(frame, [bEurope + 8, bFacts - 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mapBannerSpring = spring({
    frame: frame - (bEurope + 22),
    fps,
    config: SPRING_BOUNCY,
  });

  // Facts punch-in
  const factsPop = spring({
    frame: frame - bFacts,
    fps,
    config: SPRING_BOUNCY,
  });

  const alarmPulse =
    frame >= 72 && frame < 95
      ? interpolate(frame, [72, 78, 95], [0, 1, 0])
      : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: V9_BLACK,
        overflow: "hidden",
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Dynamic Textured Backdrop (`war_room_radar.jpg` / `pentagon_dossier.jpg`) */}
      <Img
        src={staticFile(
          isFacts
            ? "images/video9/pentagon_dossier.jpg"
            : "images/video9/war_room_radar.jpg",
        )}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: isFacts ? 0.36 : 0.32,
          transform: `scale(${interpolate(frame, [0, 268], [1.04, 1.14])})`,
        }}
      />

      {/* PHASE 0 (0..112f): Giant 3D Spinning Globe + Pentagon -> Kyiv Supply Bridge Severed */}
      {isGlobe && (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 1080,
              transform: `translate(-50%, 0) scale(${globeScale})`,
            }}
          >
            <TacticalGlobe3D
              size={1620}
              rotateLon={globeLon}
              rotateLat={globeLat}
              highlightSet={globeHighlight}
              secondarySet={ISO_EUROPE}
              arcs={[
                {
                  from: [-77.05, 38.87], // Pentagon / DC
                  to: [30.52, 50.45], // Kyiv
                  progress: arcProgress,
                  severed: isSevered,
                },
              ]}
              pins={[
                { coords: [-77.05, 38.87], label: "PENTAGON", active: true },
                { coords: [30.52, 50.45], label: "UKRAINE", active: true },
              ]}
            />
          </div>

          {/* Early Pentagon Order Card (frames 14..71) -> switches to CUT OFF UKRAINE slam (frames 72..111) */}
          <div
            style={{
              position: "absolute",
              left: 140,
              right: 140,
              bottom: 960,
              display: "flex",
              justifyContent: "center",
            }}
          >
            {!isSevered ? (
              <div
                style={{
                  width: "100%",
                  padding: "38px 54px",
                  background: "rgba(9, 9, 11, 0.92)",
                  border: `4px solid ${V9_RED}`,
                  borderRadius: 20,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  boxShadow: "0 24px 80px rgba(0,0,0,0.88)",
                  transform: `translateY(${interpolate(alertPop, [0, 1], [80, 0])}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                  <ShieldAlert size={76} color={V9_RED_BRIGHT} strokeWidth={2.5} />
                  <div>
                    <div
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: 38,
                        fontWeight: 900,
                        color: V9_RED_BRIGHT,
                        letterSpacing: 3,
                      }}
                    >
                      DRAFT PENTAGON ORDER
                    </div>
                    <div
                      style={{
                        fontFamily: JAKARTA_FONT,
                        fontSize: 66,
                        fontWeight: 900,
                        color: "#FFFFFF",
                        lineHeight: 1.08,
                      }}
                    >
                      DIRECTIVE: CUT SUPPORT
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <EditorialStampBanner
                text="CUT OFF UKRAINE"
                subtext="MILITARY AID • INTEL • LOGISTICS"
                variant="crimson"
                tiltDeg={-2.4}
                fontSize={98}
                scale={interpolate(cutBannerSpring, [0, 1], [1.2, 1])}
              />
            )}
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 1 (112..205f): 2.5D Europe Tactical Map + NATO Troop Evacuation Vectors */}
      {isMap && (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 660,
              transform: `scale(${interpolate(frame, [bEurope, bFacts], [1.0, 1.09])})`,
            }}
          >
            <EuropeTacticalMap
              mode="withdrawal"
              showBasePins
              showWithdrawArcs={withdrawProg}
              tiltXDeg={18}
            />
          </div>

          <div
            style={{
              position: "absolute",
              left: 140,
              right: 140,
              bottom: 940,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
          >
            <EditorialStampBanner
              text="PULL U.S. TROOPS OUT"
              subtext="EUROPEAN COMMAND • NATO BASES"
              variant="crimson"
              tiltDeg={-1.8}
              fontSize={90}
              scale={interpolate(mapBannerSpring, [0, 1], [1.14, 1])}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 2 (205..268f): Dramatic Editorial Impact Cut — THE FACTS. NO SPIN. */}
      {isFacts && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 54%, rgba(220, 20, 36, 0.55) 0%, rgba(7,7,9,0.94) 74%)`,
            paddingLeft: 160,
            paddingRight: 160,
            paddingTop: 1050,
            paddingBottom: 960,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "14px 40px",
              background: "#FFFFFF",
              color: "#09090B",
              fontFamily: MONO_FONT,
              fontSize: 42,
              fontWeight: 900,
              letterSpacing: 4,
              transform: `scale(${interpolate(factsPop, [0, 1], [0.85, 1])})`,
            }}
          >
            <ZapOff size={44} color={V9_RED} strokeWidth={3} />
            VERIFIED REPORTING
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 210,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 0.94,
              letterSpacing: -6,
              textAlign: "center",
              transform: `scale(${interpolate(factsPop, [0, 1], [1.18, 1])})`,
              textShadow: "0 24px 80px rgba(0,0,0,0.85)",
            }}
          >
            THE FACTS.
          </div>

          <div
            style={{
              padding: "22px 72px",
              background: V9_RED,
              border: "5px solid #FFFFFF",
              fontFamily: JAKARTA_FONT,
              fontSize: 126,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.0,
              letterSpacing: -2,
              transform: `rotate(-2deg) scale(${interpolate(factsPop, [0, 1], [1.22, 1])})`,
              boxShadow: "0 28px 80px rgba(0,0,0,0.8)",
            }}
          >
            NO SPIN.
          </div>
        </AbsoluteFill>
      )}

      {/* Top & Bottom Soft Dark Vignette for crystal-clear captions */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.0) 28%, rgba(7,7,9,0.0) 72%, rgba(7,7,9,0.92) 100%)",
          pointerEvents: "none",
        }}
      />
      <TacticalAtmosphere alarmPulse={alarmPulse} />
    </AbsoluteFill>
  );
};
