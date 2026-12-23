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
import { Droplet, Radar, ShieldOff, Ship, Sprout, TrendingUp, UserX } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  AiMediaBadge,
  CenterMediaHeader,
  FastNoirAtmosphere,
  PureHormuz3DSatelliteMap,
  StudioGridBackdrop,
  V16_BLACK,
  V16_RED,
} from "./Video16Visuals";

/**
 * S8a (1543..1678f): SOLID BLACK STUDIO GRID — Framed `dark_tanker.jpg` + dual square status tiles (replaces hated Screenshot 1!).
 */
export const S8aDarkTanker: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_SNAPPY });
  const zoom = interpolate(frame, [0, 135], [1.0, 1.09], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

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
          <CenterMediaHeader leftLabel="IRAN’S COUNTER-CLAIM" tagLabel="DARK SHIP" />
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 1120,
              borderRadius: 34,
              overflow: "hidden",
              border: "7px solid #FFFFFF",
              boxShadow: "0 30px 85px rgba(0,0,0,0.82)",
            }}
          >
            <Img
              src={staticFile("images/video16/artifacts/dark_tanker.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 60%",
                filter: "contrast(1.14) brightness(0.92)",
                transform: `scale(${zoom})`,
              }}
            />
            <AiMediaBadge inline />
          </div>
        </div>

        <div style={{ display: "flex", gap: 32, width: "100%" }}>
          <div
            style={{
              flex: 1,
              background: "#0D0E14",
              border: "6px solid #FFC43D",
              borderRadius: 30,
              padding: "42px 30px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              textAlign: "center",
            }}
          >
            <Radar size={70} color="#FFC43D" />
            <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FFC43D" }}>RADARS</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 82, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>OFF</div>
          </div>

          <div
            style={{
              flex: 1,
              background: V16_RED,
              border: "6px solid #FFFFFF",
              borderRadius: 30,
              padding: "42px 30px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              textAlign: "center",
            }}
          >
            <ShieldOff size={70} color="#FFFFFF" />
            <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FFE8E8" }}>ROUTE</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 70, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.98 }}>FORBIDDEN</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S8b (1672..1802f): Dual balanced `1:1` solid square cards (`SHIP NAMES: NONE` | `CREW NAMED: ZERO`).
 */
export const S8bNoNamesOrCrew: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const popL = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_BOUNCY });
  const popR = spring({ frame: Math.max(0, frame - 12), fps, config: SPRING_BOUNCY });
  const zoom = interpolate(frame, [0, 130], [1.0, 1.07], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: V16_BLACK, overflow: "hidden" }}>
      <Img
        src={staticFile("images/video16/artifacts/dark_tanker.jpg")}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.3, transform: `scale(${zoom})` }}
      />
      <FastNoirAtmosphere alarmPulse={0.44} />

      <div style={{ position: "absolute", left: 110, right: 110, top: 1160, bottom: 1020, display: "flex", gap: 40, alignItems: "center" }}>
        <div
          style={{
            flex: 1,
            height: 920,
            background: "#0D0E14",
            border: "7px solid #FFFFFF",
            borderRadius: 38,
            padding: "56px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 30,
            textAlign: "center",
            transform: `translateY(${interpolate(popL, [0, 1], [60, 0])}px) scale(${interpolate(popL, [0, 1], [0.92, 1])})`,
            opacity: popL,
          }}
        >
          <Ship size={96} color="#FFC43D" />
          <div style={{ fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: "#FFC43D" }}>SHIP NAMES</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 162, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.9 }}>NONE</div>
        </div>

        <div
          style={{
            flex: 1,
            height: 920,
            background: V16_RED,
            border: "7px solid #FFFFFF",
            borderRadius: 38,
            padding: "56px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 30,
            textAlign: "center",
            transform: `translateY(${interpolate(popR, [0, 1], [60, 0])}px) scale(${interpolate(popR, [0, 1], [0.92, 1])})`,
            opacity: popR,
          }}
        >
          <UserX size={96} color="#FFFFFF" />
          <div style={{ fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: "#FFE8E8" }}>CREW NAMED</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 162, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.9 }}>ZERO</div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S9a (1796..1868f): SOLID CRIMSON RED STUDIO GRID — Towering poster slam!
 */
