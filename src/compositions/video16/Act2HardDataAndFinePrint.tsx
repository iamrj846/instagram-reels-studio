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
import { ShieldAlert, Ship, XCircle } from "lucide-react";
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
  V16_RED_BRIGHT,
} from "./Video16Visuals";

/**
 * S6a (835..948f): SOLID CREAM-WHITE PAPER GRID — HARD DATA (loved by user in Screenshot 4!).
 */
export const S6aHardDataIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_BOUNCY });
  const barW = interpolate(frame, [6, 36], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioGridBackdrop variant="paper" />
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1140,
          bottom: 1000,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
          textAlign: "center",
          transform: `scale(${interpolate(slam, [0, 1], [1.08, 1])})`,
          opacity: slam,
        }}
      >
        <div style={{ fontFamily: MONO_FONT, fontSize: 52, fontWeight: 900, color: V16_RED, letterSpacing: 4 }}>
          MARITIME MONITORS • LOG
        </div>
        <div style={{ fontFamily: JAKARTA_FONT, fontSize: 330, fontWeight: 900, color: "#09090D", lineHeight: 0.86, letterSpacing: -8 }}>
          HARD
          <br />
          <span style={{ color: V16_RED }}>DATA</span>
        </div>
        <div style={{ width: `${barW}%`, maxWidth: 1120, height: 18, background: "#09090D", borderRadius: 9 }} />
        <div
          style={{
            background: "#09090D",
            borderRadius: 28,
            padding: "36px 76px",
            boxShadow: "0 22px 60px rgba(9,9,13,0.22)",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 66, fontWeight: 900, color: "#FFC43D", letterSpacing: 2 }}>
            MAR → DEC 2026
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S6b (942..1082f): `hormuz_sat_intel.jpg` backdrop + giant balanced SQUARE monolith `219 INCIDENTS`.
 */
export const S6b219Incidents: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const num = Math.round(interpolate(frame, [6, 58], [40, 219], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const pop = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_BOUNCY });
  const zoom = interpolate(frame, [0, 140], [1.0, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: V16_BLACK, overflow: "hidden" }}>
      <Img
        src={staticFile("images/video16/artifacts/hormuz_sat_intel.jpg")}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.56, filter: "contrast(1.16)", transform: `scale(${zoom})` }}
      />
      <FastNoirAtmosphere alarmPulse={0.44} />

      <div style={{ position: "absolute", left: 110, right: 110, top: 1120, bottom: 980, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: 1380,
            height: 1260,
            background: "#0D0E14",
            border: `9px solid ${V16_RED}`,
            borderRadius: 44,
            padding: "60px 56px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            textAlign: "center",
            boxShadow: "0 34px 96px rgba(0,0,0,0.85)",
            transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
            opacity: pop,
          }}
        >
          <ShieldAlert size={118} color="#FFC43D" />
          <div style={{ fontFamily: MONO_FONT, fontSize: 50, fontWeight: 900, color: "#FFC43D", letterSpacing: 2 }}>
            SINCE MARCH 2026
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 380, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.85 }}>
            {num}
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 82, fontWeight: 900, color: V16_RED_BRIGHT, lineHeight: 1.0 }}>
            SECURITY
            <br />
            INCIDENTS
          </div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S6c (1076..1168f): SOLID BLACK STUDIO GRID — Centered side-by-side real `us_navy_hormuz.jpg` photo + square crimson `4` card!
 */
