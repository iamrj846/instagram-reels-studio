import React from "react";
import { Building2, PhoneIncoming, ShieldAlert, Users } from "lucide-react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ArticleScreenshot,
  BlackExplainerScene,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { INTER_FONT, MONO_FONT } from "../../theme";
import { DarkCard, SCALE_4K } from "../video2/Video2Shared";
import { Video6PhotoBackdrop } from "./Video6Visuals";

/**
 * Scene 7 (2886..3710f, dur 832f): Recovery Agent Torture -> 300 Daily Calls ->
 * Pune Viral Street Assault (Apr 2026 Arrest) -> Mumbai Police Fake Call Center Bust (Jun 2026).
 */
export const Scene7RecoveryCrackdown: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = frame < 318 ? 1 : 2;
  const ringShakeX =
    phase === 1 && frame > 90 && frame < 280 ? Math.sin(frame * 2.2) * 10 : 0;

  const callsCount = Math.round(
    interpolate(frame, [98, 210], [18, 300], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const puneEnter = spring({
    frame: frame - 320,
    fps,
    config: SPRING_SNAPPY,
  });
  const mumbaiEnter = spring({
    frame: frame - 587,
    fps,
    config: SPRING_BOUNCY,
  });

  // Alternating Police Red/Blue siren glow for Phase 2
  const sirenSide = Math.sin(frame * 0.28) > 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Video6PhotoBackdrop
        assetPath="videos/video-6/assets/city-street.jpg"
        opacity={0.36}
        startScale={1.0}
        endScale={1.07}
        durationFrames={832}
        panX={ringShakeX}
      />

      <BlackExplainerScene
        paddingTop={1020}
        paddingBottom={340}
        paddingHorizontal={150}
        accentGlow={
          phase === 1
            ? "radial-gradient(circle at 50% 62%, rgba(255, 59, 48, 0.22) 0%, rgba(0, 0, 0, 0) 68%)"
            : sirenSide
              ? "radial-gradient(circle at 30% 62%, rgba(255, 59, 48, 0.2) 0%, rgba(0, 0, 0, 0) 68%)"
              : "radial-gradient(circle at 70% 62%, rgba(59, 130, 246, 0.2) 0%, rgba(0, 0, 0, 0) 68%)"
        }
        style={{ backgroundColor: "transparent" }}
        zone3={
          <Zone3Dock
            character="buddy"
            mood={phase === 1 ? "panic" : "shield"}
            companionSide="left"
            dark
            accentColor="#FF3B30"
            scaleFactor={SCALE_4K}
            delayFrames={4}
          >
            <ArticleScreenshot
              outletName="INDIA TODAY • POLICE"
              outletInitials="IT"
              outletColor="#FF3B30"
              dateLabel="2026 CRACKDOWN"
              headlinePrefix="300 calls/day & harassment: "
              highlightedPhrase="Pune arrest, Mumbai bust"
              leadSnippet="Police act after viral assault & threat call rackets."
              sparklinePath="M6 48 L56 36 L112 18 L168 8"
              sparklineColor="#FF3B30"
              highlightColor="rgba(255, 59, 48, 0.36)"
              highlightDelayFrames={340}
              scaleFactor={SCALE_4K}
              focusMode
            />
          </Zone3Dock>
        }
      >
        {/* PHASE 1: 300 Daily Threat Calls Phone Barrage UI */}
        {phase === 1 ? (
          <DarkCard
            borderColor="rgba(255, 59, 48, 0.85)"
            bg="rgba(14, 8, 10, 0.94)"
            padding="54px 54px"
            style={{
              height: 1520,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform: `translateX(${ringShakeX.toFixed(1)}px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 40,
                    fontWeight: 900,
                    color: "#FF6961",
                  }}
                >
                  INDIA TODAY REPORT
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: INTER_FONT,
                    fontSize: 168,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    lineHeight: 0.9,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {callsCount}
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: INTER_FONT,
                    fontSize: 58,
                    fontWeight: 900,
                    color: "#FF3B30",
                  }}
                >
                  THREAT CALLS / DAY
                </div>
              </div>

              <PhoneIncoming size={112} color="#FF3B30" />
            </div>

            <div
              style={{
                flex: 1,
                marginTop: 30,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: "36px 44px",
                  borderRadius: 28,
                  backgroundColor: "rgba(255, 59, 48, 0.24)",
                  border: "3.5px solid #FF3B30",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                  <PhoneIncoming size={58} color="#FF3B30" />
                  <span
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 56,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    RECOVERY AGENT CALLS
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 44,
                    fontWeight: 900,
                    color: "#FF6961",
                  }}
                >
                  ACTIVE ⚠️
                </span>
              </div>

              <div
                style={{
                  flex: 1,
                  padding: "36px 44px",
                  borderRadius: 28,
                  backgroundColor: "rgba(255, 59, 48, 0.16)",
                  border: "3px solid rgba(255, 59, 48, 0.65)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                  <Users size={60} color="#FF3B30" />
                  <span
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 56,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    HOME &amp; RELATIVES TARGETED
                  </span>
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  padding: "36px 44px",
                  borderRadius: 28,
                  backgroundColor: "rgba(255, 59, 48, 0.16)",
                  border: "3px solid rgba(255, 59, 48, 0.65)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                  <Building2 size={60} color="#FF3B30" />
                  <span
                    style={{
                      fontFamily: INTER_FONT,
                      fontSize: 56,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    WORKPLACE HARASSMENT
                  </span>
                </div>
              </div>
            </div>
          </DarkCard>
        ) : null}

        {/* PHASE 2: Dual Police Case Files — Pune Arrest & Mumbai Fake Call Center Bust */}
        {phase === 2 ? (
          <div
            style={{
              width: "100%",
              height: 1520,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 36,
            }}
          >
            {/* Case 01: Pune April 2026 */}
            <DarkCard
              borderColor="rgba(255, 59, 48, 0.85)"
              bg="rgba(16, 10, 14, 0.94)"
              padding="56px 54px"
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                opacity: interpolate(puneEnter, [0, 0.35], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(puneEnter, [0, 1], [40, 0]).toFixed(1)}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#FF6961",
                  }}
                >
                  APRIL 2026 • PUNE
                </span>
                <ShieldAlert size={62} color="#FF3B30" />
              </div>

              <div
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 70,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.08,
                }}
              >
                Public Street Assault Over Dues
              </div>

              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 46,
                  fontWeight: 900,
                  color: "#FCA5A5",
                }}
              >
                VIRAL VIDEO → POLICE ARRESTS
              </div>
            </DarkCard>

            {/* Case 02: Mumbai June 2026 */}
            <DarkCard
              borderColor="rgba(59, 130, 246, 0.85)"
              bg="rgba(10, 12, 20, 0.94)"
              padding="56px 54px"
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                opacity: interpolate(mumbaiEnter, [0, 0.35], [0.25, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `scale(${interpolate(mumbaiEnter, [0, 1], [0.95, 1]).toFixed(3)})`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#60A5FA",
                  }}
                >
                  JUNE 2026 • MUMBAI POLICE
                </span>
                <ShieldAlert size={62} color="#3B82F6" />
              </div>

              <div
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: 70,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.08,
                }}
              >
                Fake Call Center Busted
              </div>

              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 46,
                  fontWeight: 900,
                  color: "#93C5FD",
                }}
              >
                CALLED &amp; THREATENED FAMILIES
              </div>
            </DarkCard>
          </div>
        ) : null}
      </BlackExplainerScene>
    </AbsoluteFill>
  );
};
