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
import { Crosshair, ShieldAlert } from "lucide-react";
import { SPRING_BOUNCY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalGlobe3D, useCameraShake } from "../video9/Video9Visuals";
import {
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  V13_PAPER,
  V13_RED,
  V13_RED_BRIGHT,
  Video13ClipCard,
  Video13Stamp,
} from "./Video13Visuals";

export const S12MoscowUkraineAmmo: React.FC = () => {
  const frame = useCurrentFrame();
  const globeLon = interpolate(frame, [0, 152], [-26, -34], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arcProg = interpolate(frame, [10, 95], [0.05, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/ai/artillery_crates.jpg" opacity={0.44} redWash={0.32} />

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
        {/* Top split: Kremlin clock video + Belgrade->Kyiv Globe arc */}
        <div style={{ width: 1840, height: 1080, display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 32 }}>
          <Video13ClipCard
            src="videos/video-13/clips/kremlin_clock.mp4"
            tag="MOSCOW • KREMLIN"
            loopFrames={140}
            width={870}
            height={1080}
          />

          <div
            style={{
              background: "rgba(9,9,13,0.92)",
              border: `5px solid ${V13_RED}`,
              borderRadius: 30,
              overflow: "hidden",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <TacticalGlobe3D
              size={1040}
              rotateLon={globeLon}
              rotateLat={-44}
              highlightSet={new Set(["688", "804", "643"])}
              arcs={[{ from: [20.45, 44.78], to: [30.52, 50.45], progress: arcProg, label: "AMMO FLOW" }]}
              pins={[
                { coords: [20.45, 44.78], label: "BELGRADE", active: true },
                { coords: [37.62, 55.75], label: "MOSCOW", active: true },
              ]}
            />
          </div>
        </div>

        <div
          style={{
            width: 1840,
            height: 780,
            padding: "48px 54px",
            background: "rgba(9,9,13,0.94)",
            border: "5px solid #FFFFFF",
            borderRadius: 32,
            display: "flex",
            alignItems: "center",
            gap: 44,
          }}
        >
          <Img
            src={staticFile("images/video13/ai/artillery_crates.jpg")}
            style={{ width: 420, height: 580, objectFit: "cover", borderRadius: 22, border: `4px solid ${V13_RED}` }}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FECDD3" }}>GEOPOLITICAL FLASHPOINT</div>
            <div style={{ marginTop: 14, fontFamily: JAKARTA_FONT, fontSize: 78, fontWeight: 900, lineHeight: 1.04, color: "#FFFFFF" }}>
              Moscow Criticized Serbia Ammo Reaching Ukraine
            </div>
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.34} />
    </AbsoluteFill>
  );
};

export const S13aCaretakerGov: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/plates/artifact_img5.jpg" opacity={0.56} redWash={0.3} />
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
        {/* User artifact image5: Belgrade Parliament perimeter in dusk rain */}
        <div style={{ width: 1840, height: 1180, borderRadius: 32, overflow: "hidden", border: "5px solid #FFFFFF" }}>
          <Img
            src={staticFile("images/video13/plates/artifact_img5.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${interpolate(frame, [0, 100], [1.0, 1.09], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
            }}
          />
        </div>

        <div
          style={{
            width: 1840,
            height: 700,
            padding: "52px 54px",
            background: "rgba(9,9,13,0.95)",
            border: `5px solid ${V13_RED}`,
            borderRadius: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3" }}>POLITICAL TIMING</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 96, fontWeight: 900, lineHeight: 0.96, color: "#FFFFFF" }}>
            STRUCK UNDER CARETAKER GOVT
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.3} />
    </AbsoluteFill>
  );
};

export const S13bDec27Election: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/ai/election_crisis.jpg" opacity={0.58} redWash={0.32} />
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
        <div style={{ width: 1840, height: 1140, borderRadius: 32, overflow: "hidden", border: "5px solid #FFFFFF", position: "relative" }}>
          <Img
            src={staticFile("images/video13/ai/election_crisis.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${interpolate(frame, [0, 102], [1.0, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
            }}
          />
          <div style={{ position: "absolute", right: 44, top: 44 }}>
            <Video13Stamp text="2 WEEKS AWAY" delay={14} tiltDeg={-4} fontSize={70} />
          </div>
        </div>

        <div
          style={{
            width: 1840,
            height: 740,
            padding: "52px 54px",
            background: V13_RED,
            border: "5px solid #FFFFFF",
            borderRadius: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE4E6" }}>SERBIA PRESIDENTIAL ELECTION</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 152, fontWeight: 900, lineHeight: 0.9, color: "#FFFFFF" }}>
            DEC 27
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFFFFF" }}>HIGH-STAKES NATIONAL VOTE</div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.34} />
    </AbsoluteFill>
  );
};

export const S14History1996And2006: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eras = [
    { yr: "1996", sub: "FATAL BLAST", bg: "rgba(18,18,24,0.95)", delay: 6 },
    { yr: "2006", sub: "FATAL BLAST", bg: "rgba(18,18,24,0.95)", delay: 32 },
    { yr: "2026", sub: "11 DEAD • 1,772 HURT", bg: V13_RED, delay: 58 },
  ];

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/plates/belgrade_aerial.jpg" opacity={0.44} redWash={0.34} />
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
        <div
          style={{
            width: 1840,
            height: 620,
            padding: "48px 54px",
            background: "rgba(9,9,13,0.94)",
            border: "5px solid #FFFFFF",
            borderRadius: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3" }}>PRVA ISKRA SAFETY RECORD</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 94, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.98 }}>
            PRIOR FATAL ACCIDENTS ON RECORD
          </div>
        </div>

        <div style={{ width: 1840, height: 1240, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 36 }}>
          {eras.map((e) => {
            const p = spring({ frame: Math.max(0, frame - e.delay), fps, config: SPRING_BOUNCY });
            return (
              <div
                key={e.yr}
                style={{
                  padding: "56px 34px",
                  background: e.bg,
                  border: "5px solid #FFFFFF",
                  borderRadius: 32,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  alignItems: "center",
                  textAlign: "center",
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [45, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
                }}
              >
                <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FECDD3" }}>PRVA ISKRA</div>
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 162, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.9 }}>
                  {e.yr}
                </div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFFFFF" }}>{e.sub}</div>
              </div>
            );
          })}
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.3} />
    </AbsoluteFill>
  );
};

