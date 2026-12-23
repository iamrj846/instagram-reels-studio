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
import { Flame, Ship } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  AiMediaBadge,
  CenterMediaHeader,
  FastNoirAtmosphere,
  SquareNewsClipping16,
  StudioGridBackdrop,
  V16_BLACK,
  V16_RED,
} from "./Video16Visuals";

/**
 * S1a (0..136f): EXACT ORDER #0 `start.mp4` (`150f` native -> NO loop!)
 * Full-bleed night patrol opening with bold floating CENTER kinetic hook type (ZERO elongated bottom box!).
 */
export const S1aStartHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 136], [1.02, 1.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const slam = spring({ frame: Math.max(0, frame - 4), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ background: V16_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30, transform: `scale(${zoom})` }}>
        <OffthreadVideo
          src={staticFile("videos/video-16/artifacts/start.mp4")}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.14) brightness(0.84)" }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(7,7,9,0.82) 0%, rgba(7,7,9,0.18) 32%, rgba(7,7,9,0.42) 55%, rgba(7,7,9,0.78) 100%)",
          }}
        />
      </div>
      <FastNoirAtmosphere alarmPulse={0.38} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1220,
          bottom: 1020,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          textAlign: "center",
          transform: `scale(${interpolate(slam, [0, 1], [1.14, 1])})`,
          opacity: slam,
        }}
      >
        <div
          style={{
            padding: "14px 40px",
            borderRadius: 14,
            background: "#09090D",
            border: "4px solid #FFC43D",
            fontFamily: MONO_FONT,
            fontSize: 42,
            fontWeight: 900,
            color: "#FFC43D",
            letterSpacing: 3,
          }}
        >
          48 HOURS • HORMUZ
        </div>
        <div
          style={{
            fontFamily: JAKARTA_FONT,
            fontSize: 190,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 0.88,
            letterSpacing: -5,
            textShadow: "0 18px 46px rgba(0,0,0,0.95)",
          }}
        >
          10 OIL
          <br />
          TANKERS
        </div>
        <div
          style={{
            padding: "18px 54px",
            borderRadius: 18,
            background: V16_RED,
            border: "6px solid #FFFFFF",
            fontFamily: JAKARTA_FONT,
            fontSize: 88,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1,
            boxShadow: "0 20px 60px rgba(0,0,0,0.65)",
          }}
        >
          HIT MINES?
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S1b (130..261f): SOLID BLACK STUDIO GRID — Centered framed `mine_ocean.jpg` + chunky square-proportioned denial block!
 */
export const S1bUsCallsLie: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_SNAPPY });
  const stamp = spring({ frame: Math.max(0, frame - 14), fps, config: SPRING_BOUNCY });
  const zoom = interpolate(frame, [0, 131], [1.0, 1.09], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioGridBackdrop variant="black" />

      <div
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          top: 1080,
          bottom: 980,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          opacity: pop,
        }}
      >
        <div style={{ width: "100%" }}>
          <CenterMediaHeader leftLabel="SEA MINE CLAIM" tagLabel="DISPUTED" />
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 1120,
              borderRadius: 34,
              overflow: "hidden",
              border: "7px solid #FFFFFF",
              boxShadow: "0 30px 80px rgba(0,0,0,0.78)",
            }}
          >
            <Img
              src={staticFile("images/video16/artifacts/mine_ocean.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 62%",
                filter: "contrast(1.16) brightness(0.92)",
                transform: `scale(${zoom})`,
              }}
            />
            <AiMediaBadge inline />
          </div>
        </div>

        <div
          style={{
            width: "100%",
            background: V16_RED,
            border: "7px solid #FFFFFF",
            borderRadius: 34,
            padding: "46px 56px",
            textAlign: "center",
            boxShadow: "0 26px 70px rgba(0,0,0,0.72)",
            transform: `scale(${interpolate(stamp, [0, 1], [1.08, 1])})`,
            opacity: stamp,
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFE8E8", letterSpacing: 3 }}>
            U.S. MILITARY RESPONSE
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96, marginTop: 14 }}>
            “EVERY BLAST
            <br />
            IS A LIE”
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S2a (255..386f): News Clipping #1 of 2 — Tall SQUARE editorial clipping dead-center!
 */
