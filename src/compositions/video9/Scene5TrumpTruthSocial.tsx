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
import { BadgeCheck } from "lucide-react";
import { SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  ISO_AFRICA,
  ISO_ASIA,
  ISO_EUROPE,
  ISO_UKRAINE,
  TacticalAtmosphere,
  TacticalGlobe3D,
  V9_BLACK,
  V9_PAPER,
  V9_RED,
  V9_RED_BRIGHT,
  type GlobeArc,
  type GlobePin,
} from "./Video9Visuals";

/**
 * Scene 5 (1550 -> 1958f):
 * - Verified Donald Trump Portrait Cutout + Enlarged Truth Social Post Mockup
 * - Synchronized 3D Rotating Earth Globe underneath lighting up Asia -> Europe/Ukraine/NATO -> Africa live on voice cue!
 */
export const Scene5TrumpTruthSocial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEnter = spring({ frame, fps, config: SPRING_SNAPPY });

  // Exact region voice cues (relative to scene start 1550f):
  // "force a shutdown" ~125f, "Asia" ~195f, "Europe, including Ukraine and NATO" ~232f, "Africa" ~295f
  const asiaOn = frame >= 188;
  const europeOn = frame >= 228;
  const africaOn = frame >= 292;

  // Globe rotates smoothly from Asia (-105 lon) -> Europe (-18 lon) -> Africa (-18 lon, +8 lat)
  const globeLon = interpolate(
    frame,
    [0, 188, 232, 310, 408],
    [72, -100, -18, -14, 15],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const globeLat = interpolate(
    frame,
    [0, 188, 232, 310],
    [-28, -32, -46, -12],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const highlightSet = new Set<string>();
  if (asiaOn) ISO_ASIA.forEach((id) => highlightSet.add(id));
  if (europeOn) {
    ISO_EUROPE.forEach((id) => highlightSet.add(id));
    highlightSet.add(ISO_UKRAINE);
  }
  if (africaOn) ISO_AFRICA.forEach((id) => highlightSet.add(id));

  const arcs: GlobeArc[] = [];
  if (asiaOn) {
    arcs.push({
      from: [127.0, 37.5],
      to: [-77.05, 38.87],
      progress: interpolate(frame, [188, 228], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    });
  }
  if (europeOn) {
    arcs.push({
      from: [15.0, 50.0],
      to: [-77.05, 38.87],
      progress: interpolate(frame, [228, 275], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    });
  }
  if (africaOn) {
    arcs.push({
      from: [20.0, 6.0],
      to: [-77.05, 38.87],
      progress: interpolate(frame, [292, 345], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    });
  }

  const pins: GlobePin[] = [];
  if (asiaOn) pins.push({ coords: [110.0, 34.0], label: "ASIA" });
  if (europeOn) pins.push({ coords: [20.0, 50.0], label: "EUROPE / NATO" });
  if (africaOn) pins.push({ coords: [18.0, 5.0], label: "AFRICA" });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 56%, rgba(220, 20, 36, 0.36) 0%, ${V9_BLACK} 76%)`,
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile("images/video9/war_room_radar.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.22,
        }}
      />

      {/* Spinning 3D Earth Globe in Lower Center Stage lighting up named continents */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 580,
          transform: `translateX(-50%) scale(${interpolate(frame, [0, 408], [0.96, 1.06])})`,
        }}
      >
        <TacticalGlobe3D
          size={1360}
          rotateLon={globeLon}
          rotateLat={globeLat}
          highlightSet={highlightSet}
          arcs={arcs}
          pins={pins}
        />
      </div>

      {/* Donald Trump Cutout cleanly framed above Truth Social Card */}
      <Img
        src={staticFile("images/video9/trump_cutout.png")}
        style={{
          position: "absolute",
          right: 110,
          top: 760,
          height: 620,
          width: "auto",
          transform: `translateY(${interpolate(cardEnter, [0, 1], [100, 0])}px)`,
          filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.85))",
          WebkitMaskImage:
            "linear-gradient(180deg, #000000 0%, #000000 72%, transparent 100%)",
          maskImage:
            "linear-gradient(180deg, #000000 0%, #000000 72%, transparent 100%)",
        }}
      />

      {/* Enlarged Truth Social Cream Card cleanly positioned in Mid-Upper Safe Zone */}
      <div
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          top: 1270,
          padding: "50px 58px",
          borderRadius: 28,
          background: V9_PAPER,
          color: "#09090B",
          border: "6px solid #09090B",
          boxShadow: "0 32px 100px rgba(0,0,0,0.92)",
          transform: `translateY(${interpolate(cardEnter, [0, 1], [130, 0])}px) scale(${interpolate(frame, [0, 408], [1, 1.03])})`,
        }}
      >
        {/* Profile Header Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "3px solid #D4D4D8",
            paddingBottom: 22,
            marginBottom: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 999,
                overflow: "hidden",
                border: `4px solid ${V9_RED}`,
                background: "#09090B",
              }}
            >
              <Img
                src={staticFile("images/video9/trump_cutout.png")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontFamily: JAKARTA_FONT,
                  fontSize: 44,
                  fontWeight: 900,
                  color: "#09090B",
                }}
              >
                Donald J. Trump
                <BadgeCheck size={38} color={V9_RED} strokeWidth={2.8} />
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 32,
                  fontWeight: 800,
                  color: "#52525B",
                  letterSpacing: 2,
                }}
              >
                TRUTH SOCIAL • DEC 7
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "10px 24px",
              background: V9_RED,
              color: "#FFFFFF",
              fontFamily: MONO_FONT,
              fontSize: 32,
              fontWeight: 900,
              letterSpacing: 2,
            }}
          >
            BACKED THREAT
          </div>
        </div>

        {/* Enlarged Quote with Live Syllable Region Highlights */}
        <div
          style={{
            fontFamily: JAKARTA_FONT,
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.24,
            letterSpacing: -1,
            color: "#09090B",
          }}
        >
          “If the{" "}
          <span
            style={{
              background: frame >= 95 ? "#09090B" : "transparent",
              color: frame >= 95 ? "#FFFFFF" : "#09090B",
              padding: "2px 12px",
            }}
          >
            Democrats force a shutdown,
          </span>{" "}
          we will be forced to move our troops from{" "}
          <span
            style={{
              background: asiaOn ? V9_RED : "transparent",
              color: asiaOn ? "#FFFFFF" : "#09090B",
              padding: "2px 12px",
            }}
          >
            Asia,
          </span>{" "}
          <span
            style={{
              background: europeOn ? V9_RED : "transparent",
              color: europeOn ? "#FFFFFF" : "#09090B",
              padding: "2px 12px",
            }}
          >
            Europe, including Ukraine and NATO,
          </span>{" "}
          <span
            style={{
              background: africaOn ? V9_RED_BRIGHT : "transparent",
              color: africaOn ? "#FFFFFF" : "#09090B",
              padding: "2px 12px",
            }}
          >
            Africa,
          </span>{" "}
          and other parts of the world.”
        </div>
      </div>

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.9) 0%, rgba(7,7,9,0.0) 25%, rgba(7,7,9,0.0) 76%, rgba(7,7,9,0.92) 100%)",
          pointerEvents: "none",
        }}
      />
      <TacticalAtmosphere />
    </AbsoluteFill>
  );
};
