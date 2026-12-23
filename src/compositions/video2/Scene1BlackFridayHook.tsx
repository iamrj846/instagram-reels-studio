import React from "react";
import { Globe, Lock, Radar, Search } from "lucide-react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AnimatedCursor,
  BlackExplainerScene,
  MicroStatCard,
  NewsClipping,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { DarkCard, DarkPill, SCALE_4K } from "./Video2Shared";

/**
 * Scene 1 (0.00s - 19.00s / local frames 0 - 580):
 *   Beat 1 (0 - 258f): Instant cover-ready Black Friday shutdown + large $5.9B Bank Padlock
 *   Beat 2 (258 - 391f): Larger interactive browser/search lookup revealing United Fidelity Bank -> SEIZED
 *   Beat 3 (391 - 580f): Hollowed bank cutaway + Branch Lobby Radar ("0 Panic. 0 Bank Run.")
 */
export const Scene1BlackFridayHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 258 ? 1 : frame < 391 ? 2 : 3;

  const lockPulse = 1 + Math.sin(frame / 9) * 0.015;

  // Beat 2 typing animation ("United Fidelity Bank")
  const bankName = "United Fidelity Bank";
  const typedLen = Math.min(
    bankName.length,
    Math.max(0, Math.floor((frame - 262) * 0.55)),
  );
  const typedText = bankName.slice(0, typedLen);
  const clickFrame = 312;
  const resultPop = spring({
    frame: frame - clickFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  // Beat 3 radar sweep & anomaly reveal
  const anomalyPop = spring({
    frame: frame - 394,
    fps,
    config: SPRING_SNAPPY,
  });
  const radarAngle = ((Math.max(0, frame - 391) * 4.5) % 360);

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock
        mood="panic"
        companionSide="right"
        dark
        accentColor={COLORS.red}
        instant
        scaleFactor={SCALE_4K}
      >
        <NewsClipping
          masthead="FDIC ENFORCEMENT WIRE"
          dateTag="BLACK FRIDAY EVE"
          badgeLabel="SEIZED"
          badgeColor={COLORS.red}
          headlinePrefix="Regulators shut down "
          highlightedPhrase="$5.9B US bank"
          headlineSuffix=" overnight with zero notice"
          dark
          compact
          instant
          scaleFactor={SCALE_4K}
          delayFrames={0}
          highlightDelayFrames={0}
        />
      </Zone3Dock>
    ) : beat === 2 ? (
      <Zone3Dock
        mood="shocked"
        companionSide="left"
        dark
        accentColor={COLORS.amber}
        delayFrames={260}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="BANK LOOKUP • FDIC #34085"
          pill="SEIZED"
          pillColor={COLORS.red}
          title="United Fidelity Bank Closed"
          detail="Black Friday closure caught depositors off guard"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock
        mood="think"
        companionSide="right"
        dark
        accentColor={COLORS.red}
        delayFrames={394}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="UNUSUAL COLLAPSE PATTERN"
          pill="MYSTERY"
          pillColor={COLORS.amber}
          title="No Queues. No Bank Run."
          detail="How did an active bank vanish overnight?"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    );

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow="radial-gradient(circle at 50% 66%, rgba(217, 45, 32, 0.22) 0%, rgba(0, 0, 0, 0) 64%)"
    >
      {/* BEAT 1: Large Cover-Ready Black Friday Bank Padlock Hero */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div style={{ display: "flex", gap: 22 }}>
            <DarkPill
              label="BLACK FRIDAY NIGHT"
              bg="rgba(217, 45, 32, 0.16)"
              border={COLORS.red}
              color="#FF6B5E"
              icon={<Lock size={38} />}
            />
            <DarkPill
              label="ZERO NOTICE"
              bg="#121218"
              border="#30303C"
              color="#E4E4EE"
            />
          </div>

          <div
            style={{
              position: "relative",
              width: 1120,
              height: 1120,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Img
              src={staticFile("videos/video-2/assets/bank-padlock.jpg")}
              style={{
                width: 1120,
                height: 1120,
                objectFit: "contain",
                mixBlendMode: "lighten",
                scale: String(lockPulse),
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 196,
                fontWeight: 800,
                lineHeight: 0.94,
                letterSpacing: "-0.04em",
                color: "#FFFFFF",
              }}
            >
              $5.9B <span style={{ color: COLORS.red }}>LOCKED</span>
            </div>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 40,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: COLORS.pureBlackTextSecondary,
              }}
            >
              SEIZED OVERNIGHT BY US REGULATORS
            </div>
          </div>
        </div>
      ) : null}

      {/* BEAT 2: Larger Animated Browser / Bank Search UI */}
      {beat === 2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
            position: "relative",
          }}
        >
          <DarkCard padding={0} borderColor="#323244" bg="#0B0B10" style={{ overflow: "hidden" }}>
            {/* Browser Bar Chrome */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "26px 40px",
                backgroundColor: "#14141C",
                borderBottom: "2.5px solid #262634",
              }}
            >
              <div style={{ display: "flex", gap: 14 }}>
                <div style={{ width: 22, height: 22, borderRadius: 999, backgroundColor: "#FF5F56" }} />
                <div style={{ width: 22, height: 22, borderRadius: 999, backgroundColor: "#FFBD2E" }} />
                <div style={{ width: 22, height: 22, borderRadius: 999, backgroundColor: "#27C93F" }} />
              </div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  fontFamily: MONO_FONT,
                  fontSize: 30,
                  fontWeight: 700,
                  color: "#A8A8BC",
                }}
              >
                <Globe size={30} color={COLORS.blue} />
                fdic.gov/failed-bank-list
              </div>
              <div style={{ width: 90 }} />
            </div>

            {/* Interactive Search Input */}
            <div
              style={{
                padding: "46px 48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 28,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <Search size={60} color={COLORS.pureBlackTextSecondary} />
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 68,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {typedText}
                  {frame < clickFrame ? (
                    <span style={{ color: COLORS.amber }}>|</span>
                  ) : null}
                </div>
              </div>
              <div
                style={{
                  padding: "24px 44px",
                  borderRadius: 999,
                  backgroundColor:
                    frame >= clickFrame ? COLORS.red : "#20202C",
                  color: "#FFFFFF",
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                {frame >= clickFrame ? "SEIZED" : "SEARCH"}
              </div>
            </div>
          </DarkCard>

          {/* Status Dossier Card */}
          <DarkCard
            padding="62px 60px"
            borderColor={COLORS.red}
            bg="rgba(217, 45, 32, 0.10)"
            style={{
              opacity: interpolate(resultPop, [0, 0.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: String(interpolate(resultPop, [0, 1], [0.92, 1])),
              display: "flex",
              flexDirection: "column",
              gap: 32,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 800,
                  color: "#FF786E",
                }}
              >
                REGULATORY STATUS
              </span>
              <span
                style={{
                  padding: "14px 32px",
                  borderRadius: 18,
                  backgroundColor: COLORS.red,
                  color: "#FFFFFF",
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 800,
                }}
              >
                SHUT DOWN
              </span>
            </div>

            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 102,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
              }}
            >
              United Fidelity Bank
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 28,
              }}
            >
              <div
                style={{
                  padding: "32px 36px",
                  borderRadius: 28,
                  backgroundColor: "#08080C",
                  border: "2.5px solid #2A2A38",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 32,
                    color: COLORS.pureBlackTextSecondary,
                    marginBottom: 10,
                  }}
                >
                  TOTAL ASSETS
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 76,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  $5.9B
                </div>
              </div>
              <div
                style={{
                  padding: "32px 36px",
                  borderRadius: 28,
                  backgroundColor: "#08080C",
                  border: "2.5px solid #2A2A38",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 32,
                    color: COLORS.pureBlackTextSecondary,
                    marginBottom: 10,
                  }}
                >
                  WARNING GIVEN
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 76,
                    fontWeight: 800,
                    color: COLORS.red,
                  }}
                >
                  0 Days
                </div>
              </div>
            </div>
          </DarkCard>

          <AnimatedCursor
            fromX={520}
            fromY={600}
            toX={1740}
            toY={235}
            moveStartFrame={278}
            moveDurationFrames={28}
            clickFrame={clickFrame}
            size={96}
          />
        </div>
      ) : null}

      {/* BEAT 3: Cracked Hollow Core + Branch Lobby Radar Scanner (Replacing plain Zero/None boxes) */}
      {beat === 3 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
            opacity: interpolate(anomalyPop, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "920px 1fr",
              alignItems: "center",
              gap: 36,
            }}
          >
            {/* Cutaway Bank Hollowing Visual */}
            <div
              style={{
                width: 920,
                height: 920,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Img
                src={staticFile("videos/video-2/assets/cracked-blueprint.jpg")}
                style={{
                  width: 920,
                  height: 920,
                  objectFit: "contain",
                  mixBlendMode: "lighten",
                }}
              />
            </div>

            {/* Live Lobby Radar Scanner Telemetry */}
            <DarkCard
              padding="48px 44px"
              borderColor="#323244"
              bg="#0B0B11"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 28,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Radar size={42} color={COLORS.amber} />
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.amber,
                  }}
                >
                  PANIC SCANNER
                </span>
              </div>

              {/* Concentric Radar SVG */}
              <svg width="360" height="360" viewBox="0 0 360 360" fill="none">
                <circle cx="180" cy="180" r="160" stroke="#262634" strokeWidth="3" />
                <circle cx="180" cy="180" r="110" stroke="#262634" strokeWidth="2.5" strokeDasharray="10 10" />
                <circle cx="180" cy="180" r="56" stroke="#262634" strokeWidth="2.5" />
                <line x1="20" y1="180" x2="340" y2="180" stroke="#1E1E2A" strokeWidth="2" />
                <line x1="180" y1="20" x2="180" y2="340" stroke="#1E1E2A" strokeWidth="2" />
                <line
                  x1="180"
                  y1="180"
                  x2={180 + Math.cos((radarAngle * Math.PI) / 180) * 158}
                  y2={180 + Math.sin((radarAngle * Math.PI) / 180) * 158}
                  stroke={COLORS.green}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <circle cx="180" cy="180" r="12" fill={COLORS.green} />
              </svg>

              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "20px 26px",
                    borderRadius: 20,
                    backgroundColor: "#14141D",
                    fontFamily: MONO_FONT,
                    fontSize: 32,
                    fontWeight: 800,
                  }}
                >
                  <span style={{ color: "#B8B8C8" }}>PANIC</span>
                  <span style={{ color: COLORS.green }}>0%</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "20px 26px",
                    borderRadius: 20,
                    backgroundColor: "#14141D",
                    fontFamily: MONO_FONT,
                    fontSize: 32,
                    fontWeight: 800,
                  }}
                >
                  <span style={{ color: "#B8B8C8" }}>BANK RUN</span>
                  <span style={{ color: COLORS.green }}>NONE</span>
                </div>
              </div>
            </DarkCard>
          </div>

          <DarkCard
            padding="52px 54px"
            borderColor={COLORS.red}
            bg="rgba(217, 45, 32, 0.14)"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 36,
                fontWeight: 800,
                color: "#FF786E",
                letterSpacing: "0.08em",
              }}
            >
              CALM OUTSIDE • COLLAPSED INSIDE
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 96,
                fontWeight: 800,
                color: "#FFFFFF",
                textAlign: "center",
                lineHeight: 1.06,
              }}
            >
              HOW DID IT FAIL?
            </div>
          </DarkCard>
        </div>
      ) : null}
    </BlackExplainerScene>
  );
};