export const S2aDec13Clip: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 131], [1.02, 1.09], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: V16_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30, transform: `scale(${zoom})` }}>
        <Img
          src={staticFile("images/video16/artifacts/tanker_jets_blast.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.34, filter: "contrast(1.14) blur(6px)" }}
        />
        <AbsoluteFill style={{ background: "rgba(7,7,9,0.52)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.42} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          top: 980,
          bottom: 920,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <SquareNewsClipping16
          outlet="TEHRAN STATE WIRE"
          dateLabel="DEC 13–14, 2026"
          imageSrc="images/video16/artifacts/tanker_jets_blast.jpg"
          isAiImage
          imagePosition="50% 60%"
          headlinePrefix="Iran Claims"
          highlightedPhrase="Five Tankers Caught Fire Sunday"
          headlineSuffix="and Five More Monday"
          bodyText="Statements issued over 48 hours allege multiple unauthorized oil tankers detonated sea mines inside restricted zones."
          delay={4}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * S2b (380..458f): Balanced 2-card Sunday/Monday tally (`DEC 13: 5` | `DEC 14: 5`) filling center evenly!
 */
export const S2bDec14Totals: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const popL = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_BOUNCY });
  const popR = spring({ frame: Math.max(0, frame - 12), fps, config: SPRING_BOUNCY });
  const zoom = interpolate(frame, [0, 78], [1.0, 1.07], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: V16_BLACK, overflow: "hidden" }}>
      <Img
        src={staticFile("images/video16/artifacts/tanker_jets_blast.jpg")}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.34, filter: "contrast(1.18)", transform: `scale(${zoom})` }}
      />
      <FastNoirAtmosphere alarmPulse={0.5} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1160,
          bottom: 1020,
          display: "flex",
          gap: 40,
          alignItems: "center",
        }}
      >
        <div
          style={{
            flex: 1,
            height: 920,
            background: "#0D0E14",
            border: "7px solid #FFFFFF",
            borderRadius: 38,
            padding: "56px 46px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            textAlign: "center",
            transform: `translateY(${interpolate(popL, [0, 1], [60, 0])}px) scale(${interpolate(popL, [0, 1], [0.92, 1])})`,
            opacity: popL,
          }}
        >
          <Ship size={84} color="#FFC43D" />
          <div style={{ fontFamily: MONO_FONT, fontSize: 48, fontWeight: 900, color: "#FFC43D" }}>SUN, DEC 13</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 280, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.85 }}>5</div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: "rgba(255,255,255,0.86)" }}>CLAIMED HIT</div>
        </div>

        <div
          style={{
            flex: 1,
            height: 920,
            background: V16_RED,
            border: "7px solid #FFFFFF",
            borderRadius: 38,
            padding: "56px 46px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            textAlign: "center",
            transform: `translateY(${interpolate(popR, [0, 1], [60, 0])}px) scale(${interpolate(popR, [0, 1], [0.92, 1])})`,
            opacity: popR,
          }}
        >
          <Flame size={84} color="#FFFFFF" />
          <div style={{ fontFamily: MONO_FONT, fontSize: 48, fontWeight: 900, color: "#FFE8E8" }}>MON, DEC 14</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 280, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.85 }}>5</div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: "#FFFFFF" }}>MORE CLAIMED</div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S3 (452..539f): EXACT ORDER #1 `1.mp4` (`150f` native -> NO loop!)
 * Obsidian Studio Grid + huge centered `1.mp4` HUD viewport + compact chunky dual tags (ZERO elongated bar!).
 */
