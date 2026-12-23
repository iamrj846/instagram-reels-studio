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
import { evolvePath } from "@remotion/paths";
import { Terminal } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  AttackTimelineRibbon,
  EditorialStampBanner,
  PinboardSubjectCard,
  TacticalAtmosphere,
  V9_BLACK,
  V9_PAPER,
  V9_RED,
  V9_RED_BRIGHT,
  useCameraShake,
} from "./Video10Visuals";

/**
 * Scene 2 (637 -> 1175f, 538f):
 * - 0..265f: Investigation Corkboard with Crimson Pin-Strings linking 4 balanced subject cards in Center Zone!
 *   (Cabcharge -> Airtasker -> Coles -> Flight Centre)
 * - 265..538f: Center-Zone Kinatico Legacy Breach Hero Dossier (laptop_code.jpg + AI highlight + WARNING SHOTS)
 */
export const Scene2NovemberCracks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bNov27 = 265;
  const phase = frame < bNov27 ? 0 : 1;

  const cards = [
    { title: "CABCHARGE", sub: "TAXI NETWORK", img: "images/video10/subjects/taxi.jpg", enterAt: 70 },
    { title: "AIRTASKER", sub: "WORK PLATFORM", img: "images/video10/subjects/laptop_code.jpg", enterAt: 118 },
    { title: "COLES", sub: "GROCERY STORES", img: "images/video10/subjects/supermarket.jpg", enterAt: 148 },
    { title: "FLIGHT CENTRE", sub: "BOOKING PORTAL", img: "images/video10/subjects/airline.jpg", enterAt: 174 },
  ];

  // Exact thumbtack centers inside 1880px wide 2x2 grid (col1 x=458, col2 x=1422; row1 y=43, row2 y=647)
  const path1 = "M 458 43 L 1422 43";
  const path2 = "M 1422 43 L 458 647";
  const path3 = "M 458 647 L 1422 647";
  const string1 = evolvePath(
    interpolate(frame, [120, 145], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    path1,
  );
  const string2 = evolvePath(
    interpolate(frame, [150, 175], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    path2,
  );
  const string3 = evolvePath(
    interpolate(frame, [176, 205], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    path3,
  );

  const kinaticoPop = spring({ frame: frame - bNov27, fps, config: SPRING_SNAPPY });
  const warningPop = spring({ frame: frame - (bNov27 + 195), fps, config: SPRING_BOUNCY });
  const highlightProg = interpolate(frame, [bNov27 + 65, bNov27 + 125], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeWarn = useCameraShake(bNov27 + 195, 6, 18);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: V9_BLACK,
        overflow: "hidden",
        transform: `translate(${shakeWarn.x}px, ${shakeWarn.y}px)`,
      }}
    >
      <Img
        src={staticFile("images/video10/server_rack_crimson.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.36,
          transform: `scale(${interpolate(frame, [0, 538], [1.03, 1.15])})`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.45) 28%, rgba(7,7,9,0.94) 94%)",
          pointerEvents: "none",
        }}
      />

      {/* PHASE 0: INVESTIGATION CORKBOARD GRID IN CENTER ZONE (y = 1020..2260) */}
      {phase === 0 && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 1020,
            height: 1240,
          }}
        >
          {/* Pinboard Red String Threads connecting the cards */}
          <svg
            width={1880}
            height={1200}
            viewBox="0 0 1880 1200"
            style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 5 }}
          >
            {[
              { d: path1, st: string1 },
              { d: path2, st: string2 },
              { d: path3, st: string3 },
            ].map(({ d, st }, idx) => (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke={V9_RED_BRIGHT}
                strokeWidth={7}
                strokeDasharray={st.strokeDasharray}
                strokeDashoffset={st.strokeDashoffset}
                opacity={0.9}
              />
            ))}
          </svg>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "44px 48px",
              position: "relative",
              zIndex: 2,
            }}
          >
            {cards.map((c, idx) => {
              const show = frame >= c.enterAt;
              const pop = spring({
                frame: frame - c.enterAt,
                fps,
                config: SPRING_SNAPPY,
              });
              return (
                <div key={c.title} style={{ opacity: show ? 1 : 0.12 }}>
                  <PinboardSubjectCard
                    title={c.title}
                    subtitle={c.sub}
                    imagePath={c.img}
                    badge={show ? "HIT" : "NOV"}
                    badgeCrimson={show}
                    width={916}
                    height={560}
                    scale={show ? interpolate(pop, [0, 1], [1.06, 1]) : 0.96}
                    translateY={idx % 2 === 0 ? 0 : 12}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PHASE 1: NOV 27 KINATICO TALL HERO DOSSIER IN CENTER ZONE (y = 1040..2260) */}
      {phase === 1 && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 1040,
            height: 1220,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 36,
          }}
        >
          <div
            style={{
              width: "100%",
              borderRadius: 28,
              background: V9_PAPER,
              color: "#09090B",
              border: "6px solid #09090B",
              overflow: "hidden",
              boxShadow: "0 34px 100px rgba(0,0,0,0.92)",
              transform: `translateY(${interpolate(kinaticoPop, [0, 1], [110, 0])}px)`,
            }}
          >
            {/* Photo Header inside Tall Hero Card */}
            <div style={{ position: "relative", height: 420, width: "100%", overflow: "hidden" }}>
              <Img
                src={staticFile("images/video10/subjects/laptop_code.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(7,7,9,0.25) 0%, rgba(9,9,11,0.88) 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 48,
                  bottom: 28,
                  right: 48,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <Terminal size={50} color={V9_RED_BRIGHT} strokeWidth={2.8} />
                  <span style={{ fontFamily: MONO_FONT, fontSize: 44, fontWeight: 900, color: "#FFFFFF", letterSpacing: 2 }}>
                    KINATICO LEGACY PLATFORM
                  </span>
                </div>
                <span
                  style={{
                    padding: "10px 26px",
                    background: V9_RED,
                    color: "#FFFFFF",
                    fontFamily: MONO_FONT,
                    fontSize: 38,
                    fontWeight: 900,
                  }}
                >
                  NOV 27
                </span>
              </div>
            </div>

            <div style={{ padding: "44px 56px" }}>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 82,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  letterSpacing: -1.5,
                  color: "#09090B",
                }}
              >
                Confirmed:{" "}
                <span
                  style={{
                    background: highlightProg > 0.2 ? V9_RED : "rgba(220,20,36,0.16)",
                    color: highlightProg > 0.2 ? "#FFFFFF" : "#09090B",
                    padding: "2px 18px",
                    whiteSpace: "nowrap",
                  }}
                >
                  External AI Agents
                </span>{" "}
                breached a{" "}
                <span
                  style={{
                    background: highlightProg > 0.65 ? "#09090B" : "transparent",
                    color: highlightProg > 0.65 ? "#FFFFFF" : "#09090B",
                    padding: "2px 14px",
                  }}
                >
                  legacy platform.
                </span>
              </div>
            </div>
          </div>

          {frame >= bNov27 + 195 && (
            <EditorialStampBanner
              text="WARNING SHOTS"
              variant="crimson"
              tiltDeg={-2.6}
              fontSize={98}
              scale={interpolate(warningPop, [0, 1], [1.22, 1])}
            />
          )}
        </div>
      )}

      <AttackTimelineRibbon
        activeStage={phase === 0 ? "NOV" : "NOV27"}
        statsLabel={phase === 0 ? "4 FIRMS HIT IN NOV" : "FIRST AI BREACH"}
      />
      <TacticalAtmosphere />
    </AbsoluteFill>
  );
};