export const S15CoordinatedStrikeProbe: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = useCameraShake(44, 6, 18);
  const spin = interpolate(frame, [0, 112], [0, 120], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg)` }}>
      <FastCrimsonBackdrop src="images/video13/ai/evidence_room.jpg" opacity={0.54} redWash={0.36} />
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
        <div
          style={{
            width: 1840,
            height: 1120,
            padding: "56px",
            background: "rgba(9,9,13,0.92)",
            border: `5px solid ${V13_RED}`,
            borderRadius: 34,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FECDD3", letterSpacing: 2.5 }}>
            ACTIVE COUNTER-TERROR PROBE
          </div>
          <Crosshair size={340} color={V13_RED_BRIGHT} strokeWidth={2.2} style={{ transform: `rotate(${spin}deg)` }} />
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, textAlign: "center", color: "#FFFFFF", lineHeight: 0.96 }}>
            PROBING COORDINATED STRIKE
          </div>
        </div>

        <div style={{ width: 1840, height: 740, display: "flex", alignItems: "center", justifyContent: "center", background: V13_PAPER, borderRadius: 32, border: "5px solid #09090D" }}>
          <Video13Stamp text="COORDINATED STRIKE?" delay={20} tiltDeg={-4} fontSize={88} />
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.38} />
    </AbsoluteFill>
  );
};

export const S16TwoPlantsOneMorning: React.FC = () => {
  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/plates/artifact_img1.jpg" opacity={0.44} redWash={0.34} />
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
        {/* Twin live burning defense plant videos side-by-side */}
        <div style={{ width: 1840, height: 1120, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          <Video13ClipCard
            src="videos/video-13/clips/artifact_vid1.mp4"
            tag="01 • PRVA ISKRA"
            startFrom={84}
            loopFrames={120}
            width={904}
            height={1120}
          />
          <Video13ClipCard
            src="videos/video-13/clips/artifact_vid3.mp4"
            tag="02 • ZASTAVA TERVO"
            startFrom={24}
            loopFrames={120}
            width={904}
            height={1120}
          />
        </div>

        <div
          style={{
            width: 1840,
            height: 760,
            padding: "52px 54px",
            background: V13_RED,
            border: "5px solid #FFFFFF",
            borderRadius: 34,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFE4E6" }}>SAME MORNING • BEFORE ELECTION</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 122, fontWeight: 900, lineHeight: 0.94, color: "#FFFFFF" }}>
            2 DEFENSE PLANTS HIT
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.36} />
    </AbsoluteFill>
  );
};

export const S17AccidentOrSabotageCloser: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.03 * Math.sin(frame * 0.3);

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
          top: 920,
          bottom: 880,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            width: 1840,
            height: 1120,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 40,
          }}
        >
          <div
            style={{
              padding: "58px 44px",
              background: "rgba(9,9,13,0.95)",
              border: "5px solid #FFFFFF",
              borderRadius: 34,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3" }}>THEORY 01</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, lineHeight: 0.96, color: "#FFFFFF" }}>
              TRAGIC ACCIDENT
            </div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#E4E4E7" }}>1996 & 2006 HISTORY</div>
          </div>

          <div
            style={{
              padding: "58px 44px",
              background: V13_PAPER,
              border: "6px solid #09090D",
              borderRadius: 34,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform: `scale(${pulse})`,
            }}
          >
            <ShieldAlert size={96} color={V13_RED} />
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, lineHeight: 0.96, color: "#09090D" }}>
              DELIBERATE SABOTAGE
            </div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: V13_RED }}>2 PLANTS • PRE-ELECTION</div>
          </div>
        </div>

        <div
          style={{
            width: 1840,
            height: 700,
            padding: "48px 54px",
            background: "rgba(9,9,13,0.95)",
            border: "5px solid #FFFFFF",
            borderRadius: 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.0 }}>
            WHAT DO YOU THINK HAPPENED?
          </div>
          <Video13Stamp text="COMMENT" delay={14} tiltDeg={-4} fontSize={72} />
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.34} />
    </AbsoluteFill>
  );
};
