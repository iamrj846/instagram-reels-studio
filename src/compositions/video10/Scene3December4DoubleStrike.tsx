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
import { Skull, Zap } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  AttackTimelineRibbon,
  EditorialStampBanner,
  TacticalAtmosphere,
  V9_BLACK,
  V9_RED,
  V9_RED_BRIGHT,
  V9_RED_DARK,
  useCameraShake,
} from "./Video10Visuals";

/**
 * Scene 3 (1167 -> 1795f, 628f) — ZERO maps! Dedicated supermarket + postal subject cards in Center Zone!
 * - 0..188f: Center-Zone Crimson "DEC 4 DOUBLE STRIKE" Slam
 * - 188..415f: Center-Zone Tall Woolworths Hero Card (supermarket.jpg + 14.0M odometer + 10M Dark Web)
 * - 415..628f: Center-Zone Side-by-Side Connected Double-Strike Cards (Woolworths <-> Australia Post)
 */
export const Scene3December4DoubleStrike: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bWoolworths = 188;
  const bAusPost = 415;
  const phase = frame < bWoolworths ? 0 : frame < bAusPost ? 1 : 2;

  const slamDate = spring({ frame: frame - 108, fps, config: SPRING_BOUNCY });
  const woolPop = spring({ frame: frame - bWoolworths, fps, config: SPRING_SNAPPY });
  const ausPop = spring({ frame: frame - bAusPost, fps, config: SPRING_SNAPPY });

  const woolMillion = interpolate(
    frame,
    [bWoolworths + 15, bWoolworths + 100],
    [0, 14.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const postMillion = interpolate(
    frame,
    [bAusPost + 20, bAusPost + 105],
    [0, 5.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const shakeDouble = useCameraShake(115, 7, 22);
  const shakeDark = useCameraShake(bWoolworths + 135, 6, 16);
  const sx = shakeDouble.x + shakeDark.x;
  const sy = shakeDouble.y + shakeDark.y;

  const statsLabel =
    phase === 0
      ? "DECEMBER WAVE"
      : phase === 1
        ? `${woolMillion.toFixed(1)}M RECORDS HIT`
        : "19.3M+ RECORDS HIT";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: V9_BLACK,
        overflow: "hidden",
        transform: `translate(${sx}px, ${sy}px)`,
      }}
    >
      {phase === 0 ? (
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, ${V9_RED} 0%, ${V9_RED_DARK} 100%)`,
          }}
        />
      ) : (
        <AbsoluteFill>
          <Img
            src={staticFile("images/video10/sydney_night_crimson.jpg")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.42,
              transform: `scale(${interpolate(frame, [bWoolworths, 628], [1.04, 1.15])})`,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,7,9,0.9) 0%, rgba(7,7,9,0.42) 30%, rgba(7,7,9,0.94) 94%)",
              pointerEvents: "none",
            }}
          />
        </AbsoluteFill>
      )}

      {/* PHASE 0: DEC 4 DOUBLE STRIKE CENTERED */}
      {phase === 0 && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 1020,
            height: 1240,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 32,
          }}
        >
          <div
            style={{
              padding: "18px 46px",
              background: "#09090B",
              color: "#FFFFFF",
              fontFamily: MONO_FONT,
              fontSize: 48,
              fontWeight: 900,
              letterSpacing: 4,
            }}
          >
            FLOODGATES OPENED
          </div>
          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 224,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 0.9,
              letterSpacing: -6,
              textAlign: "center",
            }}
          >
            DEC 4
          </div>
          {frame >= 108 && (
            <EditorialStampBanner
              text="DOUBLE STRIKE"
              subtext="TWO GIANTS • SAME DAY"
              variant="white"
              tiltDeg={-2.5}
              fontSize={96}
              scale={interpolate(slamDate, [0, 1], [1.24, 1])}
            />
          )}
        </div>
      )}

      {/* PHASE 1: WOOLWORTHS TALL FEATURE PHOTO CARD IN CENTER ZONE (y = 1020..2260) */}
      {phase === 1 && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 1020,
            height: 1240,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 32,
            transform: `translateY(${interpolate(woolPop, [0, 1], [110, 0])}px)`,
          }}
        >
          <div
            style={{
              borderRadius: 28,
              background: "rgba(9, 9, 11, 0.96)",
              border: `4px solid ${V9_RED_BRIGHT}`,
              overflow: "hidden",
              boxShadow: "0 30px 100px rgba(0,0,0,0.94)",
            }}
          >
            <div style={{ position: "relative", height: 480, width: "100%" }}>
              <Img
                src={staticFile("images/video10/subjects/supermarket.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(9,9,11,0.95) 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 48,
                  right: 48,
                  bottom: 24,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: JAKARTA_FONT, fontSize: 72, fontWeight: 900, color: "#FFFFFF" }}>
                  WOOLWORTHS
                </span>
                <span
                  style={{
                    padding: "12px 30px",
                    background: V9_RED,
                    color: "#FFFFFF",
                    fontFamily: MONO_FONT,
                    fontSize: 40,
                    fontWeight: 900,
                  }}
                >
                  BREACHED
                </span>
              </div>
            </div>

            <div style={{ padding: "38px 54px" }}>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 204,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 0.9,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {woolMillion.toFixed(1)}M
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 46,
                  fontWeight: 900,
                  color: "#FCA5A5",
                  letterSpacing: 3,
                  marginTop: 12,
                }}
              >
                CUSTOMER RECORDS EXPOSED
              </div>
            </div>
          </div>

          {frame >= bWoolworths + 125 && (
            <div
              style={{
                padding: "34px 50px",
                background: V9_RED,
                border: "4px solid #FFFFFF",
                borderRadius: 24,
                display: "flex",
                alignItems: "center",
                gap: 24,
                boxShadow: "0 24px 70px rgba(0,0,0,0.9)",
              }}
            >
              <Skull size={60} color="#FFFFFF" strokeWidth={2.5} />
              <span style={{ fontFamily: JAKARTA_FONT, fontSize: 66, fontWeight: 900, color: "#FFFFFF" }}>
                10M SOLD ON DARK WEB
              </span>
            </div>
          )}
        </div>
      )}

      {/* PHASE 2: LINKED DOUBLE STRIKE TALL SIDE-BY-SIDE CARDS IN CENTER ZONE */}
      {phase === 2 && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 1020,
            height: 1240,
            display: "flex",
            alignItems: "center",
            gap: 44,
            transform: `translateY(${interpolate(ausPop, [0, 1], [100, 0])}px)`,
          }}
        >
          {/* Left Card: Woolworths */}
          <div
            style={{
              flex: 1,
              height: 1120,
              borderRadius: 28,
              background: "rgba(9, 9, 11, 0.96)",
              border: `4px solid ${V9_RED}`,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 28px 90px rgba(0,0,0,0.92)",
            }}
          >
            <div style={{ height: 500, width: "100%", position: "relative" }}>
              <Img
                src={staticFile("images/video10/subjects/supermarket.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(9,9,11,0.95) 100%)",
                }}
              />
            </div>
            <div style={{ padding: "36px 40px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 60, fontWeight: 900, color: "#FFFFFF" }}>
                WOOLWORTHS
              </div>
              <div>
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 168, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.92 }}>
                  14.0M
                </div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FCA5A5", marginTop: 12 }}>
                  CUSTOMERS HIT
                </div>
              </div>
              <div style={{ padding: "12px 24px", background: V9_RED, color: "#FFFFFF", fontFamily: MONO_FONT, fontSize: 34, fontWeight: 900, alignSelf: "flex-start" }}>
                DEC 4 STRIKE #1
              </div>
            </div>
          </div>

          {/* Center Link Zap Connector */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: 112,
              height: 112,
              borderRadius: 999,
              background: V9_RED,
              border: "5px solid #FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10,
              boxShadow: `0 0 40px ${V9_RED_BRIGHT}`,
            }}
          >
            <Zap size={56} color="#FFFFFF" strokeWidth={2.8} />
          </div>

          {/* Right Card: Australia Post */}
          <div
            style={{
              flex: 1,
              height: 1120,
              borderRadius: 28,
              background: "rgba(9, 9, 11, 0.96)",
              border: "4px solid #FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 28px 90px rgba(0,0,0,0.92)",
            }}
          >
            <div style={{ height: 500, width: "100%", position: "relative" }}>
              <Img
                src={staticFile("images/video10/subjects/postal.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(9,9,11,0.95) 100%)",
                }}
              />
            </div>
            <div style={{ padding: "36px 40px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 56, fontWeight: 900, color: "#FFFFFF" }}>
                AUSTRALIA POST
              </div>
              <div>
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 168, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.92, fontVariantNumeric: "tabular-nums" }}>
                  {postMillion.toFixed(1)}M
                </div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FCA5A5", marginTop: 12 }}>
                  + 335K STAFF LOST
                </div>
              </div>
              <div style={{ padding: "12px 24px", background: "#FFFFFF", color: "#09090B", fontFamily: MONO_FONT, fontSize: 34, fontWeight: 900, alignSelf: "flex-start" }}>
                SAME DAY • DEC 4
              </div>
            </div>
          </div>
        </div>
      )}

      <AttackTimelineRibbon activeStage="DEC4" statsLabel={statsLabel} />
      <TacticalAtmosphere alarmPulse={phase === 0 ? 0.65 : 0} />
    </AbsoluteFill>
  );
};
