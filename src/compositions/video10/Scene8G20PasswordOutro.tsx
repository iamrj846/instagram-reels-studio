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
import { KeyRound, MessageSquare } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  EditorialStampBanner,
  PinboardSubjectCard,
  TacticalAtmosphere,
  V9_BLACK,
  V9_RED,
  V9_RED_BRIGHT,
  useCameraShake,
} from "./Video10Visuals";

/**
 * Scene 8 (3592 -> 3916f, 324f) — ZERO Maps! Center-Zone Balanced Photo Pillars + Linked Password Vault!
 * - 0..158f: 3 Tall Sector Pillar Cards (Groceries, Mail, Banking) in Center Zone + NO APP UNTOUCHABLE
 * - 158..324f: Linked Password Failure Chain + Tall Do-You-Reuse CTA cleanly inside Center Zone
 */
export const Scene8G20PasswordOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bOutro = 158;
  const isOutro = frame >= bOutro;

  const g20Pop = spring({ frame: frame - 88, fps, config: SPRING_BOUNCY });
  const outroPop = spring({ frame: frame - bOutro, fps, config: SPRING_SNAPPY });

  const shake1 = useCameraShake(88, 6, 18);
  const shake2 = useCameraShake(bOutro, 6, 16);
  const sx = shake1.x + shake2.x;
  const sy = shake1.y + shake2.y;

  const sectors = [
    { label: "GROCERIES", sub: "WOOLWORTHS", img: "images/video10/subjects/supermarket.jpg", onAt: 8 },
    { label: "MAIL", sub: "AUS POST", img: "images/video10/subjects/postal.jpg", onAt: 30 },
    { label: "BANKING", sub: "NAB", img: "images/video10/subjects/bank.jpg", onAt: 52 },
  ];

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
          isOutro
            ? "images/video9/park_locked_gate.jpg"
            : "images/video10/sydney_night_crimson.jpg",
        )}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: isOutro ? 0.54 : 0.42,
          transform: `scale(${interpolate(frame, [0, 324], [1.04, 1.15])})`,
        }}
      />

      <AbsoluteFill
        style={{
          background: isOutro
            ? "linear-gradient(180deg, rgba(165, 14, 28, 0.86) 0%, rgba(7,7,9,0.52) 32%, rgba(7,7,9,0.94) 90%)"
            : "linear-gradient(180deg, rgba(7,7,9,0.9) 0%, rgba(7,7,9,0.34) 30%, rgba(7,7,9,0.94) 92%)",
          pointerEvents: "none",
        }}
      />

      {/* PHASE 0: CENTER-ZONE 3 TALL SECTOR PILLARS + G20 SLAM */}
      {!isOutro && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 1020,
            height: 1480,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 44,
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, width: "100%" }}>
            {sectors.map((s) => {
              const hot = frame >= s.onAt;
              return (
                <div key={s.label} style={{ opacity: hot ? 1 : 0.25 }}>
                  <PinboardSubjectCard
                    title={s.label}
                    subtitle={s.sub}
                    imagePath={s.img}
                    badge="HIT"
                    badgeCrimson={hot}
                    width={606}
                    height={720}
                  />
                </div>
              );
            })}
          </div>

          {frame >= 88 && (
            <EditorialStampBanner
              text="NO APP IS UNTOUCHABLE"
              subtext="G20 NATION HIT IN ONE WEEK"
              variant="crimson"
              tiltDeg={-2.2}
              fontSize={88}
              scale={interpolate(g20Pop, [0, 1], [1.18, 1])}
            />
          )}
        </div>
      )}

      {/* PHASE 1: CENTER-ZONE LINKED PASSWORD BREACH TREE + COMMENT PROMPT */}
      {isOutro && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 1020,
            height: 1520,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 36,
            transform: `translateY(${interpolate(outroPop, [0, 1], [110, 0])}px)`,
          }}
        >
          {/* Top Vault Password Card linked down to 3 Apps */}
          <div
            style={{
              padding: "46px 54px",
              background: "rgba(9, 9, 11, 0.94)",
              border: `4px solid ${V9_RED_BRIGHT}`,
              borderRadius: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 28px 90px rgba(0,0,0,0.92)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
              <KeyRound size={74} color={V9_RED_BRIGHT} strokeWidth={2.5} />
              <div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FCA5A5", letterSpacing: 2 }}>
                  ONE LEAKED PASSWORD
                </div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 66, fontWeight: 900, color: "#FFFFFF", letterSpacing: 8 }}>
                  ••••••••
                </div>
              </div>
            </div>
            <div style={{ padding: "14px 30px", background: V9_RED, color: "#FFFFFF", fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900 }}>
              EXPOSED
            </div>
          </div>

          {/* 3 Linked Target Apps breached simultaneously */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
            {["BANKING", "GROCERIES", "EMAIL"].map((app) => (
              <div
                key={app}
                style={{
                  padding: "36px 24px",
                  background: "rgba(9, 9, 11, 0.94)",
                  border: `4px solid ${V9_RED}`,
                  borderRadius: 22,
                  textAlign: "center",
                }}
              >
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 52, fontWeight: 900, color: "#FFFFFF" }}>
                  {app}
                </div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 34, fontWeight: 900, color: V9_RED_BRIGHT, marginTop: 10 }}>
                  UNLOCKED
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              padding: "48px 56px",
              background: V9_RED,
              border: "5px solid #FFFFFF",
              borderRadius: 28,
              boxShadow: "0 28px 90px rgba(0,0,0,0.88)",
            }}
          >
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.06 }}>
              DO YOU REUSE THE SAME PASSWORD?
            </div>
          </div>

          <div
            style={{
              padding: "38px 54px",
              background: "#FFFFFF",
              color: "#09090B",
              borderRadius: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 24px 70px rgba(0,0,0,0.85)",
            }}
          >
            <span style={{ fontFamily: JAKARTA_FONT, fontSize: 66, fontWeight: 900 }}>
              BE HONEST IN COMMENTS ↓
            </span>
            <MessageSquare size={64} color={V9_RED} strokeWidth={2.8} />
          </div>
        </div>
      )}

      <TacticalAtmosphere alarmPulse={!isOutro ? 0.4 : 0} />
    </AbsoluteFill>
  );
};
