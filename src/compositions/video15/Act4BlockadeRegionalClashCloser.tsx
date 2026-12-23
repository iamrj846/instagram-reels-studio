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
import { AlertTriangle, Ban, Crosshair, Radiation } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  AiMediaBadge,
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  FullScreenRegionalEscalationMap,
  V15_BLACK,
  V15_RED,
  V15_RED_BRIGHT,
  Video15ClipCard,
  useCameraShake,
} from "./Video15Visuals";

/**
 * S10a (2346..2462f): Large real `torkham_border.jpg` (`1880x960`) + solid crimson blockade verdict (`1880x580`).
 */
export const S10aLandlockedBlockade: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: Math.max(0, frame - 10), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video15/artifacts/artifact_img5.jpg" opacity={0.5} redWash={0.36} />
      <FastNoirAtmosphere alarmPulse={0.54} />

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
        <div style={{ width: 1940, height: 1020, borderRadius: 34, overflow: "hidden", border: "6px solid #FFFFFF", position: "relative" }}>
          <Img src={staticFile("images/video15/public/torkham_border.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 48%, rgba(7,7,9,0.88) 100%)" }} />
          <div style={{ position: "absolute", top: 28, left: 28, padding: "12px 28px", background: V15_RED, border: "3px solid #FFFFFF", borderRadius: 12, fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FFFFFF" }}>
            TORKHAM TRADE PASS
          </div>
          <div style={{ position: "absolute", left: 46, right: 46, bottom: 36, fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96 }}>
            LANDLOCKED LIFELINE AT RISK
          </div>
        </div>

        <div
          style={{
            background: V15_RED,
            border: "6px solid #FFFFFF",
            borderRadius: 34,
            padding: "52px 54px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transform: `scale(${interpolate(slam, [0, 1], [1.06, 1])})`,
            opacity: slam,
          }}
        >
          <div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE8E8" }}>ESCALATION THREAT</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 104, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96, marginTop: 8 }}>
              TOTAL BORDER BLOCKADE
            </div>
          </div>
          <Ban size={118} color="#FFFFFF" strokeWidth={2.8} />
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S10b (2456..2602f): `ai_vid4.mp4` (`180f` native -> NO loop) + 2 giant solid square monoliths (`REFUGEE SURGE` vs `NUCLEAR-CAPABLE PAKISTAN`).
 */
export const S10bRefugeeAndNuclearPakistan: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = useCameraShake(22, 10, 26);

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -40, transform: `translate3d(${shake.x}px, ${shake.y}px, 0) scale(${interpolate(frame, [0, 146], [1.02, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}>
        <OffthreadVideo
          src={staticFile("videos/video-15/ai_clips/ai_vid4.mp4")}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.18) brightness(0.76)" }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.2) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.62} />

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
        }}
      >
        <div
          style={{
            flex: 1,
            height: 980,
            background: "#0D0E14",
            border: "6px solid #FFC43D",
            borderRadius: 36,
            padding: "56px 46px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <AlertTriangle size={104} color="#FFC43D" />
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 102, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
            REFUGEE SURGE
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFC43D" }}>MULTI-FRONT UNREST</div>
        </div>

        <div
          style={{
            flex: 1,
            height: 980,
            background: V15_RED,
            border: "6px solid #FFFFFF",
            borderRadius: 36,
            padding: "56px 46px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <Radiation size={104} color="#FFFFFF" />
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 94, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
            NUCLEAR PAKISTAN
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFE8E8" }}>DESTABILIZATION RISK</div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S10c (2596..2732f): Map #2 of 2 — Full-Screen Satellite Regional Escalation Map + `video4.mp4` (`150f` native -> NO loop).
 */
export const S10cRegionalClashBroadcast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ background: "#0A141E", overflow: "hidden" }}>
      <FullScreenRegionalEscalationMap />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 900,
          transform: `translateY(${interpolate(pop, [0, 1], [60, 0])}px)`,
          opacity: pop,
        }}
      >
        <Video15ClipCard
          src="videos/video-15/artifacts/video4.mp4"
          tag="CHINA • IRAN • U.S."
          caption="WIDER REGIONAL CLASH"
          width={1940}
          height={860}
          startFrom={0}
          playbackRate={0.95}
          aiBadge
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * S11 (2726..2830f): Screenshot #4 Fix — Dual monumental square blocks filling center (`2006 STRATEGY` vs `2026 OWN SOIL`).
 */
export const S11TwentyYearStrategy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ background: V15_RED, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video15/public/islamabad_skyline.jpg" opacity={0.34} redWash={0.55} />
      <FastNoirAtmosphere alarmPulse={0.62} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1100,
          bottom: 900,
          display: "flex",
          alignItems: "center",
          gap: 40,
          opacity: slam,
          transform: `scale(${interpolate(slam, [0, 1], [0.92, 1])})`,
        }}
      >
        <div
          style={{
            flex: 1,
            height: 1080,
            background: "#0D0E14",
            border: "7px solid #FFFFFF",
            borderRadius: 36,
            padding: "56px 46px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFC43D" }}>20-YEAR DOCTRINE</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 102, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
            PROXY STRATEGY
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "rgba(255,255,255,0.72)" }}>2006 – 2026</div>
        </div>

        <div
          style={{
            flex: 1,
            height: 1080,
            background: "#F6F2E8",
            border: "7px solid #09090D",
            borderRadius: 36,
            padding: "56px 46px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: V15_RED }}>BLOWBACK TODAY</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 96, fontWeight: 900, color: "#09090D", lineHeight: 0.94 }}>
            DRONE STRIKES ON OWN SOIL
          </div>
          <div style={{ height: 14, width: 220, background: V15_RED, borderRadius: 7 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S12 (2824..2906f): Uses trimmed `video4_from3s.mp4` (`60f` played slowly at `0.72x` across `82f` with ZERO looping!) full-bleed.
 */
export const S12WhoIsInControlCloser: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ background: V15_RED, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30 }}>
        <OffthreadVideo
          src={staticFile("videos/video-15/artifacts/video4_from3s.mp4")}
          playbackRate={0.72}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.2) saturate(0.75) brightness(0.64)" }}
        />
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, rgba(220,20,36,0.45) 0%, rgba(7,7,9,0.88) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.65} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1080,
          bottom: 900,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
          transform: `scale(${interpolate(slam, [0, 1], [1.14, 1])})`,
          opacity: slam,
        }}
      >
        <Crosshair size={146} color="#FFFFFF" strokeWidth={2.5} style={{ transform: `rotate(${frame * 1.8}deg)` }} />
        <div
          style={{
            background: "#0D0E14",
            border: "7px solid #FFFFFF",
            borderRadius: 36,
            padding: "64px 56px",
            textAlign: "center",
            boxShadow: "0 30px 90px rgba(0,0,0,0.8)",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: V15_RED_BRIGHT, letterSpacing: 3 }}>
            DURAND LINE CRISIS • 2026
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 132, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94, marginTop: 14 }}>
            WHO IS REALLY IN CONTROL?
          </div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};
