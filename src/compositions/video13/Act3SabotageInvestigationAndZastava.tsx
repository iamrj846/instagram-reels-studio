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
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { useCameraShake } from "../video9/Video9Visuals";
import {
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  V13_PAPER,
  V13_RED,
  V13_RED_BRIGHT,
  Video13ClipCard,
  Video13Stamp,
} from "./Video13Visuals";

export const S9ProsecutorOrganizedCrime: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/ai/evidence_room.jpg" opacity={0.54} redWash={0.3} />
      <div
        style={{
          position: "absolute",
          left: 130,
          right: 130,
          top: 900,
          bottom: 880,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ width: 1840, height: 1120, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          <div style={{ borderRadius: 30, overflow: "hidden", border: "4px solid #FFFFFF" }}>
            <Img
              src={staticFile("images/video13/plates/artifact_img5.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div style={{ borderRadius: 30, overflow: "hidden", border: `5px solid ${V13_RED}` }}>
            <Img
              src={staticFile("images/video13/ai/evidence_room.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${interpolate(frame, [0, 134], [1.0, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
              }}
            />
          </div>
        </div>

        <div
          style={{
            position: "relative",
            width: 1840,
            height: 760,
            padding: "54px 56px",
            background: "rgba(9,9,13,0.94)",
            border: `5px solid ${V13_RED}`,
            borderRadius: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: pop,
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3", letterSpacing: 2.5 }}>
            CRIMINAL INVESTIGATION OPENED
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, lineHeight: 0.98, color: "#FFFFFF" }}>
            Prosecutor for Organized Crime Joins Probe
          </div>
          <div style={{ position: "absolute", right: 56, top: -54 }}>
            <Video13Stamp text="CASE OPENED" delay={24} tiltDeg={4} fontSize={72} />
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.3} />
    </AbsoluteFill>
  );
};

export const S10aVucicSuspicious: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_BOUNCY });
  const swipe = interpolate(frame, [16, 46], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 48%, #E11D2E 0%, ${V13_RED} 55%, #6A0710 100%)`,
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
          justifyContent: "space-between",
        }}
      >
        {/* Studio cutout stage of Serbian President Aleksandar Vucic */}
        <div
          style={{
            position: "relative",
            width: 1840,
            height: 1180,
            background: "rgba(9,9,13,0.92)",
            border: "5px solid #FFFFFF",
            borderRadius: 34,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            opacity: pop,
          }}
        >
          <Img
            src={staticFile("images/video13/cutouts/vucic_portrait.png")}
            style={{ height: 1020, width: "auto" }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 26,
              padding: "14px 44px",
              background: V13_RED,
              border: "4px solid #FFFFFF",
              borderRadius: 16,
              fontFamily: JAKARTA_FONT,
              fontSize: 58,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            PRESIDENT ALEKSANDAR VUČIĆ
          </div>
        </div>

        {/* Crisp Paper Quote Card */}
        <div
          style={{
            width: 1840,
            height: 700,
            padding: "52px 58px",
            background: V13_PAPER,
            borderRadius: 32,
            borderTop: `16px solid #09090D`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 32,
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: V13_RED, letterSpacing: 2.5 }}>
            BELGRADE ADDRESS • OFFICIAL STATEMENT
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, lineHeight: 1.08, color: "#09090D" }}>
            Blasts are{" "}
            <span
              style={{
                padding: "6px 20px",
                borderRadius: 12,
                background: `linear-gradient(90deg, ${V13_RED} ${swipe * 100}%, rgba(220,20,36,0.14) ${swipe * 100}%)`,
                color: swipe > 0.35 ? "#FFFFFF" : "#09090D",
              }}
            >
              “very suspicious”
            </span>
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.28} />
    </AbsoluteFill>
  );
};

export const S10bGasicSabotage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shake = useCameraShake(118, 6, 18);
  const pop = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg)` }}>
      <FastCrimsonBackdrop src="images/video13/ai/evidence_room.jpg" opacity={0.44} redWash={0.34} />
      <div
        style={{
          position: "absolute",
          left: 130,
          right: 130,
          top: 900,
          bottom: 880,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Cutout Defense Minister Bratislav Gasic */}
        <div
          style={{
            position: "relative",
            width: 1840,
            height: 1120,
            background: V13_RED,
            border: "5px solid #FFFFFF",
            borderRadius: 34,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            opacity: pop,
          }}
        >
          <Img
            src={staticFile("images/video13/cutouts/gasic_portrait.png")}
            style={{ height: 960, width: "auto" }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 26,
              padding: "14px 44px",
              background: "#09090D",
              border: "4px solid #FFFFFF",
              borderRadius: 16,
              fontFamily: JAKARTA_FONT,
              fontSize: 58,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            DEFENSE MINISTER BRATISLAV GAŠIĆ
          </div>
        </div>

        <div
          style={{
            position: "relative",
            width: 1840,
            height: 760,
            padding: "54px 56px",
            background: "rgba(9,9,13,0.95)",
            border: `5px solid ${V13_RED}`,
            borderRadius: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 34,
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FECDD3" }}>MINISTRY OF DEFENSE</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, lineHeight: 1.02, color: "#FFFFFF" }}>
            Refused to rule out{" "}
            <span style={{ color: V13_RED_BRIGHT }}>sabotage</span>
          </div>
          <div style={{ position: "absolute", right: 48, top: -64 }}>
            <Video13Stamp text="RED FLAGS" delay={108} tiltDeg={-5} fontSize={78} />
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.34} />
    </AbsoluteFill>
  );
};

export const S11ZastavaTervoSecondFire: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/plates/zastava_ntv.jpg" opacity={0.42} redWash={0.32} />
      <div
        style={{
          position: "absolute",
          left: 130,
          right: 130,
          top: 900,
          bottom: 880,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* User artifact video3 (9:16): aerial smoke pouring out of military vehicle industrial complex */}
        <Video13ClipCard
          src="videos/video-13/clips/artifact_vid3.mp4"
          tag="HOURS LATER • SECOND FIRE"
          caption="ZASTAVA TERVO MILITARY VEHICLE PLANT HIT"
          loopFrames={150}
          width={1840}
          height={1080}
        />

        {/* Real Zastava NTV Serbian military armored vehicle photo + card */}
        <div style={{ width: 1840, height: 800, display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 36 }}>
          <div style={{ borderRadius: 30, overflow: "hidden", border: "5px solid #FFFFFF" }}>
            <Img
              src={staticFile("images/video13/plates/zastava_ntv.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${interpolate(frame, [0, 164], [1.0, 1.09], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
              }}
            />
          </div>

          <div
            style={{
              padding: "48px 44px",
              background: V13_RED,
              border: "5px solid #FFFFFF",
              borderRadius: 30,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFE4E6" }}>SECOND PLANT ABLAZE</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 96, fontWeight: 900, lineHeight: 0.94, color: "#FFFFFF" }}>
              ZASTAVA TERVO
            </div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFFFFF" }}>ARMORED VEHICLE PLANT</div>
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.36} />
    </AbsoluteFill>
  );
};
