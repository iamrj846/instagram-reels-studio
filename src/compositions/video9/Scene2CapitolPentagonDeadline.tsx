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
import { Clock, FileWarning } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  EditorialStampBanner,
  TacticalAerialRecon,
  TacticalAtmosphere,
  V9_BLACK,
  V9_PAPER,
  V9_RED,
  V9_RED_BRIGHT,
  V9_RED_DARK,
  useCameraShake,
} from "./Video9Visuals";

/**
 * Scene 2 (260 -> 580f):
 * - 0..150f: Capitol Aerial Recon + Ticking Midnight Digital Countdown Clock + Giant "FRI • DEC 11" Stamp
 * - 150..262f: Pentagon Aerial Recon + Enlarged WSJ Newspaper Leak Tear-Out Card ("MON, DEC 7 • DRAFT DIRECTIVE")
 * - 262..320f: Vibrant Crimson Studio + Massive Defense Secretary Pete Hegseth Cutout + Large Nameplate
 */
export const Scene2CapitolPentagonDeadline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bPentagon = 150;
  const bHegseth = 262;
  const phase = frame < bPentagon ? 0 : frame < bHegseth ? 1 : 2;

  const fridayStamp = spring({
    frame: frame - 66,
    fps,
    config: SPRING_BOUNCY,
  });

  // Live countdown to midnight (23:59:45 -> 00:00:00 at frame 95)
  const countdownSec = Math.max(
    0,
    Math.round(interpolate(frame, [8, 95], [12, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })),
  );
  const isZero = countdownSec === 0;
  const clockStr = isZero
    ? "00:00:00"
    : `23:59:${String(60 - countdownSec).padStart(2, "0")}`;

  const wsjCardPop = spring({
    frame: frame - (bPentagon + 12),
    fps,
    config: SPRING_SNAPPY,
  });

  const hegsethSlide = spring({
    frame: frame - bHegseth,
    fps,
    config: SPRING_SNAPPY,
  });

  const shakeZero = useCameraShake(95, 6, 18);
  const shakeStamp = useCameraShake(bPentagon + 24, 5, 14);
  const sx = shakeZero.x + shakeStamp.x;
  const sy = shakeZero.y + shakeStamp.y;

  const pentagonSlideY = interpolate(frame, [bPentagon, bPentagon + 9], [280, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: V9_BLACK,
        overflow: "hidden",
        transform: `translate(${sx}px, ${sy}px)`,
      }}
    >
      {/* PHASE 0: U.S. Capitol + Ticking Midnight Clock + Giant FRI DEC 11 */}
      {phase === 0 && (
        <>
          <TacticalAerialRecon
            assetPath="images/video9/capitol_recon.jpg"
            targetLabel="U.S. CAPITOL"
            reticleTop="50%"
            durationFrames={155}
          />

          <div
            style={{
              position: "absolute",
              left: 140,
              right: 140,
              bottom: 940,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 32,
            }}
          >
            {/* Large Ticking Midnight Timer Panel */}
            <div
              style={{
                width: "100%",
                padding: "32px 54px",
                background: isZero ? V9_RED : "rgba(9, 9, 11, 0.92)",
                border: `4px solid ${isZero ? "#FFFFFF" : V9_RED}`,
                borderRadius: 22,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 24px 80px rgba(0,0,0,0.88)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <Clock size={64} color="#FFFFFF" strokeWidth={2.5} />
                <div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 36,
                      fontWeight: 900,
                      color: isZero ? "#FFE4E6" : V9_RED_BRIGHT,
                      letterSpacing: 3,
                    }}
                  >
                    FEDERAL FUNDING EXPIRES
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 54,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    {isZero ? "MIDNIGHT DEADLINE" : "COUNTDOWN TO SHUTDOWN"}
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 96,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  fontVariantNumeric: "tabular-nums",
                  letterSpacing: 2,
                }}
              >
                {clockStr}
              </div>
            </div>

            {frame >= 66 && (
              <EditorialStampBanner
                text="FRI • DEC 11"
                subtext="SHUTDOWN CLOCK HITS ZERO"
                variant="crimson"
                tiltDeg={-2.5}
                fontSize={106}
                scale={interpolate(fridayStamp, [0, 1], [1.22, 1])}
              />
            )}
          </div>
        </>
      )}

      {/* PHASE 1: Pentagon Satellite + Huge WSJ Leak Dossier Card */}
      {phase === 1 && (
        <AbsoluteFill style={{ transform: `translateY(${pentagonSlideY}px)` }}>
          <TacticalAerialRecon
            assetPath="images/video9/pentagon_recon.jpg"
            targetLabel="THE PENTAGON"
            reticleTop="37%"
            durationFrames={120}
          />

          {/* Large Cream WSJ Intelligence Tear-Out */}
          <div
            style={{
              position: "absolute",
              left: 140,
              right: 140,
              bottom: 940,
              padding: "50px 60px",
              borderRadius: 26,
              background: V9_PAPER,
              color: "#09090B",
              border: "6px solid #09090B",
              boxShadow: "0 32px 100px rgba(0,0,0,0.92)",
              transform: `translateY(${interpolate(wsjCardPop, [0, 1], [160, 0])}px) rotate(-1.2deg)`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "4px solid #09090B",
                paddingBottom: 20,
                marginBottom: 26,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: V9_RED,
                  letterSpacing: 2,
                }}
              >
                <FileWarning size={48} color={V9_RED} strokeWidth={2.5} />
                THE WALL STREET JOURNAL
              </div>
              <div
                style={{
                  padding: "8px 24px",
                  background: "#09090B",
                  color: "#FFFFFF",
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 900,
                  letterSpacing: 2,
                }}
              >
                MON • DEC 7
              </div>
            </div>

            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 82,
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: -2,
                color: "#09090B",
              }}
            >
              UNCOVERED: Pentagon draft order to{" "}
              <span
                style={{
                  background: V9_RED,
                  color: "#FFFFFF",
                  padding: "2px 18px",
                }}
              >
                cut Ukraine & pull troops
              </span>{" "}
              in a shutdown.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 2: Vibrant Crimson Backdrop + Large Pete Hegseth Cutout + Nameplate */}
      {phase === 2 && (
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, ${V9_RED} 0%, ${V9_RED_DARK} 100%)`,
            transform: `translateY(${interpolate(hegsethSlide, [0, 1], [340, 0])}px)`,
          }}
        >
          <Img
            src={staticFile("images/video9/pentagon_dossier.jpg")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.16,
              mixBlendMode: "multiply",
            }}
          />

          {/* Scrolling Background Kinetic Typography */}
          <div
            style={{
              position: "absolute",
              left: 120,
              top: 960,
              display: "flex",
              flexDirection: "column",
              gap: 8,
              opacity: 0.24,
              fontFamily: JAKARTA_FONT,
              fontSize: 152,
              fontWeight: 900,
              color: "#000000",
              lineHeight: 0.9,
              transform: `translateX(${interpolate(frame, [bHegseth, 320], [-40, 20])}px)`,
              pointerEvents: "none",
            }}
          >
            <span>PETE HEGSETH</span>
            <span>DRAFT DIRECTIVE</span>
            <span>THE PENTAGON</span>
          </div>

          <Img
            src={staticFile("images/video9/hegseth_cutout.png")}
            style={{
              position: "absolute",
              left: "50%",
              bottom: 700,
              height: 2150,
              width: "auto",
              transform: `translateX(-50%) scale(${interpolate(frame, [bHegseth, 320], [1.0, 1.06])})`,
              filter: "drop-shadow(0 24px 60px rgba(0,0,0,0.75))",
              WebkitMaskImage:
                "linear-gradient(180deg, #000000 0%, #000000 76%, transparent 100%)",
              maskImage:
                "linear-gradient(180deg, #000000 0%, #000000 76%, transparent 100%)",
            }}
          />

          {/* Top & Bottom Dark Gradient */}
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,7,9,0.78) 0%, rgba(7,7,9,0.0) 28%, rgba(7,7,9,0.0) 64%, rgba(7,7,9,0.92) 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Bold Obsidian Nameplate inside safe zone */}
          <div
            style={{
              position: "absolute",
              left: 160,
              right: 160,
              bottom: 940,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                padding: "26px 56px",
                background: "#09090B",
                border: "4px solid #FFFFFF",
                boxShadow: "0 24px 70px rgba(0,0,0,0.85)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 78,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.0,
                }}
              >
                PETE HEGSETH
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 900,
                  color: V9_RED_BRIGHT,
                  letterSpacing: 4,
                  marginTop: 8,
                }}
              >
                U.S. SECRETARY OF DEFENSE
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      <TacticalAtmosphere alarmPulse={isZero && phase === 0 ? 0.65 : 0} />
    </AbsoluteFill>
  );
};
