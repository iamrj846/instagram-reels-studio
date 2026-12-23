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
import { Crosshair, EyeOff, Plane } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  EditorialStampBanner,
  EuropeTacticalMap,
  TacticalAtmosphere,
  V9_BLACK,
  V9_PAPER,
  V9_RED,
  V9_RED_BRIGHT,
  useCameraShake,
} from "./Video9Visuals";

/**
 * Scene 3 (572 -> 1088f):
 * - 0..218f: AI TOP SECRET Pentagon Dossier backdrop + Oversized Cream Directive Sheet + "ORDER: HALT" slam
 * - 218..516f: 2.5D Zoomed Poland/Ukraine Logistics Map (Rzeszów -> Kyiv cut) + 3 Interactive Brutalist Status Switches
 */
export const Scene3DraftDirectiveMemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bMapCut = 218;
  const phase = frame < bMapCut ? 0 : 1;

  const paperEnter = spring({ frame, fps, config: SPRING_SNAPPY });
  const haltStamp = spring({
    frame: frame - 140,
    fps,
    config: SPRING_BOUNCY,
  });

  const sweep1 = interpolate(frame, [96, 134], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sweep2 = interpolate(frame, [138, 174], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const supplyArc = interpolate(frame, [bMapCut + 10, bMapCut + 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isSevered = frame >= bMapCut + 75;

  const shakeHalt = useCameraShake(140, 6, 18);
  const shakeSever = useCameraShake(bMapCut + 75, 6, 16);
  const sx = shakeHalt.x + shakeSever.x;
  const sy = shakeHalt.y + shakeSever.y;

  const modules = [
    {
      label: "INTELLIGENCE SHARING",
      sub: "SAT / SIGINT FEED",
      enterAt: bMapCut + 45,
      cutAt: bMapCut + 68,
      statusCut: "SEVERED",
      Icon: EyeOff,
    },
    {
      label: "WEAPONS DELIVERIES",
      sub: "AMMUNITION & AIR DEFENSE",
      enterAt: bMapCut + 118,
      cutAt: bMapCut + 142,
      statusCut: "HALTED",
      Icon: Crosshair,
    },
    {
      label: "RZESZÓW LOGISTICS HUB",
      sub: "POLAND TRANSIT CORRIDOR",
      enterAt: bMapCut + 172,
      cutAt: bMapCut + 196,
      statusCut: "BLOCKED",
      Icon: Plane,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: V9_BLACK,
        overflow: "hidden",
        transform: `translate(${sx}px, ${sy}px)`,
      }}
    >
      {/* PHASE 0: TOP SECRET Dossier Photo + Oversized Draft Directive Memo */}
      {phase === 0 && (
        <AbsoluteFill>
          <Img
            src={staticFile("images/video9/pentagon_dossier.jpg")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.56,
              transform: `scale(${interpolate(frame, [0, bMapCut], [1.04, 1.15])})`,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.45) 35%, rgba(7,7,9,0.88) 100%)",
            }}
          />

          <div
            style={{
              position: "absolute",
              left: 140,
              right: 140,
              top: 1080,
              bottom: 940,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: 44,
            }}
          >
            <div
              style={{
                width: "100%",
                padding: "64px 72px",
                borderRadius: 28,
                background: V9_PAPER,
                color: "#09090B",
                border: "6px solid #09090B",
                boxShadow: "0 36px 110px rgba(0,0,0,0.92)",
                transform: `translateY(${interpolate(paperEnter, [0, 1], [150, 0])}px)`,
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "4px solid #D4D4D8",
                  paddingBottom: 22,
                  marginBottom: 32,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 42,
                    fontWeight: 900,
                    color: V9_RED,
                    letterSpacing: 3,
                  }}
                >
                  IF SHUTDOWN TRIGGERS
                </span>
                <span
                  style={{
                    padding: "8px 22px",
                    background: "#09090B",
                    color: "#FFFFFF",
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                  }}
                >
                  SECTION 01
                </span>
              </div>

              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 94,
                  fontWeight: 900,
                  lineHeight: 1.18,
                  letterSpacing: -2,
                  color: "#09090B",
                }}
              >
                U.S. forces must immediately{" "}
                <span
                  style={{
                    background: sweep1 > 0.25 ? V9_RED : "rgba(220,20,36,0.16)",
                    color: sweep1 > 0.25 ? "#FFFFFF" : "#09090B",
                    padding: "2px 18px",
                    boxDecorationBreak: "clone",
                    WebkitBoxDecorationBreak: "clone",
                  }}
                >
                  halt all support
                </span>{" "}
                <span
                  style={{
                    background: sweep2 > 0.25 ? V9_RED : "rgba(220,20,36,0.16)",
                    color: sweep2 > 0.25 ? "#FFFFFF" : "#09090B",
                    padding: "2px 18px",
                    whiteSpace: "nowrap",
                  }}
                >
                  for Ukraine.
                </span>
              </div>
            </div>

            {frame >= 140 && (
              <EditorialStampBanner
                text="ORDER: HALT ALL AID"
                variant="crimson"
                tiltDeg={-2.6}
                fontSize={96}
                scale={interpolate(haltStamp, [0, 1], [1.24, 1])}
              />
            )}
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 1: 2.5D Zoomed Logistics Map + 3 Massive Interactive Status Switches */}
      {phase === 1 && (
        <AbsoluteFill>
          <Img
            src={staticFile("images/video9/war_room_radar.jpg")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.28,
            }}
          />

          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 520,
              transform: `scale(${interpolate(frame, [bMapCut, 516], [0.98, 1.07])})`,
            }}
          >
            <EuropeTacticalMap
              mode="ukraineZoom"
              showSupplyArc={supplyArc}
              supplySevered={isSevered}
              tiltXDeg={20}
            />
          </div>

          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.0) 26%, rgba(7,7,9,0.0) 48%, rgba(7,7,9,0.95) 75%)",
              pointerEvents: "none",
            }}
          />

          {/* 3 Oversized Brutalist Interactive Toggle Cards */}
          <div
            style={{
              position: "absolute",
              left: 140,
              right: 140,
              bottom: 920,
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            {modules.map(({ label, sub, enterAt, cutAt, statusCut, Icon }) => {
              if (frame < enterAt) return null;
              const enterSpring = spring({
                frame: frame - enterAt,
                fps,
                config: SPRING_SNAPPY,
              });
              const switchProg = spring({
                frame: frame - cutAt,
                fps,
                config: SPRING_BOUNCY,
              });
              const isCut = frame >= cutAt;
              return (
                <div
                  key={label}
                  style={{
                    width: "100%",
                    padding: "34px 48px",
                    background: isCut
                      ? "rgba(26, 8, 12, 0.96)"
                      : "rgba(9, 14, 12, 0.94)",
                    border: `4px solid ${isCut ? V9_RED_BRIGHT : "#10B981"}`,
                    borderRadius: 24,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    boxShadow: "0 24px 70px rgba(0,0,0,0.9)",
                    transform: `translateY(${interpolate(enterSpring, [0, 1], [90, 0])}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
                    <div
                      style={{
                        width: 112,
                        height: 112,
                        borderRadius: 20,
                        background: isCut ? V9_RED : "#065F46",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={62} color="#FFFFFF" strokeWidth={2.5} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: JAKARTA_FONT,
                          fontSize: 64,
                          fontWeight: 900,
                          color: "#FFFFFF",
                          lineHeight: 1.04,
                          textDecoration: isCut ? "line-through" : "none",
                          textDecorationColor: V9_RED_BRIGHT,
                          textDecorationThickness: "7px",
                        }}
                      >
                        {label}
                      </div>
                      <div
                        style={{
                          fontFamily: MONO_FONT,
                          fontSize: 36,
                          fontWeight: 800,
                          color: "#CBD5E1",
                          letterSpacing: 2,
                          marginTop: 6,
                        }}
                      >
                        {sub}
                      </div>
                    </div>
                  </div>

                  {/* Animated Physical Toggle Pill */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 170,
                        height: 84,
                        borderRadius: 999,
                        background: isCut ? V9_RED : "#10B981",
                        padding: 8,
                        position: "relative",
                        border: "3px solid #FFFFFF",
                      }}
                    >
                      <div
                        style={{
                          width: 62,
                          height: 62,
                          borderRadius: 999,
                          background: "#FFFFFF",
                          transform: `translateX(${interpolate(switchProg, [0, 1], [86, 0])}px)`,
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: 32,
                        fontWeight: 900,
                        color: isCut ? V9_RED_BRIGHT : "#34D399",
                        letterSpacing: 3,
                      }}
                    >
                      {isCut ? statusCut : "ACTIVE"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      <TacticalAtmosphere alarmPulse={isSevered && frame < bMapCut + 110 ? 0.6 : 0} />
    </AbsoluteFill>
  );
};
