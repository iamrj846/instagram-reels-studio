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
import { AlertOctagon, Crosshair, Radio, ShieldAlert, TrendingDown } from "lucide-react";
import { SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  AiMediaBadge,
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  NewsClippingCard,
  V15_BLACK,
  V15_RED,
  V15_RED_BRIGHT,
  useCameraShake,
} from "./Video15Visuals";

/**
 * S4a (684..898f): News Clipping #1 of 2 — Reko Diq gold mine attack (tall editorial clipping with real yellow marker + giant solid 8 DEAD block).
 */
export const S4aDec5RekoDiqAttack: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = useCameraShake(28, 9, 24);
  const scale = interpolate(frame, [0, 214], [1.03, 1.13], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -40, transform: `translate3d(${shake.x}px, ${shake.y}px, 0) scale(${scale})` }}>
        <Img
          src={staticFile("images/video15/artifacts/artifact_img1.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.76)" }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.2) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.56} />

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
        <NewsClippingCard
          outlet="DAWN • BREAKING REPORT"
          dateLabel="DEC 05, 2026"
          headlinePrefix="Armed Attackers Strike"
          highlightedPhrase="Reko Diq Gold Mine"
          headlineSuffix="in Chagai"
          bodyText="Coordinated raiders stormed the foreign-operated Balochistan mining camp before dawn, leaving eight workers dead."
          delay={6}
        />

        <div
          style={{
            background: V15_RED,
            border: "6px solid #FFFFFF",
            borderRadius: 34,
            padding: "46px 56px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE8E8" }}>CHAGAI CASUALTIES</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96 }}>
              WORKERS KILLED
            </div>
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 220, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.85 }}>8</div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S4b (892..1006f): Authentic `jf17_paf.jpg` hero + 2 large side-by-side solid blocks (NO thin boxes).
 */
export const S4bPakistaniJetsNimroz: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video15/artifacts/artifact_img3.jpg" opacity={0.56} redWash={0.34} />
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
          opacity: cardIn,
        }}
      >
        <div style={{ width: 1940, height: 1020, borderRadius: 34, overflow: "hidden", border: "6px solid #FFFFFF", position: "relative" }}>
          <Img src={staticFile("images/video15/public/jf17_paf.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.12)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(7,7,9,0.14) 0%, rgba(7,7,9,0.84) 100%)" }} />
          <div style={{ position: "absolute", left: 48, right: 48, bottom: 40, fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96 }}>
            PAF NIGHT SORTIE
          </div>
        </div>

        <div style={{ display: "flex", gap: 36 }}>
          <div style={{ flex: 1, height: 540, background: "#0D0E14", border: "6px solid #FFFFFF", borderRadius: 34, padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFC43D" }}>RESPONSE</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 96, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.95 }}>PAKISTANI JETS</div>
          </div>
          <div style={{ flex: 1, height: 540, background: V15_RED, border: "6px solid #FFFFFF", borderRadius: 34, padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFE8E8" }}>PROVINCE HIT</div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 104, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.95 }}>STRUCK NIMROZ</div>
          </div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S5a (1000..1204f): Vertical 2-card clash across center (KABUL CLAIM 24 vs BALOCHISTAN NEXT NIGHT).
 */
export const S5aDronesHitBalochistan: React.FC = () => {
  const frame = useCurrentFrame();
  const count = Math.round(interpolate(frame, [10, 58], [2, 24], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video15/artifacts/artifact_img2.jpg" opacity={0.58} redWash={0.34} />
      <FastNoirAtmosphere alarmPulse={0.56} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1080,
          bottom: 920,
          display: "flex",
          alignItems: "center",
          gap: 40,
        }}
      >
        <div
          style={{
            flex: 1,
            height: 1140,
            background: "#0D0E14",
            border: "6px solid #FFFFFF",
            borderRadius: 36,
            padding: "56px 48px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFC43D" }}>
            <Crosshair size={46} /> KABUL CLAIM
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 280, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.85 }}>
            {count}
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 78, fontWeight: 900, color: V15_RED_BRIGHT, lineHeight: 1.0 }}>
            PAKISTANI INTEL CASUALTIES
          </div>
        </div>

        <div
          style={{
            flex: 1,
            height: 1140,
            background: V15_RED,
            border: "6px solid #FFFFFF",
            borderRadius: 36,
            padding: "56px 48px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE8E8" }}>NEXT NIGHT</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 102, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96 }}>
            DRONES HIT BALOCHISTAN
          </div>
          <div style={{ padding: "18px 28px", borderRadius: 16, background: "#09090D", fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FFFFFF", alignSelf: "flex-start" }}>
            DEC 08–09 NIGHT
          </div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S5b (1198..1324f): `ai_vid2.mp4` (`180f` native -> NO loop!) + glowing jamming waves + bold solid verdict block.
 */
export const S5bIslamabadJammedDrones: React.FC = () => {
  const frame = useCurrentFrame();
  const waveRadius = 180 + ((frame * 12) % 340);

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30 }}>
        <OffthreadVideo
          src={staticFile("videos/video-15/ai_clips/ai_vid2.mp4")}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.18) brightness(0.84)" }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.18) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.48} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1040,
          bottom: 920,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 44,
        }}
      >
        <svg width={760} height={760} viewBox="0 0 760 760" style={{ overflow: "visible" }}>
          <circle cx={380} cy={380} r={waveRadius} fill="none" stroke="#22D3EE" strokeWidth={10} opacity={Math.max(0, 1 - (waveRadius - 180) / 340)} />
          <circle cx={380} cy={380} r={190} fill="rgba(9,9,13,0.9)" stroke="#22D3EE" strokeWidth={8} />
          <Radio x={305} y={305} size={150} color="#22D3EE" />
        </svg>

        <div style={{ width: "100%", background: "#0D0E14", border: "6px solid #22D3EE", borderRadius: 34, padding: "48px 54px", textAlign: "center" }}>
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#22D3EE" }}>ISLAMABAD DENIED THE TOLL</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 106, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
            JAMMED DRONES MID-AIR
          </div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S6a (1318..1458f): Screenshot #1 Fix — `video2.mp4` (`150f` native -> NO loop) + 2 giant solid square monoliths (`920x920` each!).
 */
