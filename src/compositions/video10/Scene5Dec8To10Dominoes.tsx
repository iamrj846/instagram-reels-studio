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
import { Hammer, Landmark, Pill, ShoppingCart, WifiOff } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  AttackTimelineRibbon,
  EditorialStampBanner,
  PinboardSubjectCard,
  TacticalAtmosphere,
  V9_BLACK,
  V9_RED,
  V9_RED_BRIGHT,
  useCameraShake,
} from "./Video10Visuals";

/**
 * Scene 5 (2042 -> 2635f, 593f) — ZERO Maps! Center-Zone Balanced Photo Showcase Cards:
 * - 0..248f (DEC 8): Woolworths AU + NZ Tall Hero Storefront + Interactive OFFLINE Switch
 * - 248..410f (DEC 9): Side-by-Side Connected Tall Cards (NAB Bank & Chemist Warehouse) + DDoS Bot Meter
 * - 410..593f (DEC 10): Bunnings Tall Hero Hardware Card (hardware.jpg + 70,000 counter)
 */
export const Scene5Dec8To10Dominoes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bDec9 = 248;
  const bDec10 = 410;
  const phase = frame < bDec9 ? 0 : frame < bDec10 ? 1 : 2;

  const woolToggle = spring({ frame: frame - 85, fps, config: SPRING_BOUNCY });
  const dec9Pop = spring({ frame: frame - bDec9, fps, config: SPRING_SNAPPY });
  const floodBar = interpolate(frame, [bDec9 + 18, bDec9 + 110], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dec10Pop = spring({ frame: frame - bDec10, fps, config: SPRING_SNAPPY });
  const bunningsCount = Math.round(
    interpolate(frame, [bDec10 + 35, bDec10 + 100], [0, 70000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const shake1 = useCameraShake(85, 6, 18);
  const shake2 = useCameraShake(bDec9 + 65, 6, 18);
  const shake3 = useCameraShake(bDec10 + 45, 6, 18);
  const sx = shake1.x + shake2.x + shake3.x;
  const sy = shake1.y + shake2.y + shake3.y;

  const timelineStage = phase === 0 ? "DEC8" : phase === 1 ? "DEC9" : "DEC10";
  const statsLabel =
    phase === 0
      ? "AU & NZ GROCERY DOWN"
      : phase === 1
        ? "BANK + PHARMACY FLOODED"
        : "70,000 FILES BREACHED";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: V9_BLACK,
        overflow: "hidden",
        transform: `translate(${sx}px, ${sy}px)`,
      }}
    >
      <Img
        src={staticFile(
          phase === 0
            ? "images/video7/s1-01-pos-tap-lounge.jpg"
            : phase === 1
              ? "images/video7/s2-02-bank-tower-night.jpg"
              : "images/video7/s5-turnstile-denied.jpg",
        )}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.44,
          filter: "saturate(0.35) contrast(1.25)",
          transform: `scale(${interpolate(frame, [0, 593], [1.03, 1.15])})`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.34) 30%, rgba(7,7,9,0.94) 92%)",
          pointerEvents: "none",
        }}
      />

      {/* PHASE 0 (DEC 8): WOOLWORTHS ONLINE TALL HERO IN CENTER ZONE (y = 1020..2260) */}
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
              width: "100%",
              borderRadius: 28,
              background: "rgba(9, 9, 11, 0.96)",
              border: `4px solid ${frame >= 85 ? V9_RED_BRIGHT : "#10B981"}`,
              overflow: "hidden",
              boxShadow: "0 30px 100px rgba(0,0,0,0.94)",
            }}
          >
            <div style={{ position: "relative", height: 520, width: "100%" }}>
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
                  top: 32,
                  padding: "12px 32px",
                  background: V9_RED,
                  border: "3px solid #FFFFFF",
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                DEC 8 • 2ND ATTACK
              </div>
            </div>

            <div
              style={{
                padding: "40px 54px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <div
                  style={{
                    width: 112,
                    height: 112,
                    borderRadius: 20,
                    background: frame >= 85 ? V9_RED : "#065F46",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ShoppingCart size={60} color="#FFFFFF" strokeWidth={2.5} />
                </div>
                <div>
                  <div style={{ fontFamily: JAKARTA_FONT, fontSize: 66, fontWeight: 900, color: "#FFFFFF" }}>
                    ONLINE GROCERY
                  </div>
                  <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FCA5A5", letterSpacing: 2 }}>
                    AUSTRALIA & NEW ZEALAND
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 180,
                    height: 90,
                    borderRadius: 999,
                    background: frame >= 85 ? V9_RED : "#10B981",
                    padding: 8,
                    border: "3px solid #FFFFFF",
                  }}
                >
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 999,
                      background: "#FFFFFF",
                      transform: `translateX(${interpolate(woolToggle, [0, 1], [90, 0])}px)`,
                    }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 36,
                    fontWeight: 900,
                    color: frame >= 85 ? V9_RED_BRIGHT : "#34D399",
                  }}
                >
                  {frame >= 85 ? "OFFLINE" : "ONLINE"}
                </span>
              </div>
            </div>
          </div>

          {frame >= 140 && (
            <EditorialStampBanner
              text="SHUT DOWN FOR DAYS"
              variant="crimson"
              tiltDeg={-2.2}
              fontSize={88}
            />
          )}
        </div>
      )}

      {/* PHASE 1 (DEC 9): LINKED NAB BANK & CHEMIST WAREHOUSE PHOTO CARDS IN CENTER ZONE */}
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
            transform: `translateY(${interpolate(dec9Pop, [0, 1], [100, 0])}px)`,
          }}
        >
          {/* Bot Flood Meter Header */}
          <div
            style={{
              padding: "30px 48px",
              background: "rgba(9, 9, 11, 0.94)",
              border: `4px solid ${V9_RED}`,
              borderRadius: 24,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: V9_RED_BRIGHT, letterSpacing: 2 }}>
                DEC 9 • BOT FLOOD SURGE
              </span>
              <span style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFFFFF" }}>
                {Math.round(floodBar)}% OVERLOAD
              </span>
            </div>
            <div style={{ height: 26, background: "rgba(255,255,255,0.12)", borderRadius: 999, overflow: "hidden" }}>
              <div
                style={{
                  width: `${floodBar}%`,
                  height: "100%",
                  background: V9_RED_BRIGHT,
                  boxShadow: `0 0 24px ${V9_RED_BRIGHT}`,
                }}
              />
            </div>
          </div>

          {/* Balanced Side-by-Side Photo Pin Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44 }}>
            <div style={{ opacity: frame >= bDec9 + 30 ? 1 : 0.2 }}>
              <PinboardSubjectCard
                title="NAB BANK"
                subtitle="PORTALS KNOCKED OUT"
                imagePath="images/video10/subjects/bank.jpg"
                badge="503 OFFLINE"
                badgeCrimson
                width={918}
                height={780}
              />
            </div>
            <div style={{ opacity: frame >= bDec9 + 70 ? 1 : 0.2 }}>
              <PinboardSubjectCard
                title="CHEMIST WH."
                subtitle="PHARMACY SYSTEMS HIT"
                imagePath="images/video10/subjects/pharmacy.jpg"
                badge="503 OFFLINE"
                badgeCrimson
                width={918}
                height={780}
              />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 36px", background: V9_RED, color: "#FFFFFF", fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900 }}>
              <Landmark size={40} color="#FFFFFF" /> BANKING
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 36px", background: V9_RED, color: "#FFFFFF", fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900 }}>
              <Pill size={40} color="#FFFFFF" /> HEALTHCARE
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 36px", background: "#09090B", border: "3px solid #FFFFFF", color: "#FFFFFF", fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900 }}>
              <WifiOff size={40} color={V9_RED_BRIGHT} /> OFFLINE
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2 (DEC 10): BUNNINGS TALL HARDWARE PHOTO HERO IN CENTER ZONE (y = 1020..2260) */}
      {phase === 2 && (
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
            transform: `translateY(${interpolate(dec10Pop, [0, 1], [100, 0])}px)`,
          }}
        >
          <div
            style={{
              borderRadius: 28,
              background: "rgba(9, 9, 11, 0.96)",
              border: `5px solid ${V9_RED_BRIGHT}`,
              overflow: "hidden",
              boxShadow: "0 32px 100px rgba(0,0,0,0.94)",
            }}
          >
            <div style={{ position: "relative", height: 540, width: "100%" }}>
              <Img
                src={staticFile("images/video10/subjects/hardware.jpg")}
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
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <Hammer size={60} color={V9_RED_BRIGHT} strokeWidth={2.5} />
                  <span style={{ fontFamily: JAKARTA_FONT, fontSize: 72, fontWeight: 900, color: "#FFFFFF" }}>
                    BUNNINGS
                  </span>
                </div>
                <span
                  style={{
                    padding: "12px 30px",
                    background: V9_RED,
                    color: "#FFFFFF",
                    fontFamily: MONO_FONT,
                    fontSize: 42,
                    fontWeight: 900,
                  }}
                >
                  DEC 10
                </span>
              </div>
            </div>

            <div style={{ padding: "44px 58px 54px" }}>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 210,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 0.9,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {bunningsCount.toLocaleString("en-US")}
              </div>

              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 46,
                  fontWeight: 900,
                  color: V9_RED_BRIGHT,
                  letterSpacing: 2,
                  marginTop: 16,
                }}
              >
                CUSTOMERS & SUPPLIERS BREACHED
              </div>
            </div>
          </div>
        </div>
      )}

      <AttackTimelineRibbon activeStage={timelineStage} statsLabel={statsLabel} />
      <TacticalAtmosphere alarmPulse={phase === 1 ? 0.55 : 0} />
    </AbsoluteFill>
  );
};
