import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Flame, HeartPulse, ShieldAlert } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { useCameraShake } from "../video9/Video9Visuals";
import {
  Europe700KmSeismicMap,
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  FullScreenSerbiaMap,
  V13_PAPER,
  V13_RED,
  V13_RED_BRIGHT,
  Video13Stamp,
} from "./Video13Visuals";

export const S1BlastHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shake = useCameraShake(24, 9, 26);
  const pop = spring({ frame: Math.max(0, frame - 4), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg)` }}>
      {/* Artifact video1: factory lights -> catastrophic fireball eruption */}
      <AbsoluteFill style={{ background: "#070709" }}>
        <OffthreadVideo
          src={staticFile("videos/video-13/clips/artifact_vid1.mp4")}
          startFrom={54}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85, filter: "contrast(1.12)" }}
        />
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, rgba(7,7,9,0.85) 0%, rgba(7,7,9,0.12) 28%, rgba(7,7,9,0.2) 66%, rgba(7,7,9,0.9) 100%)",
          }}
        />
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          left: 130,
          right: 130,
          bottom: 880,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 36,
          opacity: pop,
          transform: `translateY(${interpolate(pop, [0, 1], [35, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
        }}
      >
        <div
          style={{
            padding: "46px 40px",
            background: "rgba(9,9,13,0.94)",
            border: `5px solid ${V13_RED}`,
            borderRadius: 30,
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FECDD3" }}>SATURDAY • DEC 12</div>
          <div style={{ marginTop: 8, fontFamily: JAKARTA_FONT, fontSize: 136, fontWeight: 900, lineHeight: 0.9, color: "#FFFFFF" }}>
            3:40 <span style={{ fontSize: 64, color: V13_RED }}>AM</span>
          </div>
        </div>

        <div
          style={{
            padding: "46px 40px",
            background: V13_RED,
            border: "5px solid #FFFFFF",
            borderRadius: 30,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFFFFF" }}>HIGH-EXPLOSIVES PLANT</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 102, fontWeight: 900, lineHeight: 0.92, color: "#FFFFFF" }}>LEVELED</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: "50%", top: 1560, transform: "translateX(-50%)" }}>
        <Video13Stamp text="CATASTROPHIC BLAST" delay={56} tiltDeg={-5} fontSize={78} />
      </div>

      <FastNoirAtmosphere alarmPulse={0.45} />
    </AbsoluteFill>
  );
};

export const S2BelgradeMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/plates/belgrade_aerial.jpg" opacity={0.34} redWash={0.3} />
      <FullScreenSerbiaMap />

      <div
        style={{
          position: "absolute",
          left: 130,
          right: 130,
          bottom: 880,
          display: "grid",
          gridTemplateColumns: "0.78fr 1.22fr",
          gap: 36,
          opacity: cardIn,
        }}
      >
        <div style={{ height: 480, borderRadius: 28, overflow: "hidden", border: "4px solid #FFFFFF" }}>
          <Img
            src={staticFile("images/video13/plates/belgrade_aerial.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div
          style={{
            padding: "48px 46px",
            background: "rgba(9,9,13,0.94)",
            border: `5px solid ${V13_RED}`,
            borderRadius: 28,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3" }}>SERBIA’S CAPITAL</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 122, fontWeight: 900, lineHeight: 0.92, color: "#FFFFFF" }}>
            BELGRADE
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: V13_RED_BRIGHT }}>OUTSKIRTS • BARIČ SITE</div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.32} />
    </AbsoluteFill>
  );
};

export const S3Seismograph28: React.FC = () => {
  const frame = useCurrentFrame();
  const mag = interpolate(frame, [6, 52], [0.4, 2.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const km = Math.round(interpolate(frame, [28, 92], [100, 700], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/plates/artifact_img1.jpg" opacity={0.48} redWash={0.34} />
      <div style={{ opacity: 0.72 }}>
        <Europe700KmSeismicMap />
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
          justifyContent: "space-between",
        }}
      >
        {/* User artifact image1: night factory fire + seismic wave monitor */}
        <div style={{ width: 1840, height: 1080, borderRadius: 30, overflow: "hidden", border: "5px solid #FFFFFF", position: "relative" }}>
          <Img
            src={staticFile("images/video13/plates/artifact_img1.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 88%",
              transform: `scale(${interpolate(frame, [0, 160], [1.0, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 24,
              left: 26,
              padding: "10px 26px",
              background: V13_RED,
              borderRadius: 12,
              fontFamily: MONO_FONT,
              fontSize: 38,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            SEISMOGRAPH TRACE
          </div>
        </div>

        <div style={{ width: 1840, height: 780, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36 }}>
          <div
            style={{
              padding: "48px 42px",
              background: V13_RED,
              border: "5px solid #FFFFFF",
              borderRadius: 30,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFFFFF" }}>DETONATION QUAKE</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 196, fontWeight: 900, lineHeight: 0.88, color: "#FFFFFF" }}>
              {mag.toFixed(1)}
            </div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE4E6" }}>MAGNITUDE TRIGGERED</div>
          </div>

          <div
            style={{
              padding: "48px 42px",
              background: "rgba(9,9,13,0.95)",
              border: `5px solid ${V13_RED}`,
              borderRadius: 30,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3" }}>RECORDED RADIUS</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 176, fontWeight: 900, lineHeight: 0.88, color: "#FFFFFF" }}>
              {km}<span style={{ fontSize: 72, color: V13_RED }}> KM</span>
            </div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#E4E4E7" }}>OVER 700 KM AWAY</div>
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.38} />
    </AbsoluteFill>
  );
};

export const S4aDead11: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dead = Math.round(interpolate(frame, [10, 48], [0, 11], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const pop = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/plates/artifact_img3.jpg" opacity={0.48} redWash={0.34} />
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
            padding: "64px 56px",
            background: "rgba(9,9,13,0.94)",
            border: `6px solid ${V13_RED}`,
            borderRadius: 36,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 44,
            opacity: pop,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: MONO_FONT, fontSize: 48, fontWeight: 900, color: "#FECDD3", letterSpacing: 2.5 }}>
              CONFIRMED DEATH TOLL
            </span>
            <Flame size={88} color={V13_RED_BRIGHT} />
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 340, fontWeight: 900, lineHeight: 0.85, color: "#FFFFFF" }}>
            {dead}<span style={{ color: V13_RED }}>+</span>
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, color: "#FFFFFF" }}>
            AT LEAST 11 KILLED
          </div>
        </div>

        <div
          style={{
            width: 1840,
            height: 740,
            padding: "54px 56px",
            background: V13_RED,
            border: "5px solid #FFFFFF",
            borderRadius: 32,
            display: "flex",
            alignItems: "center",
            gap: 44,
          }}
        >
          <div
            style={{
              width: 220,
              height: 220,
              borderRadius: "50%",
              background: "#09090D",
              border: "5px solid #FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <ShieldAlert size={112} color="#FFFFFF" />
          </div>
          <div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE4E6" }}>AMONG THE FALLEN</div>
            <div style={{ marginTop: 12, fontFamily: JAKARTA_FONT, fontSize: 86, fontWeight: 900, lineHeight: 1.04, color: "#FFFFFF" }}>
              First-Responder Firefighter Killed
            </div>
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.35} />
    </AbsoluteFill>
  );
};

export const S4bInjured1772: React.FC = () => {
  const frame = useCurrentFrame();
  const injured = Math.round(interpolate(frame, [8, 62], [120, 1772], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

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
        <div
          style={{
            width: 1840,
            height: 1120,
            padding: "64px 56px",
            background: "rgba(9,9,13,0.95)",
            border: "5px solid #FFFFFF",
            borderRadius: 36,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: "#FECDD3", letterSpacing: 2.5 }}>
              MASS CASUALTY TOLL
            </span>
            <HeartPulse size={84} color={V13_RED_BRIGHT} />
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 280, fontWeight: 900, lineHeight: 0.86, color: "#FFFFFF" }}>
            {injured.toLocaleString()}
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 92, fontWeight: 900, color: V13_RED_BRIGHT }}>
            PEOPLE INJURED
          </div>
        </div>

        <div
          style={{
            width: 1840,
            height: 740,
            borderRadius: 32,
            overflow: "hidden",
            border: "5px solid #FFFFFF",
            position: "relative",
          }}
        >
          <Img
            src={staticFile("images/video13/plates/artifact_img2.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${interpolate(frame, [0, 114], [1.0, 1.09], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(7,7,9,0.88) 100%)",
            }}
          />
          <div style={{ position: "absolute", left: 44, bottom: 34, fontFamily: JAKARTA_FONT, fontSize: 72, fontWeight: 900, color: V13_PAPER }}>
            EMERGENCY CREWS OVERWHELMED
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.3} />
    </AbsoluteFill>
  );
};
