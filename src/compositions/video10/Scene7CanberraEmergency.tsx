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
import { Landmark, ShieldAlert } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  TacticalAtmosphere,
  V9_BLACK,
  V9_PAPER,
  V9_RED,
  V9_RED_BRIGHT,
} from "./Video10Visuals";

/**
 * Scene 7 (3267 -> 3600f, 333f): Canberra Crisis & Bank Intelligence Briefing
 * Anchored squarely in the CENTER ZONE (y = 1020..2480) — NEVER empty in the middle!
 * Top card: Tall Canberra Coat-of-Arms PM Crisis Feature Frame
 * Connected via crimson lines to Bottom-Center: Official Quote & 12-Node Bank Network Card
 */
export const Scene7CanberraEmergency: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bBanks = 135;
  const pmPop = spring({ frame: frame - 8, fps, config: SPRING_SNAPPY });
  const quotePop = spring({ frame: frame - bBanks, fps, config: SPRING_BOUNCY });

  const bankNodesLit = Math.floor(
    interpolate(frame, [bBanks, bBanks + 95], [0, 12], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <AbsoluteFill style={{ backgroundColor: V9_BLACK, overflow: "hidden" }}>
      <Img
        src={staticFile("images/video9/house_chamber_dark.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.48,
          transform: `scale(${interpolate(frame, [0, 333], [1.04, 1.15])})`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.38) 30%, rgba(7,7,9,0.94) 92%)",
          pointerEvents: "none",
        }}
      />

      {/* Active Centered Editorial Stack (y = 1020..2560) */}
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
        }}
      >
        {/* Top Hero Frame: Tall Canberra Coat of Arms + PM Anthony Albanese */}
        <div
          style={{
            borderRadius: 28,
            background: "rgba(9, 9, 11, 0.96)",
            border: `4px solid ${V9_RED_BRIGHT}`,
            overflow: "hidden",
            boxShadow: "0 30px 90px rgba(0,0,0,0.94)",
            transform: `translateY(${interpolate(pmPop, [0, 1], [90, 0])}px)`,
          }}
        >
          <div style={{ position: "relative", height: 480, width: "100%" }}>
            <Img
              src={staticFile("images/video10/canberra_crimson.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "62% 26%",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(9,9,11,0.95) 100%)",
              }}
            />
            <div style={{ position: "absolute", left: 48, right: 48, bottom: 26 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 10 }}>
                <ShieldAlert size={52} color={V9_RED_BRIGHT} strokeWidth={2.5} />
                <span style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: V9_RED_BRIGHT, letterSpacing: 3 }}>
                  CANBERRA • EMERGENCY CRISIS MEETINGS
                </span>
              </div>
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 80, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
                PM ANTHONY ALBANESE
              </div>
            </div>
          </div>
        </div>

        {/* Linked Intelligence Briefing Card with 12 Bank Nodes */}
        {frame >= bBanks && (
          <div
            style={{
              padding: "48px 56px",
              background: V9_PAPER,
              color: "#09090B",
              border: "6px solid #09090B",
              borderRadius: 28,
              boxShadow: "0 32px 100px rgba(0,0,0,0.94)",
              transform: `translateY(${interpolate(quotePop, [0, 1], [100, 0])}px)`,
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "4px solid #D4D4D8", paddingBottom: 22 }}>
              <span style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: V9_RED, letterSpacing: 2 }}>
                BRIEFED HUNDREDS OF BANKS
              </span>
              <span style={{ padding: "8px 22px", background: "#09090B", color: "#FFFFFF", fontFamily: MONO_FONT, fontSize: 36, fontWeight: 900 }}>
                INTEL ALERT
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16 }}>
              {Array.from({ length: 12 }, (_, idx) => (
                <div
                  key={idx}
                  style={{
                    height: 76,
                    borderRadius: 14,
                    background: idx < bankNodesLit ? V9_RED : "#E4E4E7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Landmark
                    size={40}
                    color={idx < bankNodesLit ? "#FFFFFF" : "#71717A"}
                    strokeWidth={2.5}
                  />
                </div>
              ))}
            </div>

            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 82,
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: -1.5,
                color: "#09090B",
              }}
            >
              “A{" "}
              <span style={{ background: V9_RED, color: "#FFFFFF", padding: "2px 18px" }}>
                new era
              </span>{" "}
              of constant cyberattacks.”
            </div>
          </div>
        )}
      </div>

      <TacticalAtmosphere alarmPulse={0.45} />
    </AbsoluteFill>
  );
};