export const S6aCheckpointsOverrun: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = useCameraShake(20, 10, 26);

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -40, transform: `translate3d(${shake.x}px, ${shake.y}px, 0) scale(${interpolate(frame, [0, 140], [1.02, 1.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}>
        <OffthreadVideo
          src={staticFile("videos/video-15/artifacts/video2.mp4")}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.76)" }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.18) 28%, rgba(7,7,9,0.92) 100%)" }} />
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
            height: 960,
            background: V15_RED,
            border: "6px solid #FFFFFF",
            borderRadius: 36,
            padding: "56px 46px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <AlertOctagon size={104} color="#FFFFFF" />
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 280, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.85 }}>3</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 72, fontWeight: 900, color: "#FFE8E8", lineHeight: 0.98 }}>
            CHECKPOINTS OVERRUN
          </div>
        </div>

        <div
          style={{
            flex: 1,
            height: 960,
            background: "#0D0E14",
            border: "6px solid #FFC43D",
            borderRadius: 36,
            padding: "56px 46px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <ShieldAlert size={104} color="#FFC43D" />
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 280, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.85 }}>10</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 72, fontWeight: 900, color: "#FFC43D", lineHeight: 0.98 }}>
            PERSONNEL CAPTURED
          </div>
        </div>
      </div>

      <AiMediaBadge />
    </AbsoluteFill>
  );
};

/**
 * S6b (1452..1534f): Screenshot #3 Fix — Twin tall vertical national economy pillars side-by-side (`940x1460` each, ZERO skinny horizontal strips!).
 */
export const S6bEconomiesStrain: React.FC = () => {
  const frame = useCurrentFrame();
  const stress = Math.round(interpolate(frame, [4, 52], [58, 92], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill style={{ background: V15_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video15/public/islamabad_skyline.jpg" opacity={0.34} redWash={0.42} />
      <FastNoirAtmosphere alarmPulse={0.48} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 1040,
          bottom: 900,
          display: "flex",
          gap: 40,
        }}
      >
        {[
          { country: "PAKISTAN", img: "images/video15/public/islamabad_skyline.jpg", tag: "BUDGET & SECURITY DRAIN", bg: "#0D0E14", accent: V15_RED_BRIGHT },
          { country: "AFGHANISTAN", img: "images/video15/public/kabul_skyline.jpg", tag: "TRADE & AID LIFELINE CUT", bg: V15_RED, accent: "#FFC43D" },
        ].map((item) => (
          <div
            key={item.country}
            style={{
              flex: 1,
              background: item.bg,
              border: "6px solid #FFFFFF",
              borderRadius: 36,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ width: "100%", height: 520, overflow: "hidden", borderBottom: "5px solid #FFFFFF" }}>
              <Img src={staticFile(item.img)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ flex: 1, padding: "48px 42px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 82, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96 }}>
                  {item.country}
                </div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 36, fontWeight: 900, color: item.accent, marginTop: 14 }}>
                  {item.tag}
                </div>
              </div>

              <div>
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 168, fontWeight: 900, color: item.accent, lineHeight: 0.9, marginBottom: 18 }}>
                  {stress}%
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFFFFF", marginBottom: 14 }}>
                  <TrendingDown size={40} color={item.accent} /> ECONOMIC STRAIN
                </div>
                <div style={{ width: "100%", height: 42, borderRadius: 21, background: "rgba(0,0,0,0.45)", overflow: "hidden", border: "3px solid rgba(255,255,255,0.4)" }}>
                  <div style={{ width: `${stress}%`, height: "100%", background: item.accent }} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </AbsoluteFill>
  );
};
