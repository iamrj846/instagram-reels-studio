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
import { Building2, Factory, Flame, GraduationCap, PowerOff } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalGlobe3D } from "../video9/Video9Visuals";
import {
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  FullScreenIranShutdownMap,
  V14_BLACK,
  V14_PAPER,
  V14_RED,
  V14_RED_BRIGHT,
  Video14Stamp,
  useCameraShake,
} from "./Video14Visuals";

const ISO_IRAN = new Set(["364"]);
const ISO_MIDEAST_NEIGHBORS = new Set(["368", "792", "682", "586", "004", "795", "634", "784"]);

/**
 * S1a (0..92f): Full-bleed drone footage over LNG tanks + Energy Superpower hook.
 */
export const S1aSuperpowerHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame: Math.max(0, frame - 8), fps, config: SPRING_BOUNCY });
  const scale = interpolate(frame, [0, 92], [1.02, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -40, transform: `scale(${scale})` }}>
        <Loop durationInFrames={120}>
          <OffthreadVideo
            src={staticFile("videos/video-14/clips/artifact_vid3.mp4")}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.84)" }}
          />
        </Loop>
      </div>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.22) 28%, rgba(7,7,9,0.34) 72%, rgba(7,7,9,0.92) 100%)",
        }}
      />
      <FastNoirAtmosphere alarmPulse={0.32} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 920,
          display: "flex",
          flexDirection: "column",
          gap: 24,
          transform: `scale(${interpolate(slam, [0, 1], [1.14, 1])})`,
          opacity: slam,
        }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: 18, alignSelf: "flex-start", padding: "14px 32px", borderRadius: 16, background: V14_RED, border: "4px solid #FFFFFF" }}>
          <Flame size={44} color="#FFFFFF" strokeWidth={2.8} />
          <span style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFFFFF", letterSpacing: 3 }}>
            ENERGY SUPERPOWER
          </span>
        </div>
        <div
          style={{
            fontFamily: JAKARTA_FONT,
            fontSize: 164,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 0.92,
            letterSpacing: -4,
            textShadow: "0 20px 60px rgba(0,0,0,0.95)",
          }}
        >
          #2 GAS RESERVES ON EARTH
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S1b (86..186f): Shut down TWICE in 4 DAYS — animated city grid blackout switch.
 */
