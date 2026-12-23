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
import { Flame, Fuel, Gauge, Lock, MessageSquare, Share2 } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  V14_BLACK,
  V14_PAPER,
  V14_RED,
  V14_RED_BRIGHT,
  Video14ClipCard,
  Video14Stamp,
  useCameraShake,
} from "./Video14Visuals";

/**
 * S6 (800..916f): Unheated student dorms locked down until Dec 21st (University of Tehran gate photo).
 */
export const S6UnheatedDormsLocked: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_SNAPPY });
  const lockSlam = spring({ frame: Math.max(0, frame - 26), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video14/plates/tehran_university.jpg" opacity={0.44} redWash={0.34} />
      <FastNoirAtmosphere alarmPulse={0.4} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 980,
          bottom: 920,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
        }}
      >
        <div
          style={{
            width: 1940,
            height: 1120,
            borderRadius: 34,
            overflow: "hidden",
            border: "6px solid #FFFFFF",
            position: "relative",
            transform: `scale(${interpolate(cardIn, [0, 1], [0.92, 1])})`,
            opacity: cardIn,
            boxShadow: "0 36px 90px rgba(0,0,0,0.88)",
          }}
        >
          <Img
            src={staticFile("images/video14/plates/tehran_university.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.84)" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(7,7,9,0.2) 0%, rgba(7,7,9,0.88) 100%)" }} />

          <div style={{ position: "absolute", top: 36, left: 36, padding: "14px 30px", background: V14_RED, borderRadius: 14, border: "3px solid #FFFFFF", fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFFFFF" }}>
            TEHRAN CAMPUSES
          </div>

          <div
            style={{
              position: "absolute",
              top: "40%",
              left: "50%",
              transform: `translate(-50%, -50%) scale(${interpolate(lockSlam, [0, 1], [1.6, 1])})`,
              opacity: lockSlam,
              width: 280,
              height: 280,
              borderRadius: "50%",
              background: "rgba(9, 9, 13, 0.92)",
              border: `10px solid ${V14_RED_BRIGHT}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 80px rgba(220,20,36,0.7)",
            }}
          >
            <Lock size={142} color="#FFFFFF" strokeWidth={2.8} />
          </div>

          <div style={{ position: "absolute", left: 48, right: 48, bottom: 44 }}>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 96, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.96 }}>
              UNHEATED DORMS LOCKED
            </div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 50, fontWeight: 900, color: "#FFC43D", marginTop: 12 }}>
              CLOSED UNTIL DECEMBER 21
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S7 (910..1020f): Factories hit with 60% power rationing (AI industrial flare clip + giant 60% surge ring).
 */
export const S7Factories60Rationing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pct = Math.round(interpolate(frame, [10, 56], [0, 60], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const enter = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video14/ai/gas_flare.jpg" opacity={0.44} redWash={0.36} />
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
          justifyContent: "space-between",
          gap: 32,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "rgba(9,9,13,0.92)",
            border: `6px solid ${V14_RED}`,
            borderRadius: 34,
            padding: "40px 54px",
            transform: `translateY(${interpolate(enter, [0, 1], [-40, 0])}px)`,
            opacity: enter,
          }}
        >
          <div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: V14_RED_BRIGHT, letterSpacing: 3 }}>
              INDUSTRIAL POWER CUT
            </div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 220, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.9 }}>
              {pct}%
            </div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 64, fontWeight: 900, color: "rgba(255,255,255,0.88)" }}>
              FACTORIES RATIONED
            </div>
          </div>

          <svg width={340} height={340} viewBox="0 0 340 340">
            <circle cx={170} cy={170} r={136} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={34} />
            <circle
              cx={170}
              cy={170}
              r={136}
              fill="none"
              stroke={V14_RED_BRIGHT}
              strokeWidth={34}
              strokeDasharray={`${2 * Math.PI * 136}`}
              strokeDashoffset={`${2 * Math.PI * 136 * (1 - pct / 100)}`}
              transform="rotate(-90 170 170)"
              strokeLinecap="round"
            />
            <Flame x={125} y={120} size={90} color="#FFC43D" />
          </svg>
        </div>

        <Video14ClipCard
          src="videos/video-14/ai_clips/ai_vid2.mp4"
          tag="INDUSTRIAL BLACKOUTS"
          caption="FACTORIES HALTED BY GRID RATIONING"
          width={1940}
          height={1020}
          loopFrames={120}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * S8a (1014..1140f): President Masoud Pezeshkian mocked online posing beside a single desk lamp.
 */
export const S8aPezeshkianDeskLamp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video14/ai/lamp_office.jpg" opacity={0.5} redWash={0.28} />
      <FastNoirAtmosphere alarmPulse={0.34} />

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
        }}
      >
        <div
          style={{
            borderRadius: 36,
            background: "#121218",
            border: "5px solid rgba(255,255,255,0.85)",
            overflow: "hidden",
            boxShadow: "0 36px 90px rgba(0,0,0,0.88)",
            transform: `scale(${interpolate(enter, [0, 1], [0.94, 1])})`,
            opacity: enter,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "30px 42px", background: "#0A0A0E", borderBottom: "3px solid rgba(255,255,255,0.14)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 96, height: 96, borderRadius: "50%", overflow: "hidden", border: `4px solid ${V14_RED}` }}>
                <Img src={staticFile("images/video14/plates/pezeshkian_iraq.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div>
                <div style={{ fontFamily: JAKARTA_FONT, fontSize: 48, fontWeight: 900, color: "#FFFFFF" }}>
                  Masoud Pezeshkian
                </div>
                <div style={{ fontFamily: MONO_FONT, fontSize: 36, fontWeight: 700, color: "rgba(255,255,255,0.62)" }}>
                  @president_iran • TEHRAN OFFICE
                </div>
              </div>
            </div>
            <div style={{ padding: "12px 26px", background: V14_RED, borderRadius: 12, fontFamily: MONO_FONT, fontSize: 36, fontWeight: 900, color: "#FFFFFF" }}>
              MOCKED ONLINE
            </div>
          </div>

          <div style={{ position: "relative", height: 1120, overflow: "hidden", background: "#050507" }}>
            <Img src={staticFile("images/video14/ai/lamp_office.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.84 }} />
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 60% 48%, rgba(255,196,61,0.22) 0%, rgba(5,5,7,0.72) 72%)" }} />
            <Img
              src={staticFile("images/video14/cutouts/pezeshkian_hd.png")}
              style={{
                position: "absolute",
                left: 60,
                bottom: -20,
                height: 1020,
                objectFit: "contain",
                filter: "contrast(1.12) brightness(0.76) sepia(0.14)",
                transform: `scale(${interpolate(frame, [0, 126], [1.0, 1.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
              }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 55%, rgba(5,5,7,0.86) 100%)" }} />
            <div
              style={{
                position: "absolute",
                top: 38,
                right: 40,
                padding: "18px 34px",
                borderRadius: 18,
                background: "rgba(9,9,13,0.92)",
                border: "4px solid #FFC43D",
                fontFamily: JAKARTA_FONT,
                fontSize: 48,
                fontWeight: 900,
                color: "#FFC43D",
              }}
            >
              SINGLE DESK LAMP PHOTO
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "30px 44px", background: "#0A0A0E" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 46 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: V14_RED_BRIGHT }}>
                <MessageSquare size={46} /> 42K BACKLASH
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFFFFF" }}>
                <Share2 size={46} /> VIRAL OUTRAGE
              </span>
            </div>
            <span style={{ fontFamily: MONO_FONT, fontSize: 38, color: "rgba(255,255,255,0.58)" }}>DEC 2026</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S8b (1134..1244f): Editorial Cream Paper Takeover — Accused of "NORMALIZING POVERTY".
 */
export const S8bNormalizingPoverty: React.FC = () => {
  const shake = useCameraShake(16, 10, 26);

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
          gap: 44,
        }}
      >
        <div
          style={{
            width: "100%",
            background: "#FFFFFF",
            border: "8px solid #09090D",
            borderRadius: 36,
            padding: "64px 58px",
            boxShadow: "0 34px 90px rgba(0,0,0,0.18)",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: V14_RED, letterSpacing: 3, marginBottom: 22 }}>
            PUBLIC BACKLASH • SOCIAL FEED
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, color: "#09090D", lineHeight: 1.04 }}>
            “POSING IN THE DARK IS NORMALIZING POVERTY.”
          </div>
        </div>

        <Video14Stamp text="ACCUSED OF BACKLASH" delay={14} tiltDeg={-4} fontSize={90} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * S9 (1238..1332f): Oil giant running on EMPTY — artifact_vid1 Tehran fuel lines + plunging EMPTY gauge.
 */
export const S9RunningOnEmpty: React.FC = () => {
  const frame = useCurrentFrame();
  const needle = interpolate(frame, [6, 52], [-45, -138], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -30, transform: `scale(${interpolate(frame, [0, 94], [1.03, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}>
        <Loop durationInFrames={120}>
          <OffthreadVideo
            src={staticFile("videos/video-14/clips/artifact_vid1.mp4")}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.72)" }}
          />
        </Loop>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.22) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.58} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 910,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(9,9,13,0.92)",
          border: `6px solid ${V14_RED}`,
          borderRadius: 34,
          padding: "40px 54px",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: V14_RED_BRIGHT }}>
            <Fuel size={44} /> OIL SUPERPOWER
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 164, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
            EMPTY
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <Gauge size={170} color={V14_RED_BRIGHT} strokeWidth={2.5} style={{ transform: `rotate(${needle}deg)` }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
