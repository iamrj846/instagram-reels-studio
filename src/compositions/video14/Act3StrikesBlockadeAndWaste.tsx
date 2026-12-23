import React from "react";
import {
  AbsoluteFill,
  Img,
  Loop,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Anchor, Crosshair, Flame, TrendingDown } from "lucide-react";
import { SPRING_BOUNCY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  V14_BLACK,
  V14_RED,
  V14_RED_BRIGHT,
  Video14ClipCard,
  Video14Stamp,
  useCameraShake,
} from "./Video14Visuals";

/**
 * S10 (1326..1472f): US & Israeli strikes hit South Pars gas plants (artifact_vid2 fireball + artifact_img4 jets).
 */
export const S10SouthParsStrikes: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = useCameraShake(26, 12, 30);

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -30,
          transform: `translate3d(${shake.x}px, ${shake.y}px, 0) scale(${interpolate(frame, [0, 146], [1.02, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
        }}
      >
        <Loop durationInFrames={140}>
          <OffthreadVideo
            src={staticFile("videos/video-14/clips/artifact_vid2.mp4")}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.84)" }}
          />
        </Loop>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.16) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.65} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 900,
          display: "flex",
          alignItems: "center",
          gap: 32,
          background: "rgba(9,9,13,0.9)",
          border: `5px solid ${V14_RED}`,
          borderRadius: 32,
          padding: "32px 42px",
        }}
      >
        <div style={{ width: 420, height: 340, borderRadius: 22, overflow: "hidden", border: "4px solid #FFFFFF", flexShrink: 0 }}>
          <Img src={staticFile("images/video14/plates/artifact_img4.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: V14_RED_BRIGHT }}>
            <Crosshair size={42} /> 27.5°N • 52.1°E • STRIKE TARGET
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96, marginTop: 10 }}>
            SOUTH PARS HIT
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 800, color: "#FFC43D", marginTop: 10 }}>
            GAS PROCESSING PLANTS DAMAGED
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S11a (1466..1566f): Washington's naval blockade choked off oil exports (ai_vid1 + authentic tanker_seize.mp4).
 */
export const S11aNavalBlockade: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30, transform: `scale(${interpolate(frame, [0, 100], [1.02, 1.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}>
        <Loop durationInFrames={120}>
          <OffthreadVideo
            src={staticFile("videos/video-14/ai_clips/ai_vid1.mp4")}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.72 }}
          />
        </Loop>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.22) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.5} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 980,
          bottom: 920,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 36,
        }}
      >
        <Video14ClipCard
          src="videos/video-14/clips/tanker_seize.mp4"
          tag="MARITIME INTERDICTION"
          caption="NAVAL BLOCKADE CHOKED OIL EXPORTS"
          width={1940}
          height={1120}
          startFrom={45}
          loopFrames={120}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(9,9,13,0.92)", border: `4px solid ${V14_RED}`, borderRadius: 24, padding: "28px 44px" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: MONO_FONT, fontSize: 48, fontWeight: 900, color: "#FFFFFF" }}>
            <Anchor size={52} color={V14_RED_BRIGHT} /> STRAIT OF HORMUZ CHOKEPOINT
          </span>
          <span style={{ fontFamily: MONO_FONT, fontSize: 48, fontWeight: 900, color: V14_RED_BRIGHT }}>HALTED</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S11b (1560..1650f): Rial crashed past 3 MILLION per US dollar (ai/rial_crash.jpg + animated FX collapse chart).
 */
export const S11bRialCrash3M: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = useCameraShake(26, 9, 24);
  const millions = interpolate(frame, [8, 52], [1.2, 3.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pathReveal = interpolate(frame, [6, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pts: ReadonlyArray<[number, number]> = [
    [60, 70],
    [220, 95],
    [380, 130],
    [540, 185],
    [700, 290],
    [860, 460],
  ];
  const poly = pts.slice(0, Math.max(2, Math.round(pathReveal * pts.length))).map((p) => p.join(",")).join(" ");

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30, transform: `translate3d(${shake.x}px, ${shake.y}px, 0)` }}>
        <FastCrimsonBackdrop src="images/video14/ai/rial_crash.jpg" opacity={0.58} redWash={0.34} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.62} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 900,
          background: "rgba(9,9,13,0.92)",
          border: `6px solid ${V14_RED}`,
          borderRadius: 34,
          padding: "44px 52px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: V14_RED_BRIGHT }}>
              <TrendingDown size={46} /> IRANIAN RIAL COLLAPSE
            </div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 158, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
              &gt; {millions.toFixed(1)}M / $1
            </div>
          </div>
          <svg width={920} height={500} viewBox="0 0 920 500" style={{ background: "rgba(255,255,255,0.03)", borderRadius: 20 }}>
            <polyline points={poly} fill="none" stroke={V14_RED_BRIGHT} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S12a (1644..1736f): Critics indict STATE WASTE — fan of 4 major internal grid leaks.
 */
export const S12aStateWasteIndictment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leaks = [
    { num: "01", title: "GAS FLARED OFF", tag: "BILLIONS LOST" },
    { num: "02", title: "ILLEGAL CRYPTO", tag: "MASSIVE DRAIN" },
    { num: "03", title: "TOXIC FUEL OIL", tag: "CHOKING SMOG" },
    { num: "04", title: "PIPED EXPORTS", tag: "CASH OVER CITIZENS" },
  ];

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video14/ai/gas_flare.jpg" opacity={0.42} redWash={0.42} />
      <FastNoirAtmosphere alarmPulse={0.48} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 980,
          bottom: 920,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 34,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <Video14Stamp text="MASSIVE STATE WASTE" delay={6} tiltDeg={0} fontSize={88} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          {leaks.map((item, idx) => {
            const pop = spring({ frame: Math.max(0, frame - (14 + idx * 8)), fps, config: SPRING_BOUNCY });
            return (
              <div
                key={item.num}
                style={{
                  borderRadius: 28,
                  background: "rgba(9,9,13,0.92)",
                  border: `5px solid ${V14_RED}`,
                  padding: "46px 40px",
                  transform: `scale(${interpolate(pop, [0, 1], [0.88, 1])})`,
                  opacity: pop,
                }}
              >
                <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: V14_RED_BRIGHT }}>
                  LEAK #{item.num}
                </div>
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 66, fontWeight: 900, color: "#FFFFFF", marginTop: 10 }}>
                  {item.title}
                </div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 800, color: "#FFC43D", marginTop: 12 }}>
                  {item.tag}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S12b (1730..1832f): Billions of cubic meters of gas flared off every year (ai_vid2 + burning counter).
 */
export const S12bGasFlaringBillions: React.FC = () => {
  const frame = useCurrentFrame();
  const cubic = interpolate(frame, [8, 66], [4.2, 18.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30 }}>
        <Loop durationInFrames={120}>
          <OffthreadVideo
            src={staticFile("videos/video-14/ai_clips/ai_vid2.mp4")}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.84)" }}
          />
        </Loop>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.18) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.52} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 910,
          background: "rgba(9,9,13,0.92)",
          border: `6px solid ${V14_RED}`,
          borderRadius: 34,
          padding: "42px 52px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFC43D" }}>
          <Flame size={46} /> ANNUAL GAS FLARING
        </div>
        <div style={{ fontFamily: JAKARTA_FONT, fontSize: 152, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94, marginTop: 10 }}>
          {cubic.toFixed(1)}B m³ BURNED
        </div>
      </div>
    </AbsoluteFill>
  );
};
