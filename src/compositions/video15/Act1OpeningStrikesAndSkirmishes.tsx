import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Clock, Crosshair, FileX2, Plane, Swords } from "lucide-react";
import { SPRING_BOUNCY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  AiMediaBadge,
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  FullScreenDurandConflictMap,
  V15_BLACK,
  V15_PAPER,
  V15_RED,
  V15_RED_BRIGHT,
  Video15ClipCard,
  useCameraShake,
} from "./Video15Visuals";

/**
 * S1a (0..186f): `start.mp4` (300f native -> plays straight ONCE, NO loop!) + 1 bold crisp title block.
 */
export const S1aStartJetStrikes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: Math.max(0, frame - 4), fps, config: SPRING_BOUNCY });
  const zoom = interpolate(frame, [0, 186], [1.02, 1.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -40, transform: `scale(${zoom})` }}>
        <OffthreadVideo
          src={staticFile("videos/video-15/artifacts/start.mp4")}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.86)" }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.84) 0%, rgba(7,7,9,0.12) 28%, rgba(7,7,9,0.88) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.38} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 920,
          opacity: enter,
          transform: `scale(${interpolate(enter, [0, 1], [1.08, 1])})`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "16px 34px",
            borderRadius: 16,
            background: V15_RED,
            border: "5px solid #FFFFFF",
          }}
        >
          <Plane size={46} color="#FFFFFF" strokeWidth={2.8} />
          <span style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFFFFF", letterSpacing: 2 }}>
            DEC 08 • CROSS-BORDER AIRSTRIKES
          </span>
        </div>

        <div
          style={{
            fontFamily: JAKARTA_FONT,
            fontSize: 152,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 0.94,
            marginTop: 22,
            textShadow: "0 18px 50px rgba(0,0,0,0.95)",
          }}
        >
          PAKISTANI JETS STRIKE AFGHANISTAN
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S1b (180..341f): Large `video1.mp4` frame (300f native -> NO loop) + 2 chunky solid square cards side by side.
 */
export const S1bDronesIntelligence: React.FC = () => {
  const frame = useCurrentFrame();
  const hours = Math.round(interpolate(frame, [6, 48], [1, 24], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video15/ai/durand_peaks_network.jpg" opacity={0.44} redWash={0.36} />
      <FastNoirAtmosphere alarmPulse={0.5} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 980,
          bottom: 900,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 36,
        }}
      >
        <Video15ClipCard
          src="videos/video-15/artifacts/video1.mp4"
          tag="CROSS-BORDER RETALIATION"
          caption="DRONES HIT PAKISTANI INTEL BASE"
          width={1940}
          height={1020}
          aiBadge
        />

        <div style={{ display: "flex", gap: 36 }}>
          <div style={{ flex: 1, height: 600, background: V15_RED, border: "6px solid #FFFFFF", borderRadius: 34, padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Clock size={74} color="#FFFFFF" />
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 164, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.9 }}>
              {hours}H
            </div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE8E8" }}>RESPONSE TIME</div>
          </div>

          <div style={{ flex: 1, height: 600, background: "#0F1016", border: "6px solid #FFC43D", borderRadius: 34, padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Crosshair size={74} color="#FFC43D" />
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 82, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.98 }}>
              INTEL FACILITY
            </div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFC43D" }}>DIRECT STRIKE</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S2a (335..454f): Map #1 of 2 — Full-Screen Esri Satellite Durand Line Map + 1 giant floating counter pill.
 */
export const S2aBorder100Skirmishes: React.FC = () => {
  const frame = useCurrentFrame();
  const count = Math.round(interpolate(frame, [10, 74], [14, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill style={{ background: "#0A141E", overflow: "hidden" }}>
      <FullScreenDurandConflictMap />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 900,
          background: "#0D0E14",
          border: `6px solid ${V15_RED}`,
          borderRadius: 34,
          padding: "42px 52px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 28px 80px rgba(0,0,0,0.75)",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: V15_RED_BRIGHT }}>
            <Swords size={46} /> DURAND LINE FRONTIER
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 146, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
            {count}+ SKIRMISHES
          </div>
        </div>
        <div style={{ padding: "22px 36px", background: V15_RED, borderRadius: 20, border: "4px solid #FFFFFF", fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFFFFF" }}>
          ACTIVE WAR
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S2b (448..574f): Cream Paper — 2 massive stacked solid cards (FEB 21, 2026 -> UNDECLARED CONFLICT).
 */
export const S2bFeb21UndeclaredConflict: React.FC = () => {
  const shake = useCameraShake(22, 10, 22);

  return (
    <AbsoluteFill style={{ background: V15_PAPER, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -20,
          transform: `translate3d(${shake.x}px, ${shake.y}px, 0)`,
          backgroundImage:
            "linear-gradient(rgba(10,10,14,0.06) 2px, transparent 2px), linear-gradient(90deg, rgba(10,10,14,0.06) 2px, transparent 2px)",
          backgroundSize: "90px 90px",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1020,
          bottom: 920,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 44,
        }}
      >
        <div style={{ background: "#FFFFFF", border: "8px solid #09090D", borderRadius: 36, padding: "74px 60px", boxShadow: "0 28px 75px rgba(0,0,0,0.16)" }}>
          <div style={{ fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: V15_RED, letterSpacing: 3 }}>
            OUTBREAK DATE
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 186, fontWeight: 900, color: "#09090D", lineHeight: 0.9, marginTop: 14 }}>
            FEB 21, 2026
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 64, fontWeight: 900, color: "#2D2D35", marginTop: 18 }}>
            OPEN BORDER HOSTILITIES
          </div>
        </div>

        <div style={{ background: V15_RED, border: "8px solid #09090D", borderRadius: 36, padding: "64px 60px", boxShadow: "0 28px 75px rgba(0,0,0,0.22)" }}>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 116, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96 }}>
            UNDECLARED CONFLICT
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFE8E8", marginTop: 16 }}>
            OVER 100 ENGAGEMENTS SINCE FEBRUARY
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S3 (568..690f): Screenshot #2 Fix — ONLY 2 big square solid cards (`940x860` each!) centered over `ai_vid1.mp4` (`180f` native, NO loop).
 */
export const S3ChinaTrucesCollapsed: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const snap = spring({ frame: Math.max(0, frame - 14), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30 }}>
        <OffthreadVideo
          src={staticFile("videos/video-15/ai_clips/ai_vid1.mp4")}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.76)" }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.18) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.44} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1120,
          bottom: 920,
          display: "flex",
          alignItems: "center",
          gap: 40,
          transform: `scale(${interpolate(snap, [0, 1], [0.92, 1])})`,
          opacity: snap,
        }}
      >
        <div
          style={{
            flex: 1,
            height: 940,
            background: "#0D0E14",
            border: "6px solid #FFFFFF",
            borderRadius: 36,
            padding: "56px 48px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <FileX2 size={108} color="#FFC43D" />
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 118, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
            TWO TRUCES
          </div>
          <div style={{ padding: "18px 28px", borderRadius: 16, background: V15_RED, alignSelf: "flex-start", fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFFFFF" }}>
            BROKEN
          </div>
        </div>

        <div
          style={{
            flex: 1,
            height: 940,
            background: V15_RED,
            border: "6px solid #FFFFFF",
            borderRadius: 36,
            padding: "56px 48px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <FileX2 size={108} color="#FFFFFF" />
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
            CHINA-LED TALKS
          </div>
          <div style={{ padding: "18px 28px", borderRadius: 16, background: "#09090D", alignSelf: "flex-start", fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFC43D" }}>
            COLLAPSED
          </div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};
