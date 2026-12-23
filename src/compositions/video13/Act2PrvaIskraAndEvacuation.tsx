import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Droplets, Home } from "lucide-react";
import { SPRING_BOUNCY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalGlobe3D, useCameraShake } from "../video9/Video9Visuals";
import {
  FastCrimsonBackdrop,
  FastNoirAtmosphere,
  V13_PAPER,
  V13_RED,
  V13_RED_BRIGHT,
  Video13ClipCard,
  Video13Stamp,
} from "./Video13Visuals";

export const S5aPrvaIskraPlant: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 6), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/plates/artifact_img1.jpg" opacity={0.44} redWash={0.34} />
      <div
        style={{
          position: "absolute",
          left: 130,
          right: 130,
          top: 900,
          bottom: 880,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Video13ClipCard
          src="videos/video-13/clips/artifact_vid1.mp4"
          tag="BARIČ • SERBIA"
          caption="STATE-OWNED PRVA ISKRA EXPLOSIVES PLANT"
          startFrom={96}
          loopFrames={120}
          width={1840}
          height={1120}
        />

        <div
          style={{
            width: 1840,
            height: 760,
            padding: "52px 54px",
            background: "rgba(9,9,13,0.94)",
            border: `5px solid ${V13_RED}`,
            borderRadius: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 32,
            opacity: pop,
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: "#FECDD3", letterSpacing: 2.5 }}>
            STATE DEFENSE FACILITY
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 156, fontWeight: 900, lineHeight: 0.92, color: "#FFFFFF" }}>
            PRVA ISKRA
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: V13_RED_BRIGHT }}>
            BARIČ STRATEGIC INDUSTRIAL SITE
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.32} />
    </AbsoluteFill>
  );
};