export const S3Vid1HudEscorts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioGridBackdrop variant="black" />

      <div
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          top: 1080,
          bottom: 980,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 32,
          transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          opacity: pop,
        }}
      >
        <div style={{ width: "100%" }}>
          <CenterMediaHeader leftLabel="STRAIT OF HORMUZ" tagLabel="VIDEO" />
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 1260,
              borderRadius: 34,
              overflow: "hidden",
              border: "7px solid #22D3EE",
              boxShadow: "0 30px 90px rgba(0,0,0,0.82)",
            }}
          >
            <OffthreadVideo
              src={staticFile("videos/video-16/artifacts/1.mp4")}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 48%", filter: "contrast(1.12) brightness(0.96)" }}
            />
            <AiMediaBadge inline />
          </div>
        </div>

        <div style={{ display: "flex", gap: 32, width: "100%" }}>
          <div
            style={{
              flex: 1,
              background: "#0D0E14",
              border: "6px solid #FFFFFF",
              borderRadius: 28,
              padding: "36px 28px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 36, fontWeight: 900, color: "#FFC43D", letterSpacing: 2 }}>IRGC CLAIM</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 66, fontWeight: 900, color: "#FFFFFF", marginTop: 8 }}>U.S. ESCORTS</div>
          </div>
          <div
            style={{
              flex: 1,
              background: V16_RED,
              border: "6px solid #FFFFFF",
              borderRadius: 28,
              padding: "36px 28px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 36, fontWeight: 900, color: "#FFE8E8", letterSpacing: 2 }}>AIRCRAFT</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 66, fontWeight: 900, color: "#FFFFFF", marginTop: 8 }}>OVERHEAD</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S4 (533..661f): EXACT ORDER #2 `2.mp4` (`150f` native -> NO loop!)
 * Full-bleed jets action + compact centered rubber-stamp square verdict `FALSE` (NO elongated bottom strip!).
 */
export const S4Vid2JetsFalse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 128], [1.01, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const stamp = spring({ frame: Math.max(0, frame - 14), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ background: V16_BLACK, overflow: "hidden" }}>
      <OffthreadVideo
        src={staticFile("videos/video-16/artifacts/2.mp4")}
        muted
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.14) brightness(0.9)", transform: `scale(${zoom})` }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.78) 0%, rgba(7,7,9,0.0) 28%, rgba(7,7,9,0.16) 66%, rgba(7,7,9,0.8) 100%)" }} />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 2060,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${interpolate(stamp, [0, 1], [1.45, 1])})`,
          opacity: stamp,
        }}
      >
        <div
          style={{
            padding: "12px 34px",
            borderRadius: 12,
            background: "#09090D",
            border: "4px solid #FFFFFF",
            fontFamily: MONO_FONT,
            fontSize: 36,
            fontWeight: 900,
            color: "#FFC43D",
            letterSpacing: 3,
            marginBottom: -22,
            zIndex: 2,
          }}
        >
          WASHINGTON REBUTTAL
        </div>
        <div
          style={{
            padding: "46px 96px",
            borderRadius: 28,
            background: V16_RED,
            border: "10px solid #FFFFFF",
            fontFamily: JAKARTA_FONT,
            fontSize: 168,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 0.9,
            letterSpacing: 4,
            boxShadow: "0 30px 90px rgba(0,0,0,0.85)",
          }}
        >
          FALSE
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S5 (655..841f): EXACT ORDER #3 `3.mp4` (`150f` stretched smoothly @ `0.78x` -> ZERO looping!)
 * SOLID CREAM-WHITE PAPER GRID — Framed `3.mp4` explosion + bold square editorial quote card (replaces hated bottom strip!).
 */
export const S5Vid3MineQuote: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioGridBackdrop variant="paper" />

      <div
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          top: 1060,
          bottom: 960,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 32,
          transform: `scale(${interpolate(pop, [0, 1], [0.95, 1])})`,
          opacity: pop,
        }}
      >
        <div style={{ width: "100%" }}>
          <CenterMediaHeader leftLabel="IRANIAN COMMANDER" tagLabel="VIDEO" darkText />
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 1080,
              borderRadius: 34,
              overflow: "hidden",
              border: "9px solid #09090D",
              boxShadow: "0 28px 70px rgba(9,9,13,0.28)",
            }}
          >
            <OffthreadVideo
              src={staticFile("videos/video-16/artifacts/3.mp4")}
              playbackRate={0.78}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 45%", filter: "contrast(1.12)" }}
            />
            <AiMediaBadge inline />
          </div>
        </div>

        <div
          style={{
            width: "100%",
            background: "#09090D",
            borderRadius: 34,
            padding: "48px 54px",
            textAlign: "center",
            boxShadow: "0 26px 65px rgba(9,9,13,0.28)",
          }}
        >
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 66, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.12 }}>
            “No vessels struck sea mines.
            <br />
            <span style={{ color: "#FFC43D" }}>The mines struck the vessels.</span>”
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 34, fontWeight: 900, color: "rgba(255,255,255,0.68)", letterSpacing: 2, marginTop: 22 }}>
            ONLINE STATEMENT • DEC 2026
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