export const S1bShutdownTwice: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shake = useCameraShake(24, 9, 26);
  const switchFlip = spring({ frame: Math.max(0, frame - 20), fps, config: SPRING_BOUNCY });
  const offProgress = interpolate(switchFlip, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgBrightness = interpolate(offProgress, [0, 1], [0.76, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -30,
          transform: `translate3d(${shake.x}px, ${shake.y}px, 0) scale(${interpolate(frame, [0, 100], [1.04, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
        }}
      >
        <Img
          src={staticFile("images/video14/plates/artifact_img3.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: `brightness(${bgBrightness}) contrast(1.18)` }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.22) 32%, rgba(7,7,9,0.9) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.55} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 980,
          bottom: 900,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 54,
        }}
      >
        {/* Interactive Breaker Switch */}
        <div
          style={{
            width: 820,
            height: 320,
            borderRadius: 160,
            background: offProgress > 0.5 ? V14_RED : "#193026",
            border: "10px solid #FFFFFF",
            padding: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            boxShadow: offProgress > 0.5 ? "0 0 90px rgba(220,20,36,0.72)" : "0 24px 60px rgba(0,0,0,0.8)",
          }}
        >
          <span style={{ marginLeft: 44, fontFamily: MONO_FONT, fontSize: 64, fontWeight: 900, color: "#FFFFFF" }}>
            {offProgress > 0.5 ? "BLACKOUT" : "ONLINE"}
          </span>
          <div
            style={{
              width: 248,
              height: 248,
              borderRadius: "50%",
              background: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `translateX(${interpolate(offProgress, [0, 1], [-480, 0])}px)`,
              boxShadow: "0 14px 36px rgba(0,0,0,0.6)",
            }}
          >
            <PowerOff size={118} color={offProgress > 0.5 ? V14_RED : "#09090D"} strokeWidth={3} />
          </div>
        </div>

        <Video14Stamp text="SHUT DOWN 2X IN 4 DAYS" delay={26} tiltDeg={-3} fontSize={88} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * S2 (180..298f): 3D Tactical Globe locking onto Iran's world #2 gas reserves.
 */
export const S2SecondLargestGasGlobe: React.FC = () => {
  const frame = useCurrentFrame();
  const rotLon = interpolate(frame, [0, 118], [-32, -53.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotLat = interpolate(frame, [0, 118], [-22, -32.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tcf = Math.round(interpolate(frame, [10, 72], [200, 1200], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video14/plates/tehran_skyline.jpg" opacity={0.34} redWash={0.38} />
      <FastNoirAtmosphere alarmPulse={0.34} />

      <div style={{ position: "absolute", left: 150, top: 940 }}>
        <TacticalGlobe3D
          size={1860}
          rotateLon={rotLon}
          rotateLat={rotLat}
          rollDeg={-10}
          highlightSet={ISO_IRAN}
          secondarySet={ISO_MIDEAST_NEIGHBORS}
          pins={[{ coords: [53.6, 32.4], label: "IRAN (#2 GAS)", active: true }]}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          bottom: 900,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          background: "rgba(9,9,13,0.9)",
          border: `5px solid ${V14_RED}`,
          borderRadius: 32,
          padding: "42px 54px",
        }}
      >
        <div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: V14_RED_BRIGHT, letterSpacing: 2 }}>
            GLOBAL NATURAL GAS RANK
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 156, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.95 }}>
            #2 IN WORLD
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 800, color: "rgba(255,255,255,0.72)" }}>
            RESERVES
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 96, fontWeight: 900, color: "#FFC43D" }}>
            {tcf.toLocaleString()} TCF
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S3a (292..400f): Offices, Schools & Factories shut off sequentially to keep freezing homes warm.
 */
export const S3aClosedToKeepWarm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { label: "OFFICES", delay: 18, Icon: Building2 },
    { label: "SCHOOLS", delay: 38, Icon: GraduationCap },
    { label: "FACTORIES", delay: 56, Icon: Factory },
  ];

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video14/plates/artifact_img1.jpg" opacity={0.62} redWash={0.22} />
      <FastNoirAtmosphere alarmPulse={0.35} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 900,
          display: "flex",
          gap: 28,
        }}
      >
        {items.map(({ label, delay, Icon }) => {
          const on = spring({ frame: Math.max(0, frame - delay), fps, config: SPRING_BOUNCY });
          const tripped = frame >= delay;
          return (
            <div
              key={label}
              style={{
                flex: 1,
                borderRadius: 28,
                background: tripped ? "rgba(220, 20, 36, 0.94)" : "rgba(12, 12, 16, 0.9)",
                border: `5px solid ${tripped ? "#FFFFFF" : "rgba(255,255,255,0.28)"}`,
                padding: "38px 28px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
                transform: `scale(${tripped ? interpolate(on, [0, 1], [1.12, 1]) : 1})`,
                boxShadow: "0 24px 60px rgba(0,0,0,0.85)",
              }}
            >
              <Icon size={76} color="#FFFFFF" strokeWidth={2.5} />
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 54, fontWeight: 900, color: "#FFFFFF", letterSpacing: 1 }}>
                {label}
              </div>
              <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: tripped ? "#FFE8E8" : "rgba(255,255,255,0.55)" }}>
                {tripped ? "CLOSED" : "ACTIVE"}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * S3b (394..494f): Public Fury across freezing fuel queues (artifact_img2.jpg).
 */
export const S3bSparkingFury: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = useCameraShake(22, 10, 28);
  const scale = interpolate(frame, [0, 100], [1.03, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: -40, transform: `translate3d(${shake.x}px, ${shake.y}px, 0) scale(${scale})` }}>
        <Img
          src={staticFile("images/video14/plates/artifact_img2.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.16) brightness(0.76)" }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.16) 28%, rgba(7,7,9,0.92) 100%)" }} />
      </div>
      <FastNoirAtmosphere alarmPulse={0.62} />

      <div style={{ position: "absolute", left: 110, right: 110, bottom: 920, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 26 }}>
        <Video14Stamp text="NATIONWIDE FURY" delay={14} tiltDeg={-4} fontSize={106} />
        <div style={{ fontFamily: MONO_FONT, fontSize: 48, fontWeight: 900, color: "#FFFFFF", background: "rgba(9,9,13,0.88)", padding: "18px 34px", borderRadius: 16, borderLeft: `10px solid ${V14_RED}` }}>
          WINTER FUEL LINES ACROSS IRAN
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S4a (488..586f): Interactive December 9th & December 12th calendar flip cards.
 */
export const S4aDec9And12Orders: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam1 = spring({ frame: Math.max(0, frame - 12), fps, config: SPRING_BOUNCY });
  const slam2 = spring({ frame: Math.max(0, frame - 34), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill style={{ background: V14_PAPER, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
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
          alignItems: "center",
          justifyContent: "space-between",
          gap: 50,
        }}
      >
        {[
          { day: "09", s: slam1, tag: "SHUTDOWN #1" },
          { day: "12", s: slam2, tag: "SHUTDOWN #2" },
        ].map((card) => (
          <div
            key={card.day}
            style={{
              flex: 1,
              height: 980,
              borderRadius: 42,
              background: "#FFFFFF",
              border: "8px solid #09090D",
              boxShadow: "0 36px 80px rgba(0,0,0,0.22)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transform: `scale(${interpolate(card.s, [0, 1], [1.14, 1])})`,
              opacity: card.s,
            }}
          >
            <div style={{ background: V14_RED, padding: "42px 32px", textAlign: "center", borderBottom: "8px solid #09090D" }}>
              <span style={{ fontFamily: JAKARTA_FONT, fontSize: 78, fontWeight: 900, color: "#FFFFFF", letterSpacing: 4 }}>
                DECEMBER
              </span>
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28 }}>
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 330, fontWeight: 900, color: "#09090D", lineHeight: 0.88 }}>
                {card.day}
              </div>
              <div style={{ padding: "18px 42px", background: "#09090D", borderRadius: 16 }}>
                <span style={{ fontFamily: MONO_FONT, fontSize: 48, fontWeight: 900, color: V14_RED_BRIGHT, letterSpacing: 3 }}>
                  {card.tag}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/**
 * S4b (580..682f): Cut energy consumption by 20% dial & shockwave.
 */
export const S4bCut20Percent: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.round(interpolate(frame, [10, 62], [0, 20], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const arc = interpolate(frame, [10, 62], [0, 0.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <FastCrimsonBackdrop src="images/video14/plates/tehran_skyline.jpg" opacity={0.4} redWash={0.44} />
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
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
        }}
      >
        <div style={{ position: "relative", width: 920, height: 920, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={920} height={920} viewBox="0 0 920 920" style={{ position: "absolute", inset: 0 }}>
            <circle cx={460} cy={460} r={390} fill="rgba(9,9,13,0.82)" stroke="rgba(255,255,255,0.16)" strokeWidth={54} />
            <circle
              cx={460}
              cy={460}
              r={390}
              fill="none"
              stroke={V14_RED_BRIGHT}
              strokeWidth={54}
              strokeDasharray={`${2 * Math.PI * 390}`}
              strokeDashoffset={`${2 * Math.PI * 390 * (1 - arc)}`}
              transform="rotate(-90 460 460)"
              strokeLinecap="round"
            />
          </svg>
          <div style={{ textAlign: "center", zIndex: 2 }}>
            <div style={{ fontFamily: MONO_FONT, fontSize: 52, fontWeight: 900, color: V14_RED_BRIGHT, letterSpacing: 4 }}>
              MANDATORY CUT
            </div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 280, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.92 }}>
              -{pct}%
            </div>
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 64, fontWeight: 900, color: "rgba(255,255,255,0.88)" }}>
              ENERGY DEMAND
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * S5 (676..806f): Full-Screen Dynamic Iran Map showing 29 of 31 provinces closed & classes online.
 */
export const S5TwentyNineProvincesMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const count = Math.round(interpolate(frame, [8, 62], [1, 29], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const cardIn = spring({ frame: Math.max(0, frame - 18), fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ background: V14_BLACK, overflow: "hidden" }}>
      <FullScreenIranShutdownMap zoomMax={1.16} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,7,9,0.88) 0%, rgba(7,7,9,0.12) 26%, rgba(7,7,9,0.14) 72%, rgba(7,7,9,0.92) 100%)", pointerEvents: "none" }} />
      <FastNoirAtmosphere alarmPulse={0.42} />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 900,
          display: "flex",
          alignItems: "center",
          gap: 36,
          background: "rgba(9,9,13,0.92)",
          border: `5px solid ${V14_RED}`,
          borderRadius: 32,
          padding: "34px 44px",
          transform: `translateY(${interpolate(cardIn, [0, 1], [60, 0])}px)`,
          opacity: cardIn,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: V14_RED_BRIGHT, letterSpacing: 2 }}>
            CLASSES ONLINE NATIONWIDE
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 146, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.94 }}>
            {count} / 31
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 54, fontWeight: 800, color: "rgba(255,255,255,0.88)" }}>
            IRAN PROVINCES SHUT
          </div>
        </div>
        <div style={{ width: 340, height: 340, borderRadius: 24, overflow: "hidden", border: "4px solid #FFFFFF" }}>
          <Img src={staticFile("images/video14/plates/artifact_img3.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