export const S6cFourConfirmed: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_SNAPPY });
  const zoom = interpolate(frame, [0, 92], [1.0, 1.07], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioGridBackdrop variant="black" />

      <div
        style={{
          position: "absolute",
          left: 130,
          right: 130,
          top: 1120,
          bottom: 1000,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          opacity: pop,
        }}
      >
        <CenterMediaHeader leftLabel="U.S. NAVY PATROL • HORMUZ" tagLabel="PHOTO" />
        <div style={{ display: "flex", gap: 36, height: 1160 }}>
          <div
            style={{
              flex: 1.15,
              borderRadius: 36,
              overflow: "hidden",
              border: "7px solid #FFFFFF",
              boxShadow: "0 28px 80px rgba(0,0,0,0.8)",
            }}
          >
            <Img
              src={staticFile("images/video16/public/us_navy_hormuz.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 18%",
                filter: "contrast(1.1) brightness(0.95)",
                transform: `scale(${zoom})`,
              }}
            />
          </div>

          <div
            style={{
              flex: 0.95,
              background: V16_RED,
              border: "7px solid #FFFFFF",
              borderRadius: 36,
              padding: "48px 34px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              textAlign: "center",
              boxShadow: "0 28px 80px rgba(0,0,0,0.8)",
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE8E8", letterSpacing: 2 }}>
              DECEMBER ALONE
            </div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 360, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.82 }}>
              4
            </div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 66, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
              CONFIRMED
              <br />
              TANKER
              <br />
              STRIKES
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S6d (1162..1313f): Balanced solid 2-square comparison (`10 CLAIMED` vs `0 VERIFIED`).
 */
export const S6dZeroVerified: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const popL = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_BOUNCY });
  const popR = spring({ frame: Math.max(0, frame - 14), fps, config: SPRING_BOUNCY });
  const zoom = interpolate(frame, [0, 151], [1.0, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: V16_BLACK, overflow: "hidden" }}>
      <Img
        src={staticFile("images/video16/artifacts/mine_ocean.jpg")}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.34, transform: `scale(${zoom})` }}
      />
      <FastNoirAtmosphere alarmPulse={0.5} />

      <div style={{ position: "absolute", left: 110, right: 110, top: 1160, bottom: 1020, display: "flex", gap: 40, alignItems: "center" }}>
        <div
          style={{
            flex: 1,
            height: 940,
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
          <div style={{ fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: "#FFC43D" }}>TEHRAN CLAIMED</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 300, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.85 }}>10</div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: "rgba(255,255,255,0.86)" }}>MINE STRIKES</div>
        </div>

        <div
          style={{
            flex: 1,
            height: 940,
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
          <XCircle size={84} color="#FFFFFF" />
          <div style={{ fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: "#FFE8E8" }}>INDEPENDENTLY</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 300, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.85 }}>0</div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: "#FFFFFF" }}>VERIFIED</div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S7a (1307..1404f): EXACT ORDER #4 `4.mp4` (`150f` native -> NO loop!)
 * SOLID CRIMSON RED STUDIO GRID — Framed satellite Strait flyover + bold black verdict card!
 */
export const S7aVid4FinePrint: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioGridBackdrop variant="crimson" />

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
          <CenterMediaHeader leftLabel="SATELLITE RECON • HORMUZ" tagLabel="VIDEO" tagBg="#09090D" />
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 1120,
              borderRadius: 34,
              overflow: "hidden",
              border: "9px solid #09090D",
              boxShadow: "0 30px 80px rgba(9,9,13,0.45)",
            }}
          >
            <OffthreadVideo
              src={staticFile("videos/video-16/artifacts/4.mp4")}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.12)" }}
            />
            <AiMediaBadge inline />
          </div>
        </div>

        <div
          style={{
            width: "100%",
            background: "#09090D",
            border: "7px solid #FFFFFF",
            borderRadius: 34,
            padding: "46px 52px",
            textAlign: "center",
            boxShadow: "0 26px 70px rgba(9,9,13,0.45)",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFC43D", letterSpacing: 3 }}>
            SO WHO IS LYING?
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 112, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
            READ THE
            <br />
            <span style={{ color: V16_RED }}>FINE PRINT</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S7b (1398..1549f): News Clipping #2 of 2 — Tall SQUARE editorial clipping dead-center!
 */
export const S7bCentcomClip: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 151], [1.02, 1.09], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: V16_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30, transform: `scale(${zoom})` }}>
        <Img
          src={staticFile("images/video16/artifacts/hormuz_sat_intel.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.34, filter: "blur(6px)" }}
        />
        <AbsoluteFill style={{ background: "rgba(7,7,9,0.52)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.38} />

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
          outlet="U.S. CENTRAL COMMAND"
          dateLabel="OFFICIAL DENIAL"
          imageSrc="images/video16/public/us_navy_hormuz.jpg"
          imagePosition="50% 25%"
          headlinePrefix="No Mine Hits Inside"
          highlightedPhrase="Internationally Recognized Lanes"
          bodyText="CENTCOM’s carefully worded statement rejects mine claims strictly inside primary transit corridors, without addressing waters outside them."
          delay={4}
        />
      </div>
    </AbsoluteFill>
  );
};
