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
import { Cpu, ShieldAlert, Skull, Zap } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  FullScreenIranExportTrailMap,
  V14_BLACK,
  V14_PAPER,
  V14_RED,
  V14_RED_BRIGHT,
  Video14Stamp,
  useCameraShake,
} from "./Video14Visuals";

/**
 * S13 (1826..1912f): Unauthorized crypto-mining farms draining power (ai_vid3.mp4).
 */
export const S13CryptoMiningDrain: React.FC = () => {
  const frame = useCurrentFrame();
  const load = Math.round(interpolate(frame, [6, 56], [42, 98], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30 }}>
        <Loop durationInFrames={120}>
          <OffthreadVideo
            src={staticFile("videos/video-14/ai_clips/ai_vid3.mp4")}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.18) brightness(0.84)" }}
          />
        </Loop>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.18) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.58} />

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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: V14_RED_BRIGHT }}>
            <Cpu size={46} /> ILLEGAL CRYPTO MINING
          </span>
          <span style={{ fontFamily: MONO_FONT, fontSize: 48, fontWeight: 900, color: "#FFC43D" }}>{load}% LOAD</span>
        </div>
        <div style={{ width: "100%", height: 52, borderRadius: 26, background: "rgba(255,255,255,0.12)", overflow: "hidden", border: "3px solid rgba(255,255,255,0.28)" }}>
          <div style={{ width: `${load}%`, height: "100%", background: `linear-gradient(90deg, ${V14_RED} 0%, #FFC43D 100%)` }} />
        </div>
        <div style={{ fontFamily: JAKARTA_FONT, fontSize: 96, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.0, marginTop: 22 }}>
          DRAINING PUBLIC GRID
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S14a (1906..1982f): Toxic mazut fuel oil choking Iranian cities (tehran_skyline.jpg + toxic smog hazard meter).
 */
export const S14aToxicFuelOilSmog: React.FC = () => {
  const frame = useCurrentFrame();
  const aqi = Math.round(interpolate(frame, [6, 52], [180, 412], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video14/plates/tehran_skyline.jpg" opacity={0.62} startScale={1.04} endScale={1.14} redWash={0.44} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 60%, rgba(168,94,28,0.28) 0%, transparent 70%)", pointerEvents: "none" }} />
      <FastNoirAtmosphere alarmPulse={0.55} />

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
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFC43D" }}>
            <Skull size={46} /> TOXIC FUEL OIL (MAZUT)
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 116, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
            CHOKING CITIES
          </div>
        </div>
        <div style={{ textAlign: "right", padding: "24px 38px", borderRadius: 24, background: V14_RED, border: "4px solid #FFFFFF" }}>
          <div style={{ fontFamily: MONO_FONT, fontSize: 34, fontWeight: 900, color: "#FFE8E8" }}>AQI HAZARD</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 112, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>{aqi}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S14b (1976..2074f): Full-Screen Animated Pipeline Trail Map pumping gas to Turkey & Iraq + authentic summit photo.
 */
export const S14bTurkeyIraqGasTrailMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame: Math.max(0, frame - 12), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <FullScreenIranExportTrailMap />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.12) 26%, rgba(7,7,9,0.14) 72%, rgba(7,7,9,0.92) 100%)", pointerEvents: "none" }} />
      <FastNoirAtmosphere alarmPulse={0.44} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 900,
          background: "rgba(9,9,13,0.92)",
          border: `5px solid ${V14_RED}`,
          borderRadius: 32,
          padding: "32px 42px",
          display: "flex",
          alignItems: "center",
          gap: 34,
          transform: `translateY(${interpolate(cardIn, [0, 1], [50, 0])}px)`,
          opacity: cardIn,
        }}
      >
        <div style={{ width: 420, height: 300, borderRadius: 22, overflow: "hidden", border: "4px solid #FFFFFF", flexShrink: 0 }}>
          <Img src={staticFile("images/video14/plates/pezeshkian_iraq.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FFC43D", letterSpacing: 2 }}>
            PIPELINES KEEP FLOWING
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 88, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.98, marginTop: 8 }}>
            EXPORTED TO TURKEY &amp; IRAQ
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: V14_RED_BRIGHT, marginTop: 10 }}>
            SOLD ABROAD FOR HARD CASH
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S15 (2068..2162f): Cream paper official communiqué ("COLD WEATHER & FLU") + OFFICIAL EXCUSE stamp.
 */
export const S15ColdWeatherExcuse: React.FC = () => {
  const shake = useCameraShake(24, 9, 22);

  return (
    <AbsoluteFill style={{ background: V14_PAPER, overflow: "hidden" }}>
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
          top: 980,
          bottom: 920,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 38,
        }}
      >
        <div
          style={{
            width: "100%",
            background: "#FFFFFF",
            border: "8px solid #09090D",
            borderRadius: 34,
            padding: "46px 52px",
            display: "flex",
            alignItems: "center",
            gap: 40,
            boxShadow: "0 30px 80px rgba(0,0,0,0.18)",
          }}
        >
          <div style={{ width: 420, height: 420, borderRadius: 24, overflow: "hidden", border: "5px solid #09090D", flexShrink: 0 }}>
            <Img src={staticFile("images/video14/plates/artifact_img1.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: V14_RED, letterSpacing: 2 }}>
              TEHRAN STATEMENT
            </div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 96, fontWeight: 900, color: "#09090D", lineHeight: 1.0, marginTop: 12 }}>
              “COLD WEATHER &amp; SEASONAL FLU.”
            </div>
          </div>
        </div>

        <Video14Stamp text="OFFICIAL EXCUSE" delay={20} tiltDeg={-4} fontSize={94} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * S16a (2156..2272f): Students suspect emptying campuses to crush protests (artifact_img5.jpg + red/blue sirens).
 */