export const S5bRareTNTFacility: React.FC = () => {
  const frame = useCurrentFrame();
  const globeLon = interpolate(frame, [0, 142], [-28, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/ai/artillery_crates.jpg" opacity={0.44} redWash={0.34} />

      <div style={{ position: "absolute", left: "50%", top: 580, transform: "translateX(-50%)", opacity: 0.9 }}>
        <TacticalGlobe3D
          size={1880}
          rotateLon={globeLon}
          rotateLat={-36}
          highlightSet={new Set(["688"])}
          pins={[{ coords: [20.32, 44.65], label: "PRVA ISKRA • TNT", active: true }]}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 130,
          right: 130,
          bottom: 880,
          height: 820,
          display: "grid",
          gridTemplateColumns: "0.85fr 1.15fr",
          gap: 36,
        }}
      >
        <div style={{ borderRadius: 30, overflow: "hidden", border: "5px solid #FFFFFF" }}>
          <Img
            src={staticFile("images/video13/ai/artillery_crates.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        <div
          style={{
            padding: "50px 44px",
            background: V13_RED,
            border: "5px solid #FFFFFF",
            borderRadius: 30,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFE4E6" }}>RARE GLOBAL SUPPLIER</div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 108, fontWeight: 900, lineHeight: 0.94, color: "#FFFFFF" }}>
            MILITARY TNT
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFFFFF" }}>FEW FACILITIES WORLDWIDE</div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.3} />
    </AbsoluteFill>
  );
};

export const S6aTenExplosions: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = useCameraShake(22, 6, 20);
  const shake2 = useCameraShake(78, 6, 20);
  const blasts = Math.round(interpolate(frame, [8, 92], [1, 10], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x + shake2.x}px, ${shake.y + shake2.y}px, 0) rotate(${shake.rot + shake2.rot}deg)`,
      }}
    >
      <FastCrimsonBackdrop src="images/video13/plates/artifact_img1.jpg" opacity={0.56} redWash={0.38} />
      <div
        style={{
          position: "absolute",
          left: 130,
          right: 130,
          top: 900,
          bottom: 880,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            width: 1840,
            height: 1120,
            padding: "64px 56px",
            background: "rgba(9,9,13,0.92)",
            border: "5px solid #FFFFFF",
            borderRadius: 34,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FECDD3", letterSpacing: 2.5 }}>
            WITHIN 15 MINUTES
          </div>
          <div style={{ fontFamily: JAKARTA_FONT, fontSize: 270, fontWeight: 900, lineHeight: 0.86, color: "#FFFFFF" }}>
            {blasts}<span style={{ color: V13_RED }}>+</span> BLASTS
          </div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFFFFF" }}>
            CONSECUTIVE DETONATIONS RIPPED THROUGH SITE
          </div>
        </div>

        {/* Dynamic pulse progression meter */}
        <div
          style={{
            width: 1840,
            height: 760,
            padding: "52px 54px",
            background: "rgba(9,9,13,0.92)",
            border: `5px solid ${V13_RED}`,
            borderRadius: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3" }}>CHAIN REACTION SEQUENCE</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 20 }}>
            {Array.from({ length: 10 }, (_, i) => {
              const lit = i < blasts;
              return (
                <div
                  key={i}
                  style={{
                    height: 360,
                    borderRadius: 18,
                    background: lit ? V13_RED_BRIGHT : "rgba(255,255,255,0.12)",
                    border: lit ? "4px solid #FFFFFF" : "2px solid rgba(255,255,255,0.2)",
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.44} />
    </AbsoluteFill>
  );
};

export const S6bHomesAndWater: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/plates/artifact_img3.jpg" opacity={0.44} redWash={0.3} />
      <div
        style={{
          position: "absolute",
          left: 130,
          right: 130,
          top: 900,
          bottom: 880,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* User artifact image3: shattered residential window overlooking plant smoke */}
        <div style={{ width: 1840, height: 1120, borderRadius: 32, overflow: "hidden", border: "5px solid #FFFFFF", position: "relative" }}>
          <Img
            src={staticFile("images/video13/plates/artifact_img3.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${interpolate(frame, [0, 110], [1.0, 1.09], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
            }}
          />
        </div>

        <div style={{ width: 1840, height: 780, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36 }}>
          <div
            style={{
              padding: "48px 42px",
              background: "rgba(9,9,13,0.94)",
              border: `5px solid ${V13_RED}`,
              borderRadius: 30,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Home size={84} color={V13_RED_BRIGHT} />
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 82, fontWeight: 900, lineHeight: 0.96, color: "#FFFFFF" }}>
              HOMES SHATTERED
            </div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FECDD3" }}>SHOCKWAVE IMPACT</div>
          </div>

          <div
            style={{
              padding: "48px 42px",
              background: V13_RED,
              border: "5px solid #FFFFFF",
              borderRadius: 30,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Droplets size={84} color="#FFFFFF" />
            <div style={{ fontFamily: JAKARTA_FONT, fontSize: 82, fontWeight: 900, lineHeight: 0.96, color: "#FFFFFF" }}>
              WATER POLLUTED
            </div>
            <div style={{ fontFamily: MONO_FONT, fontSize: 40, fontWeight: 900, color: "#FFE4E6" }}>CHEMICAL RUNOFF</div>
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.32} />
    </AbsoluteFill>
  );
};

export const S7Evacuation6000AndMourning: React.FC = () => {
  const frame = useCurrentFrame();
  const isMourning = frame >= 84;
  const evac = Math.round(interpolate(frame, [6, 52], [400, 6000], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/plates/artifact_img5.jpg" opacity={0.42} redWash={0.32} />
      <div
        style={{
          position: "absolute",
          left: 130,
          right: 130,
          top: 900,
          bottom: 880,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* User artifact video2 (9:16): police flashers + residents evacuating onto buses */}
        <Video13ClipCard
          src="videos/video-13/clips/artifact_vid2.mp4"
          tag="BARIČ EVACUATION • LIVE"
          caption={isMourning ? "SERBIA DECLARES NATIONAL MOURNING" : "ALL 6,000 RESIDENTS ORDERED OUT"}
          loopFrames={180}
          width={1840}
          height={1180}
        />

        {!isMourning ? (
          <div
            style={{
              width: 1840,
              height: 700,
              padding: "48px 54px",
              background: V13_RED,
              border: "5px solid #FFFFFF",
              borderRadius: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFE4E6" }}>EMERGENCY EVACUATION</div>
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 186, fontWeight: 900, lineHeight: 0.9, color: "#FFFFFF" }}>
                {evac.toLocaleString()}
              </div>
              <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FFFFFF" }}>RESIDENTS CLEARED OUT</div>
            </div>
            <Video13Stamp text="EVACUATED" delay={26} tiltDeg={-4} fontSize={72} bg="#09090D" />
          </div>
        ) : (
          <div
            style={{
              width: 1840,
              height: 700,
              padding: "48px 54px",
              background: "rgba(9,9,13,0.96)",
              border: "5px solid #FFFFFF",
              borderRadius: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontFamily: MONO_FONT, fontSize: 42, fontWeight: 900, color: "#FECDD3" }}>NATIONAL DECREE</div>
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 152, fontWeight: 900, lineHeight: 0.9, color: "#FFFFFF" }}>
                3 DAYS
              </div>
              <div style={{ fontFamily: JAKARTA_FONT, fontSize: 68, fontWeight: 900, color: V13_RED_BRIGHT }}>OF MOURNING</div>
            </div>
            <div style={{ padding: "24px 44px", background: V13_PAPER, borderRadius: 20, fontFamily: MONO_FONT, fontSize: 46, fontWeight: 900, color: "#09090D" }}>
              SERBIA
            </div>
          </div>
        )}
      </div>

      <FastNoirAtmosphere alarmPulse={0.34} />
    </AbsoluteFill>
  );
};

export const S8BlastVaultFirefighters: React.FC = () => {
  const frame = useCurrentFrame();
  const dangerPct = Math.round(interpolate(frame, [6, 95], [40, 96], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill>
      <FastCrimsonBackdrop src="images/video13/plates/artifact_img4.jpg" opacity={0.44} redWash={0.34} />
      <div
        style={{
          position: "absolute",
          left: 130,
          right: 130,
          top: 900,
          bottom: 880,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* User artifacts image2 & image4 side-by-side: firefighters battling flames at heavy blast vault door */}
        <div style={{ width: 1840, height: 1120, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          <div style={{ borderRadius: 30, overflow: "hidden", border: "4px solid #FFFFFF" }}>
            <Img
              src={staticFile("images/video13/plates/artifact_img2.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${interpolate(frame, [0, 148], [1.0, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
              }}
            />
          </div>
          <div style={{ borderRadius: 30, overflow: "hidden", border: `5px solid ${V13_RED}` }}>
            <Img
              src={staticFile("images/video13/plates/artifact_img4.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${interpolate(frame, [0, 148], [1.08, 1.0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
              }}
            />
          </div>
        </div>

        <div
          style={{
            width: 1840,
            height: 760,
            padding: "48px 54px",
            background: "rgba(9,9,13,0.95)",
            border: `5px solid ${V13_RED}`,
            borderRadius: 32,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 54,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FECDD3" }}>ADJACENT EXPLOSIVES VAULT</div>
              <div style={{ marginTop: 12, fontFamily: JAKARTA_FONT, fontSize: 92, fontWeight: 900, color: "#FFFFFF", lineHeight: 0.98 }}>
                BARELY STOPPED AT VAULT DOOR
              </div>
            </div>
            <Video13Stamp text="CONTAINED" delay={85} tiltDeg={-4} fontSize={70} bg="#059669" />
          </div>

          <div style={{ height: 64, width: "100%", borderRadius: 20, background: "rgba(255,255,255,0.14)", overflow: "hidden", border: "3px solid rgba(255,255,255,0.35)" }}>
            <div style={{ width: `${dangerPct}%`, height: "100%", background: V13_RED_BRIGHT, borderRadius: 16 }} />
          </div>
        </div>
      </div>

      <FastNoirAtmosphere alarmPulse={0.36} />
    </AbsoluteFill>
  );
};
