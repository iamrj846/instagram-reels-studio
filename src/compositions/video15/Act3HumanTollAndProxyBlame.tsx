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
import { ArrowLeftRight, Pickaxe, ShieldOff, Users } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalGlobe3D } from "../video9/Video9Visuals";
import {
  AiMediaBadge,
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  NewsClippingCard,
  V15_BLACK,
  V15_PAPER,
  V15_RED,
  useCameraShake,
} from "./Video15Visuals";

const ISO_PAK_US = new Set(["586", "840"]);
const ISO_REGION = new Set(["004", "156", "364"]);

/**
 * S7a (1528..1686f): `artifact_img4.jpg` large frame + 2 chunky solid square cards (`1,800+ CASUALTIES` & `118,000 DISPLACED`).
 */
export const S7aCivilians1800Displaced118k: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_SNAPPY });
  const c1800 = Math.round(interpolate(frame, [8, 52], [200, 1800], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const c118k = Math.round(interpolate(frame, [26, 76], [12000, 118000], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video15/artifacts/artifact_img4.jpg" opacity={0.44} redWash={0.34} />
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
          opacity: enter,
        }}
      >
        <div style={{ width: 1940, height: 920, borderRadius: 34, overflow: "hidden", border: "6px solid #FFFFFF", position: "relative" }}>
          <Img src={staticFile("images/video15/artifacts/artifact_img4.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 50%, rgba(7,7,9,0.84) 100%)" }} />
          <AiMediaBadge inline />
        </div>

        <div style={{ display: "flex", gap: 36 }}>
          <div style={{ flex: 1, height: 640, background: V15_RED, border: "6px solid #FFFFFF", borderRadius: 34, padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE8E8" }}>CIVILIAN TOLL</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 162, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.9 }}>
              {c1800.toLocaleString()}+
            </div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFFFFF" }}>CASUALTIES</div>
          </div>

          <div style={{ flex: 1, height: 640, background: "#0D0E14", border: "6px solid #FFC43D", borderRadius: 34, padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFC43D" }}>BORDER EXODUS</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 146, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.9 }}>
              {c118k.toLocaleString()}
            </div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFC43D" }}>DISPLACED</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S7b (1680..1794f): News Clipping #2 of 2 — `video3.mp4` (`150f` native -> NO loop) + tall editorial clipping with yellow marker brush!
 */
export const S7bMillionAfghansWinter: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 114], [1.02, 1.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30, transform: `scale(${scale})` }}>
        <OffthreadVideo
          src={staticFile("videos/video-15/artifacts/video3.mp4")}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.76)" }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.22) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.46} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1080,
          bottom: 900,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 36,
        }}
      >
        <NewsClippingCard
          outlet="UN HUMANITARIAN BRIEF"
          dateLabel="WINTER CRISIS"
          headlinePrefix="Relief Agencies Warn"
          highlightedPhrase="22 Million Afghans"
          headlineSuffix="Face Winter Short on Aid"
          bodyText="As border passes shut and displacement climbs, food and fuel reserves drop dangerously low before freezing temperatures."
          delay={6}
        />
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S8a (1788..1946f): `ai_vid3.mp4` (`180f` native -> NO loop) + 2 chunky side-by-side solid cards (`25` giant numeral + accusation brief).
 */
export const S8aIslamabad25Networks: React.FC = () => {
  const frame = useCurrentFrame();
  const net = Math.round(interpolate(frame, [10, 62], [4, 25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30 }}>
        <OffthreadVideo
          src={staticFile("videos/video-15/ai_clips/ai_vid3.mp4")}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.76)" }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.2) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.55} />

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
            background: V15_RED,
            border: "6px solid #FFFFFF",
            borderRadius: 36,
            padding: "56px 46px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <ShieldOff size={104} color="#FFFFFF" />
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 320, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.85 }}>{net}</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 70, fontWeight: 900, color: "#FFE8E8", lineHeight: 0.98 }}>
            OUTLAWED NETWORKS
          </div>
        </div>

        <div
          style={{
            flex: 1,
            height: 980,
            background: "#0D0E14",
            border: "6px solid #FFFFFF",
            borderRadius: 36,
            padding: "56px 46px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFC43D" }}>ISLAMABAD ACCUSES</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.0 }}>
            KABUL SHELTERS BORDER CELLS
          </div>
          <div style={{ padding: "18px 28px", borderRadius: 16, background: V15_RED, alignSelf: "flex-start", fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FFFFFF" }}>
            MILITANT SANCTUARIES
          </div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S8b (1940..2010f): Single commanding centerpiece square hero (`1420x1020`) — SABOTAGE FOREIGN MINING DEALS.
 */
export const S8bSabotageMiningDeals: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video15/artifacts/artifact_img1.jpg" opacity={0.56} startScale={1.08} endScale={1.18} redWash={0.38} />
      <FastNoirAtmosphere alarmPulse={0.52} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1100,
          bottom: 920,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 1640,
            height: 1100,
            background: "#0D0E14",
            border: "7px solid #FFC43D",
            borderRadius: 40,
            padding: "68px 64px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            textAlign: "center",
            transform: `scale(${interpolate(slam, [0, 1], [0.9, 1])})`,
            opacity: slam,
          }}
        >
          <Pickaxe size={146} color="#FFC43D" />
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 122, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96 }}>
            SABOTAGE FOREIGN MINING DEALS
          </div>
          <div style={{ padding: "20px 46px", borderRadius: 18, background: V15_RED, border: "4px solid #FFFFFF", fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFFFFF" }}>
            REKO DIQ TARGETED
          </div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S8c (2004..2140f): Cream Paper — Big side-by-side solid faceoff cards (`ISLAMABAD` vs `KABUL`).
 */
export const S8cKabulCrossBorderClaim: React.FC = () => {
  const shake = useCameraShake(22, 9, 22);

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
          top: 1080,
          bottom: 920,
          display: "flex",
          alignItems: "center",
          gap: 36,
        }}
      >
        <div
          style={{
            flex: 1,
            height: 1180,
            background: "#FFFFFF",
            border: "8px solid #09090D",
            borderRadius: 36,
            padding: "56px 46px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: V15_RED }}>ISLAMABAD</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 82, fontWeight: 900, color: "#09090D", lineHeight: 1.02 }}>
            “KABUL HARBORS 25 ARMED GROUPS”
          </div>
          <div style={{ height: 14, width: 220, background: V15_RED, borderRadius: 7 }} />
        </div>

        <div style={{ width: 110, height: 110, borderRadius: "50%", background: "#09090D", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <ArrowLeftRight size={56} color="#FFFFFF" />
        </div>

        <div
          style={{
            flex: 1,
            height: 1180,
            background: V15_RED,
            border: "8px solid #09090D",
            borderRadius: 36,
            padding: "56px 46px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFC43D" }}>KABUL</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 82, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.02 }}>
            “PAKISTAN SENDS FIGHTERS ACROSS”
          </div>
          <div style={{ height: 14, width: 220, background: "#09090D", borderRadius: 7 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S9a (2134..2264f): 2 massive stacked 4:3 visual cards (`pentagon_real.jpg` + composite Shehbaz Washington card).
 */
export const S9aWashingtonWarningPlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video15/ai/washington_briefing.jpg" opacity={0.44} redWash={0.34} />
      <FastNoirAtmosphere alarmPulse={0.42} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 980,
          bottom: 900,
          display: "flex",
          gap: 38,
          alignItems: "center",
          opacity: enter,
        }}
      >
        <div style={{ flex: 1, height: 1220, borderRadius: 34, overflow: "hidden", border: "6px solid #FFFFFF", background: "#0D0E14", display: "flex", flexDirection: "column" }}>
          <div style={{ height: 680, overflow: "hidden", borderBottom: "5px solid #FFFFFF" }}>
            <Img src={staticFile("images/video15/public/pentagon_real.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ flex: 1, padding: "44px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFC43D" }}>WASHINGTON</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 78, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.98 }}>U.S. BACKING IN PLAY?</div>
          </div>
        </div>

        <div style={{ flex: 1, height: 1220, borderRadius: 34, overflow: "hidden", border: `6px solid ${V15_RED}`, background: V15_RED, position: "relative" }}>
          <Img src={staticFile("images/video15/ai/washington_briefing.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.56 }} />
          <Img
            src={staticFile("images/video15/cutouts/shehbaz_sharif.png")}
            style={{ position: "absolute", left: -20, bottom: 160, height: 920, objectFit: "contain" }}
          />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "40px 40px", background: "rgba(9,9,13,0.92)", borderTop: "5px solid #FFFFFF" }}>
            <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FFC43D" }}>ISLAMABAD WARNING</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 74, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.98, marginTop: 8 }}>CALCULATED MOVE</div>
          </div>
          <AiMediaBadge inline />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S9b (2258..2352f): Rotating 3D Globe pulling U.S. backing toward Pakistan.
 */
export const S9bBackIntoCorner: React.FC = () => {
  const frame = useCurrentFrame();
  const rotLon = interpolate(frame, [0, 94], [48, -68], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arcProg = interpolate(frame, [10, 62], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video15/ai/washington_briefing.jpg" opacity={0.34} redWash={0.44} />
      <FastNoirAtmosphere alarmPulse={0.44} />

      <div style={{ position: "absolute", left: 150, top: 960 }}>
        <TacticalGlobe3D
          size={1860}
          rotateLon={rotLon}
          rotateLat={-28}
          rollDeg={-10}
          highlightSet={ISO_PAK_US}
          secondarySet={ISO_REGION}
          arcs={[{ from: [-77.04, 38.9], to: [73.05, 33.68], progress: arcProg, label: "U.S. BACKING" }]}
          pins={[
            { coords: [-77.04, 38.9], label: "WASHINGTON", active: true },
            { coords: [73.05, 33.68], label: "ISLAMABAD", active: true },
          ]}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 900,
          background: V15_RED,
          border: "6px solid #FFFFFF",
          borderRadius: 34,
          padding: "42px 52px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE8E8" }}>STRATEGIC LEVERAGE</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94, marginTop: 8 }}>
            PULLING U.S. BACKING
          </div>
        </div>
        <Users size={96} color="#FFFFFF" />
      </div>
    </AbsoluteFill>
  );
};
