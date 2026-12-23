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
import { Crosshair, Globe, ShieldAlert, User, Zap } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  AustraliaTacticalMap,
  EditorialStampBanner,
  ISO_AUSTRALIA,
  TacticalAtmosphere,
  TacticalGlobe3D,
  V9_BLACK,
  V9_RED,
  V9_RED_BRIGHT,
  useCameraShake,
} from "./Video10Visuals";

/**
 * Scene 1 (0 -> 645f):
 * - 0..172f: 3D Rotating Tactical Globe zooming onto Crimson Australia under 4-vector cyber strike + ZERO MISSILES/SOLDIERS
 * - 172..400f: 2.5D Australia Map + 15+ Firms Counter + >50% Population Grid (11/20 crimson units)
 * - 400..525f: Server Rack Crimson + WORLD'S FIRST AI CYBERWAVE
 * - 525..645f: Editorial Impact Cut "THE TIMELINE. NO SPIN."
 */
export const Scene1CyberHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bMap = 172;
  const bWave = 400;
  const bTimeline = 525;

  const phase =
    frame < bMap ? 0 : frame < bWave ? 1 : frame < bTimeline ? 2 : 3;

  // Spin Earth smoothly across Asia-Pacific straight to Australia (lon -134, lat +25)
  const globeLon = interpolate(frame, [0, 82], [-80, -134], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const globeLat = interpolate(frame, [0, 82], [10, 26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arcProg = interpolate(frame, [6, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const attackPop = spring({ frame: frame - 22, fps, config: SPRING_BOUNCY });
  const mapCardPop = spring({
    frame: frame - bMap,
    fps,
    config: SPRING_SNAPPY,
  });
  const wavePop = spring({
    frame: frame - bWave,
    fps,
    config: SPRING_BOUNCY,
  });
  const timelinePop = spring({
    frame: frame - bTimeline,
    fps,
    config: SPRING_BOUNCY,
  });

  const shakeAttack = useCameraShake(26, 7, 20);
  const shakeHalf = useCameraShake(300, 6, 16);
  const shakeTimeline = useCameraShake(bTimeline, 6, 18);
  const sx = shakeAttack.x + shakeHalf.x + shakeTimeline.x;
  const sy = shakeAttack.y + shakeHalf.y + shakeTimeline.y;

  const exposedCount = Math.floor(
    interpolate(frame, [bMap + 60, bMap + 170], [0, 11], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const auSet = new Set<string>([ISO_AUSTRALIA]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: V9_BLACK,
        overflow: "hidden",
        transform: `translate(${sx}px, ${sy}px)`,
      }}
    >
      {/* Dynamic Backdrop per Sub-Beat */}
      <Img
        src={staticFile(
          phase === 0
            ? "images/video9/war_room_radar.jpg"
            : phase === 1
              ? "images/video10/sydney_night_crimson.jpg"
              : phase === 2
                ? "images/video10/server_rack_crimson.jpg"
                : "images/video9/war_room_radar.jpg",
        )}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: phase === 0 ? 0.34 : phase === 1 ? 0.38 : 0.48,
          transform: `scale(${interpolate(frame, [0, 645], [1.04, 1.15])})`,
        }}
      />

      {/* PHASE 0 (0..172f): 3D Spinning Globe focused on Australia under cyber barrage */}
      {phase === 0 && (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 1020,
              transform: `translateX(-50%) scale(${interpolate(frame, [0, bMap], [0.95, 1.12])})`,
            }}
          >
            <TacticalGlobe3D
              size={1620}
              rotateLon={globeLon}
              rotateLat={globeLat}
              highlightSet={auSet}
              arcs={[
                { from: [121.47, 31.23], to: [151.21, -33.87], progress: arcProg },
                { from: [37.62, 55.75], to: [144.96, -37.81], progress: arcProg },
                { from: [-122.42, 37.77], to: [149.13, -35.28], progress: arcProg },
                { from: [103.82, 1.35], to: [115.86, -31.95], progress: arcProg },
              ]}
              pins={[
                { coords: [151.21, -33.87], label: "SYDNEY" },
                { coords: [115.86, -31.95], label: "PERTH" },
                { coords: [149.13, -35.28], label: "CANBERRA" },
              ]}
            />
          </div>

          <div
            style={{
              position: "absolute",
              left: 140,
              right: 140,
              bottom: 920,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 28,
            }}
          >
            {frame >= 22 && (
              <EditorialStampBanner
                text="UNDER CYBER ATTACK"
                variant="crimson"
                tiltDeg={-2.2}
                fontSize={96}
                scale={interpolate(attackPop, [0, 1], [1.22, 1])}
              />
            )}

            <div style={{ display: "flex", gap: 24, width: "100%", justifyContent: "center" }}>
              {frame >= 96 && (
                <div
                  style={{
                    flex: 1,
                    padding: "24px 32px",
                    background: "rgba(9,9,11,0.94)",
                    border: `4px solid ${V9_RED}`,
                    borderRadius: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 18,
                  }}
                >
                  <Crosshair size={52} color={V9_RED_BRIGHT} strokeWidth={2.5} />
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 44,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      textDecoration: "line-through",
                      textDecorationColor: V9_RED_BRIGHT,
                      textDecorationThickness: "6px",
                    }}
                  >
                    0 MISSILES
                  </span>
                </div>
              )}

              {frame >= 130 && (
                <div
                  style={{
                    flex: 1,
                    padding: "24px 32px",
                    background: "rgba(9,9,11,0.94)",
                    border: `4px solid ${V9_RED}`,
                    borderRadius: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 18,
                  }}
                >
                  <ShieldAlert size={52} color={V9_RED_BRIGHT} strokeWidth={2.5} />
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 44,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      textDecoration: "line-through",
                      textDecorationColor: V9_RED_BRIGHT,
                      textDecorationThickness: "6px",
                    }}
                  >
                    0 SOLDIERS
                  </span>
                </div>
              )}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 1 (172..400f): 2.5D Australia Map + 15+ Firms + >50% Pop Grid */}
      {phase === 1 && (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 720,
              transform: `scale(${interpolate(frame, [bMap, bWave], [0.98, 1.08])})`,
            }}
          >
            <AustraliaTacticalMap
              activeCities={["SYDNEY", "MELBOURNE", "CANBERRA", "BRISBANE", "PERTH", "ADELAIDE"]}
              attackArcsProgress={interpolate(frame, [bMap, bMap + 70], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            />
          </div>

          <div
            style={{
              position: "absolute",
              left: 140,
              right: 140,
              bottom: 900,
              padding: "42px 54px",
              background: "rgba(9, 9, 11, 0.94)",
              border: `4px solid ${V9_RED}`,
              borderRadius: 28,
              boxShadow: "0 28px 90px rgba(0,0,0,0.92)",
              transform: `translateY(${interpolate(mapCardPop, [0, 1], [110, 0])}px)`,
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
              <span
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 168,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 0.9,
                  letterSpacing: -4,
                }}
              >
                15+
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 44,
                  fontWeight: 900,
                  color: V9_RED_BRIGHT,
                  letterSpacing: 2,
                }}
              >
                MAJOR FIRMS + GOVT DEPT HIT
              </span>
            </div>

            {/* 20-Unit National Exposure Grid (>50% highlighted crimson!) */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 12 }}>
              {Array.from({ length: 20 }, (_, i) => {
                const hot = i < exposedCount;
                return (
                  <div
                    key={i}
                    style={{
                      height: 62,
                      borderRadius: 10,
                      background: hot ? V9_RED : "rgba(255,255,255,0.08)",
                      border: `2px solid ${hot ? "#FFFFFF" : "rgba(255,255,255,0.2)"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <User
                      size={34}
                      color={hot ? "#FFFFFF" : "rgba(255,255,255,0.28)"}
                      strokeWidth={2.5}
                    />
                  </div>
                );
              })}
            </div>

            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 56,
                fontWeight: 900,
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              OVER <span style={{ color: V9_RED_BRIGHT }}>50% OF AUSTRALIA</span> EXPOSED
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 2 (400..525f): World's First Nationwide AI Cyberattack Wave */}
      {phase === 2 && (
        <AbsoluteFill
          style={{
            paddingLeft: 140,
            paddingRight: 140,
            paddingTop: 1000,
            paddingBottom: 920,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 36,
          }}
        >
          <div
            style={{
              width: 180,
              height: 180,
              borderRadius: 999,
              background: V9_RED,
              border: "6px solid #FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 0 80px ${V9_RED_BRIGHT}`,
              transform: `scale(${interpolate(wavePop, [0, 1], [0.7, 1])})`,
            }}
          >
            <Globe size={96} color="#FFFFFF" strokeWidth={2.2} />
          </div>

          <EditorialStampBanner
            text="WORLD'S FIRST"
            subtext="NATIONWIDE AI CYBERATTACK WAVE"
            variant="crimson"
            tiltDeg={-2.2}
            fontSize={106}
            scale={interpolate(wavePop, [0, 1], [1.2, 1])}
          />
        </AbsoluteFill>
      )}

      {/* PHASE 3 (525..645f): Editorial Punch Cut — THE TIMELINE. NO SPIN. */}
      {phase === 3 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 54%, rgba(220, 20, 36, 0.56) 0%, rgba(7,7,9,0.94) 76%)`,
            paddingLeft: 140,
            paddingRight: 140,
            paddingTop: 1020,
            paddingBottom: 920,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 30,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "14px 40px",
              background: "#FFFFFF",
              color: "#09090B",
              fontFamily: MONO_FONT,
              fontSize: 42,
              fontWeight: 900,
              letterSpacing: 4,
            }}
          >
            <Zap size={42} color={V9_RED} strokeWidth={3} />
            NOV — DEC 10 BREACH LOG
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 196,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 0.94,
              letterSpacing: -5,
              textAlign: "center",
              transform: `scale(${interpolate(timelinePop, [0, 1], [1.18, 1])})`,
              textShadow: "0 24px 80px rgba(0,0,0,0.85)",
            }}
          >
            TIMELINE.
          </div>

          <div
            style={{
              padding: "22px 72px",
              background: V9_RED,
              border: "5px solid #FFFFFF",
              fontFamily: JAKARTA_FONT,
              fontSize: 122,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.0,
              transform: `rotate(-2deg) scale(${interpolate(timelinePop, [0, 1], [1.22, 1])})`,
              boxShadow: "0 28px 80px rgba(0,0,0,0.85)",
            }}
          >
            NO SPIN.
          </div>
        </AbsoluteFill>
      )}

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.0) 26%, rgba(7,7,9,0.0) 74%, rgba(7,7,9,0.92) 100%)",
          pointerEvents: "none",
        }}
      />
      <TacticalAtmosphere alarmPulse={frame >= 26 && frame < 95 ? 0.72 : 0} />
    </AbsoluteFill>
  );
};
