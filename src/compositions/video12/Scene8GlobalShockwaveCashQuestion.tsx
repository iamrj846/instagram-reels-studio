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
import { HelpCircle, ShieldCheck } from "lucide-react";
import { SPRING_BOUNCY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalAtmosphere, TacticalGlobe3D, useCameraShake } from "../video9/Video9Visuals";
import {
  DynamicBackdropStage,
  FramedClipCard,
  V12_PAPER,
  V12_RED,
  Video12Stamp,
} from "./Video12Visuals";

export const Scene8GlobalShockwaveCashQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..176f): Full-screen rotating 3D Globe + Vault shockwave AI visual (Index Funds & Retirement at risk)
  // Micro-beat B (176..428f): Manhattan live clip + Trap Alert + Interactive 2-Choice Closer (PROTECT CASH vs BET ON AI)
  const isCloser = frame >= 176;
  const shake = useCameraShake(185, 6, 18);
  const pollPop = spring({ frame: Math.max(0, frame - 245), fps, config: SPRING_BOUNCY });
  const pulse = 1 + 0.03 * Math.sin(frame * 0.24);
  const globeLon = interpolate(frame, [0, 176], [68, -28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arcProg = interpolate(frame, [10, 110], [0.05, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg)`,
      }}
    >
      {!isCloser ? (
        <>
          <DynamicBackdropStage
            src="images/video12/ai/vault_shockwave.jpg"
            opacity={0.46}
            redWash={0.34}
          />
          {/* Full-screen 3D Rotating Crimson Globe radiating global financial shockwaves */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 560,
              transform: "translateX(-50%)",
              opacity: 0.92,
            }}
          >
            <TacticalGlobe3D
              size={1940}
              rotateLon={globeLon}
              rotateLat={-24}
              highlightSet={new Set(["840", "826", "276", "392", "356"])}
              arcs={[
                { from: [-74.0, 40.7], to: [-0.12, 51.5], progress: arcProg, label: "LONDON" },
                { from: [-74.0, 40.7], to: [8.68, 50.1], progress: arcProg, label: "FRANKFURT" },
                { from: [-74.0, 40.7], to: [139.69, 35.68], progress: arcProg, label: "TOKYO" },
                { from: [-74.0, 40.7], to: [72.87, 19.07], progress: arcProg, label: "MUMBAI" },
              ]}
              pins={[
                { coords: [-74.0, 40.7], label: "WALL ST", active: true },
                { coords: [-0.12, 51.5], label: "LONDON", active: true },
                { coords: [139.69, 35.68], label: "TOKYO", active: true },
              ]}
            />
          </div>

          <div
            style={{
              position: "absolute",
              left: 130,
              right: 130,
              top: 900,
              bottom: 880,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 36,
            }}
          >
            {/* Bottom Vault Shockwave Hero Card */}
            <div
              style={{
                width: 1840,
                padding: "46px 52px",
                background: "rgba(9, 9, 13, 0.94)",
                border: `5px solid ${V12_RED}`,
                borderRadius: 34,
                display: "flex",
                alignItems: "center",
                gap: 44,
                boxShadow: "0 38px 95px rgba(0,0,0,0.9)",
              }}
            >
              <Img
                src={staticFile("images/video12/ai/vault_shockwave.jpg")}
                style={{
                  width: 340,
                  height: 440,
                  objectFit: "cover",
                  borderRadius: 22,
                  border: "4px solid rgba(255,255,255,0.7)",
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3", letterSpacing: 2.5 }}>
                  GLOBAL RIPPLE EFFECT
                </div>
                <div style={{ marginTop: 12, fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, lineHeight: 1.04, color: "#FFFFFF" }}>
                  Index Funds & Retirement Accounts
                </div>
                <div style={{ marginTop: 18 }}>
                  <Video12Stamp text="AT RISK" delay={48} tiltDeg={-4} fontSize={68} />
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 48%, #E11D2E 0%, ${V12_RED} 55%, #6A0710 100%)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 130,
              right: 130,
              top: 900,
              bottom: 880,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <FramedClipCard
              src="videos/video-12/clips/nyc_manhattan.mp4"
              tag="DON’T GET TRAPPED"
              caption="INSTITUTIONS ARE HEADING FOR THE EXIT"
              width={1840}
              height={960}
            />

            {/* Two Bold Interactive Viewer Decision Cards */}
            <div
              style={{
                width: 1840,
                height: 980,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 40,
                opacity: pollPop,
                transform: `scale(${interpolate(pollPop, [0, 1], [0.92, 1])})`,
              }}
            >
              <div
                style={{
                  padding: "54px 44px",
                  background: "rgba(9, 9, 13, 0.96)",
                  border: "5px solid #FFFFFF",
                  borderRadius: 34,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 36px 90px rgba(0,0,0,0.82)",
                  transform: `scale(${pulse})`,
                }}
              >
                <ShieldCheck size={108} color="#22C55E" strokeWidth={2.4} />
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, lineHeight: 0.98, color: "#FFFFFF" }}>
                  PROTECT CASH
                </div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#86EFAC" }}>
                  WAIT ON SIDELINES
                </div>
              </div>

              <div
                style={{
                  padding: "54px 44px",
                  background: V12_PAPER,
                  border: "5px solid #09090D",
                  borderRadius: 34,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 36px 90px rgba(0,0,0,0.82)",
                }}
              >
                <HelpCircle size={108} color={V12_RED} strokeWidth={2.4} />
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, lineHeight: 0.98, color: "#09090D" }}>
                  BET ON AI
                </div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: V12_RED }}>
                  COMMENT BELOW
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      <TacticalAtmosphere alarmPulse={0.3} />
    </AbsoluteFill>
  );
};