export const S16aCrushProtests: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = useCameraShake(22, 10, 26);
  const strobeRed = 0.25 + 0.22 * Math.sin(frame * 0.45);
  const strobeBlue = 0.22 + 0.18 * Math.cos(frame * 0.45);

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30, transform: `translate3d(${shake.x}px, ${shake.y}px, 0) scale(${interpolate(frame, [0, 116], [1.03, 1.14], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}>
        <Img
          src={staticFile("images/video14/plates/artifact_img5.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.82)" }}
        />
        <AbsoluteFill
          style={{
            background: `linear-gradient(90deg, rgba(220,20,36,${strobeRed}) 0%, transparent 45%, rgba(28,110,255,${strobeBlue}) 100%)`,
          }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.16) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.62} />

      <div style={{ position: "absolute", left: 110, right: 110, bottom: 920, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24 }}>
        <Video14Stamp text="PRE-EMPTIVE LOCKDOWN" delay={14} tiltDeg={-3} fontSize={84} />
        <div style={{ background: "rgba(9,9,13,0.92)", borderLeft: `10px solid ${V14_RED}`, borderRadius: 18, padding: "24px 38px", fontFamily: JAKARTA_FONT, fontSize: 66, fontWeight: 900, color: "#FFFFFF" }}>
          EMPTYING CAMPUSES TO CRUSH PROTESTS
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S16b (2266..2352f): Meanwhile military bases stay FULLY POWERED inside dark cities (ai_vid4.mp4).
 */
export const S16bMilitaryBasesPowered: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30, transform: `scale(${interpolate(frame, [0, 86], [1.02, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}>
        <Loop durationInFrames={120}>
          <OffthreadVideo
            src={staticFile("videos/video-14/ai_clips/ai_vid4.mp4")}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16)" }}
          />
        </Loop>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.16) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.48} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 910,
          display: "flex",
          gap: 28,
        }}
      >
        <div style={{ flex: 1, background: "rgba(9,9,13,0.94)", border: "4px solid rgba(255,255,255,0.28)", borderRadius: 28, padding: "36px 40px" }}>
          <div style={{ fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "rgba(255,255,255,0.65)" }}>CITIZEN HOMES</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, color: "rgba(255,255,255,0.52)", marginTop: 8 }}>BLACKOUT</div>
        </div>
        <div style={{ flex: 1, background: "rgba(9,9,13,0.94)", border: "6px solid #FFC43D", borderRadius: 28, padding: "36px 40px", boxShadow: "0 0 60px rgba(255,196,61,0.35)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: MONO_FONT, fontSize: 38, fontWeight: 900, color: "#FFC43D" }}>
            <Zap size={40} /> MILITARY BASES
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, color: "#FFFFFF", marginTop: 8 }}>100% LIT</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S17 (2346..2505f): Vibrant Crimson Verdict — War & Sanctions vs Regime Mismanagement.
 */
export const S17WarVsMismanagementCloser: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftIn = spring({ frame: Math.max(0, frame - 10), fps, config: SPRING_BOUNCY });
  const rightIn = spring({ frame: Math.max(0, frame - 36), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ background: V14_RED, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video14/plates/tehran_skyline.jpg" opacity={0.28} redWash={0.58} />
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(220,20,36,0.14) 0px, rgba(220,20,36,0.14) 2px, transparent 2px, transparent 10px)",
          pointerEvents: "none",
        }}
      />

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
          gap: 38,
        }}
      >
        <div
          style={{
            background: "#09090D",
            border: "6px solid #FFFFFF",
            borderRadius: 34,
            padding: "56px 56px",
            transform: `scale(${interpolate(leftIn, [0, 1], [0.92, 1])})`,
            opacity: leftIn,
            boxShadow: "0 28px 80px rgba(0,0,0,0.65)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFC43D" }}>
            <ShieldAlert size={48} /> EXTERNAL PRESSURE
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 120, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96, marginTop: 12 }}>
            WAR &amp; SANCTIONS
          </div>
        </div>

        <div style={{ textAlign: "center" }}>
          <span style={{ display: "inline-block", padding: "16px 54px", borderRadius: 99, background: V14_RED, border: "5px solid #FFFFFF", fontFamily: MONO_FONT, fontSize: 54, fontWeight: 900, color: "#FFFFFF", letterSpacing: 4 }}>
            OR
          </span>
        </div>

        <div
          style={{
            background: "#09090D",
            border: `6px solid ${V14_RED_BRIGHT}`,
            borderRadius: 34,
            padding: "56px 56px",
            transform: `scale(${interpolate(rightIn, [0, 1], [0.92, 1])})`,
            opacity: rightIn,
            boxShadow: "0 28px 80px rgba(220,20,36,0.45)",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: V14_RED_BRIGHT }}>
            INTERNAL COLLAPSE
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.98, marginTop: 12 }}>
            REGIME MISMANAGEMENT?
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