export const S9aEverythingHide: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioGridBackdrop variant="crimson" />
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1120,
          bottom: 1000,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 38,
          textAlign: "center",
          transform: `scale(${interpolate(slam, [0, 1], [1.1, 1])})`,
          opacity: slam,
        }}
      >
        <div style={{ background: "#09090D", borderRadius: 18, padding: "22px 54px", fontFamily: MONO_FONT, fontSize: 48, fontWeight: 900, color: "#FFC43D", letterSpacing: 4 }}>
          IRAN • UNITED STATES
        </div>
        <div style={{ fontFamily: JAKARTA_FONT, fontSize: 196, fontWeight: 900, color: "#09090D", lineHeight: 0.9, letterSpacing: -5 }}>
          BOTH SIDES
          <br />
          <span style={{ color: "#FFFFFF" }}>HAVE EVERYTHING</span>
          <br />
          TO HIDE
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S9b (1862..1976f): EXACT ORDER #5 `5.mp4` (`150f` native -> NO loop!)
 * Obsidian Studio Grid + framed patrol/convoy video + dual compact square tiles (ZERO elongated bar!).
 */
export const S9bVid5IsraelBan: React.FC = () => {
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
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          opacity: pop,
        }}
      >
        <div style={{ width: "100%" }}>
          <CenterMediaHeader leftLabel="2-YEAR MARITIME BAN" tagLabel="VIDEO" />
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 1180,
              borderRadius: 34,
              overflow: "hidden",
              border: "7px solid #FFFFFF",
              boxShadow: "0 30px 85px rgba(0,0,0,0.82)",
            }}
          >
            <OffthreadVideo
              src={staticFile("videos/video-16/artifacts/5.mp4")}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.12)" }}
            />
            <AiMediaBadge inline />
          </div>
        </div>

        <div style={{ display: "flex", gap: 32, width: "100%" }}>
          <div
            style={{
              flex: 1,
              background: "#0D0E14",
              border: "6px solid #FFC43D",
              borderRadius: 28,
              padding: "38px 28px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 36, fontWeight: 900, color: "#FFC43D" }}>TACTIC</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 64, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.0, marginTop: 10 }}>
              PHANTOM
              <br />
              PANICS
            </div>
          </div>

          <div
            style={{
              flex: 1,
              background: V16_RED,
              border: "6px solid #FFFFFF",
              borderRadius: 28,
              padding: "38px 28px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 36, fontWeight: 900, color: "#FFE8E8" }}>TARGET</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 64, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.0, marginTop: 10 }}>
              ISRAEL-LINKED
              <br />
              SHIPS
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S9c (1970..2054f): EXACT ORDER #6 `6.mp4` (`150f` native -> NO loop!)
 * PURE unobstructed burning tanker + `$84.4`/`$87.4`/`$92.3` chart — compact floating crimson chip in empty gap (NO elongated bar!).
 */
export const S9cVid6Insurance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ background: V16_BLACK, overflow: "hidden" }}>
      <OffthreadVideo
        src={staticFile("videos/video-16/artifacts/6.mp4")}
        muted
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.14) brightness(0.95)" }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.78) 0%, rgba(7,7,9,0.0) 26%, rgba(7,7,9,0.0) 76%, rgba(7,7,9,0.76) 100%)" }} />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 1265,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${interpolate(pop, [0, 1], [0.88, 1])})`,
          opacity: pop,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 22,
            padding: "28px 54px",
            borderRadius: 24,
            background: V16_RED,
            border: "6px solid #FFFFFF",
            boxShadow: "0 20px 60px rgba(0,0,0,0.85)",
          }}
        >
          <TrendingUp size={62} color="#FFFFFF" />
          <span style={{ fontFamily: JAKARTA_FONT, fontSize: 64, fontWeight: 900, color: "#FFFFFF", letterSpacing: 1 }}>
            INSURANCE SPIKE
          </span>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S10a (2048..2146f): SOLID CREAM-WHITE PAPER GRID — Real `lloyds_london.jpg` photo + bold black callout block!
 */
export const S10aLondonLloyds: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_SNAPPY });
  const zoom = interpolate(frame, [0, 98], [1.0, 1.07], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioGridBackdrop variant="paper" />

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
          transform: `scale(${interpolate(pop, [0, 1], [0.95, 1])})`,
          opacity: pop,
        }}
      >
        <div style={{ width: "100%" }}>
          <CenterMediaHeader leftLabel="LLOYD’S OF LONDON" tagLabel="PHOTO" darkText />
          <div
            style={{
              width: "100%",
              height: 1120,
              borderRadius: 34,
              overflow: "hidden",
              border: "9px solid #09090D",
              boxShadow: "0 28px 70px rgba(9,9,13,0.28)",
            }}
          >
            <Img
              src={staticFile("images/video16/public/lloyds_london.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.1) brightness(0.95)", transform: `scale(${zoom})` }}
            />
          </div>
        </div>

        <div
          style={{
            width: "100%",
            background: "#09090D",
            borderRadius: 34,
            padding: "46px 52px",
            textAlign: "center",
            boxShadow: "0 26px 65px rgba(9,9,13,0.28)",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFC43D", letterSpacing: 3 }}>
            WASHINGTON → LONDON
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.98, marginTop: 12 }}>
            URGING GIANTS TO
            <br />
            <span style={{ color: V16_RED }}>KEEP SAILING</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S10b (2140..2230f): 100% PURE UNOBSTRUCTED 3D Esri Satellite Map of the Strait of Hormuz!
 */
export const S10bPureHormuzMap: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#061019", overflow: "hidden" }}>
      <PureHormuz3DSatelliteMap />
    </AbsoluteFill>
  );
};

/**
 * S10c (2224..2367f): `hormuz_convoy.jpg` backdrop + 2 balanced solid square blocks (`25% OIL` | `30% FERTILIZERS`).
 */
export const S10cOilFertilizer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const popL = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_BOUNCY });
  const popR = spring({ frame: Math.max(0, frame - 12), fps, config: SPRING_BOUNCY });
  const zoom = interpolate(frame, [0, 143], [1.0, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: V16_BLACK, overflow: "hidden" }}>
      <Img
        src={staticFile("images/video16/artifacts/hormuz_convoy.jpg")}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.44, filter: "contrast(1.14)", transform: `scale(${zoom})` }}
      />
      <FastNoirAtmosphere alarmPulse={0.44} />

      <div style={{ position: "absolute", left: 110, right: 110, top: 1160, bottom: 1020, display: "flex", gap: 40, alignItems: "center" }}>
        <div
          style={{
            flex: 1,
            height: 940,
            background: "#0D0E14",
            border: "7px solid #FFC43D",
            borderRadius: 38,
            padding: "56px 44px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            textAlign: "center",
            transform: `translateY(${interpolate(popL, [0, 1], [60, 0])}px) scale(${interpolate(popL, [0, 1], [0.92, 1])})`,
            opacity: popL,
          }}
        >
          <Droplet size={102} color="#FFC43D" />
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 210, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.85 }}>25%</div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFC43D" }}>GLOBAL SEABORNE OIL</div>
        </div>

        <div
          style={{
            flex: 1,
            height: 940,
            background: V16_RED,
            border: "7px solid #FFFFFF",
            borderRadius: 38,
            padding: "56px 44px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            textAlign: "center",
            transform: `translateY(${interpolate(popR, [0, 1], [60, 0])}px) scale(${interpolate(popR, [0, 1], [0.92, 1])})`,
            opacity: popR,
          }}
        >
          <Sprout size={102} color="#FFFFFF" />
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 210, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.85 }}>30%</div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFE8E8" }}>WORLD FERTILIZERS</div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S11 (2361..2512f): SOLID CRIMSON RED STUDIO GRID — Closer loved by user in Screenshot 3!
 */
export const S11WhoBluffing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const popCards = spring({ frame: Math.max(0, frame - 2), fps, config: SPRING_BOUNCY });
  const slam = spring({ frame: Math.max(0, frame - 14), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioGridBackdrop variant="crimson" />
      <div style={{ position: "absolute", left: 110, right: 110, top: 1120, bottom: 980, display: "flex", flexDirection: "column", justifyContent: "center", gap: 48 }}>
        <div style={{ display: "flex", gap: 38, transform: `translateY(${interpolate(popCards, [0, 1], [44, 0])}px)`, opacity: popCards }}>
          <div
            style={{
              flex: 1,
              height: 540,
              background: "#09090D",
              border: "7px solid #FFFFFF",
              borderRadius: 36,
              padding: "48px 36px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 22,
              textAlign: "center",
            }}
          >
            <Ship size={92} color="#FFC43D" />
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFC43D", letterSpacing: 2 }}>TEHRAN</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 70, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.0 }}>
              HIDES SHIP NAMES
            </div>
          </div>

          <div
            style={{
              flex: 1,
              height: 540,
              background: "#09090D",
              border: "7px solid #FFFFFF",
              borderRadius: 36,
              padding: "48px 36px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 22,
              textAlign: "center",
            }}
          >
            <ShieldOff size={92} color="#22D3EE" />
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#22D3EE", letterSpacing: 2 }}>PENTAGON</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 70, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.0 }}>
              DENIES BLASTS
            </div>
          </div>
        </div>

        <div
          style={{
            background: "#09090D",
            border: "8px solid #FFFFFF",
            borderRadius: 40,
            padding: "82px 56px",
            textAlign: "center",
            transform: `scale(${interpolate(slam, [0, 1], [1.1, 1])})`,
            opacity: slam,
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFC43D", letterSpacing: 3, marginBottom: 16 }}>
            COMMENT BELOW
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 164, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.92 }}>
            WHO IS
            <br />
            <span style={{ color: V16_RED }}>BLUFFING?</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
