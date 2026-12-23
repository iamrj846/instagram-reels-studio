import React from "react";
import { AlertTriangle, Calendar, FileWarning, Flame, Timer } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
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
 * Scene 3 (36.20s - 59.97s / local frames 0 - 723):
 *   Beat 1 (0 - 180f): 90-Day Credit Terminal Timeline (June 2026 $16.7M -> Jul -> Aug -> Sep cliff)
 *   Beat 2 (180 - 460f): Massive 129x Surge Cliff Chart ($16.7M -> $2.16B)
 *   Beat 3 (460 - 723f): Authentic Dark FDIC Supervisory Filing with animated scanner bar & stamp
 */
export const Scene3BadLoanExplosion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 180 ? 1 : frame < 460 ? 2 : 3;

  const junePop = spring({ frame: frame - 8, fps, config: SPRING_SNAPPY });

  // Beat 2 exponential curve draw & 129x / $2.16B counter
  const surgeProgress = interpolate(frame, [190, 390], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const currentMultiplier = Math.round(1 + surgeProgress * 128);
  const currentBillions = interpolate(surgeProgress, [0, 1], [0.0167, 2.16]);

  // Beat 3 regulatory filing scan line & crimson stamp
  const docPop = spring({ frame: frame - 464, fps, config: SPRING_SNAPPY });
  const stampPop = spring({ frame: frame - 510, fps, config: SPRING_BOUNCY });
  const scanY = interpolate(frame, [468, 560], [18, 92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock
        mood="think"
        companionSide="left"
        dark
        accentColor={COLORS.amber}
        delayFrames={6}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="TIME BOMB 03 / 03 • Q2 BASELINE"
          pill="JUNE 2026"
          pillColor={COLORS.amber}
          title="Bad Loans Started at Just $16.7M"
          detail="Quiet balance sheet right before the 90-day cliff"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : beat === 2 ? (
      <Zone3Dock
        mood="shocked"
        companionSide="right"
        dark
        accentColor={COLORS.red}
        delayFrames={184}
        scaleFactor={SCALE_4K}
      >
        <NewsClipping
          masthead="CREDIT DETERIORATION • Q3"
          dateTag="90 DAYS"
          badgeLabel="129X JUMP"
          badgeColor={COLORS.red}
          headlinePrefix="Non-performing loans surged "
          highlightedPhrase="129x to $2.16 Billion"
          headlineSuffix=" by September"
          dark
          compact
          scaleFactor={SCALE_4K}
          delayFrames={186}
          highlightDelayFrames={230}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock
        mood="pointDown"
        companionSide="left"
        dark
        accentColor={COLORS.red}
        delayFrames={466}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="REGULATORY ARCHIVE"
          pill="WARNED 2023"
          pillColor={COLORS.red}
          title="Regulators Flagged Risks 3 Years Early"
          detail="Ignored warnings caught up in 2026"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    );

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow="radial-gradient(circle at 50% 65%, rgba(217, 45, 32, 0.22) 0%, rgba(0, 0, 0, 0) 64%)"
    >
      {/* BEAT 1: 90-Day Credit Ledger Terminal (June 2026 -> Countdown) */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
            opacity: interpolate(junePop, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DarkPill
            label="CREDIT TERMINAL • JUNE 2026"
            bg="rgba(217, 155, 30, 0.16)"
            border={COLORS.amber}
            color="#FFC857"
            icon={<Calendar size={38} />}
          />

          <DarkCard padding="54px 56px" borderColor="#323244" bg="#0B0B11">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginBottom: 42,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 34,
                    fontWeight: 800,
                    color: COLORS.pureBlackTextSecondary,
                  }}
                >
                  JUNE 2026 BAD LOANS
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 200,
                    fontWeight: 800,
                    color: COLORS.amber,
                    lineHeight: 0.94,
                    letterSpacing: "-0.04em",
                    marginTop: 10,
                  }}
                >
                  $16.7M
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.red,
                  }}
                >
                  TIME WINDOW
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 84,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  90 DAYS
                </div>
              </div>
            </div>

            {/* 4-Month Progress Strip */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 20,
              }}
            >
              {[
                { m: "JUN 2026", val: "$16.7M", active: true, c: COLORS.amber },
                { m: "JUL 2026", val: "RISING...", active: frame > 85, c: COLORS.amber },
                { m: "AUG 2026", val: "SURGING...", active: frame > 120, c: COLORS.red },
                { m: "SEP 2026", val: "DETONATION", active: frame > 150, c: COLORS.red },
              ].map((col) => (
                <div
                  key={col.m}
                  style={{
                    padding: "28px 24px",
                    borderRadius: 24,
                    backgroundColor: col.active ? "rgba(217, 155, 30, 0.12)" : "#13131B",
                    border: `2.5px solid ${col.active ? col.c : "#242432"}`,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 28,
                      fontWeight: 800,
                      color: col.active ? col.c : COLORS.pureBlackTextMuted,
                    }}
                  >
                    {col.m}
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 40,
                      fontWeight: 800,
                      color: col.active ? "#FFFFFF" : COLORS.pureBlackTextMuted,
                      marginTop: 8,
                    }}
                  >
                    {col.val}
                  </div>
                </div>
              ))}
            </div>
          </DarkCard>
        </div>
      ) : null}

      {/* BEAT 2: Massive Full-Width 90-Day 129x Surge Chart */}
      {beat === 2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div style={{ display: "flex", gap: 24 }}>
            <DarkPill
              label="ONLY 90 DAYS LATER"
              bg="#14141B"
              border="#343444"
              color="#FFFFFF"
              icon={<Timer size={36} />}
            />
            <DarkPill
              label={`${currentMultiplier}X SURGE`}
              bg={COLORS.red}
              border={COLORS.red}
              color="#FFFFFF"
              icon={<Flame size={36} />}
            />
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              paddingLeft: 16,
              paddingRight: 16,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 34,
                  color: COLORS.pureBlackTextSecondary,
                  fontWeight: 800,
                }}
              >
                JUNE 2026
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 88,
                  fontWeight: 800,
                  color: COLORS.amber,
                }}
              >
                $16.7M
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 34,
                  color: "#FF786E",
                  fontWeight: 800,
                }}
              >
                SEPTEMBER 2026
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 176,
                  fontWeight: 800,
                  color: COLORS.red,
                  lineHeight: 0.92,
                  letterSpacing: "-0.04em",
                }}
              >
                ${currentBillions < 2.13 ? currentBillions.toFixed(2) : "2.16"}B
              </div>
            </div>
          </div>

          <svg width="1960" height="840" viewBox="0 0 1960 840" fill="none">
            <defs>
              <linearGradient id="badLoanFill4kB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={COLORS.red} stopOpacity="0.48" />
                <stop offset="100%" stopColor={COLORS.red} stopOpacity="0" />
              </linearGradient>
            </defs>
            {[180, 380, 580].map((y) => (
              <line
                key={y}
                x1="40"
                y1={y}
                x2="1920"
                y2={y}
                stroke="rgba(255,255,255,0.08)"
                strokeDasharray="16 16"
                strokeWidth="3"
              />
            ))}
            <path
              d="M60 760 L580 752 C990 744 1310 640 1550 350 L1860 72 L1860 760 Z"
              fill="url(#badLoanFill4kB)"
              opacity={surgeProgress}
            />
            <path
              d="M60 760 L580 752 C990 744 1310 640 1550 350 L1860 72"
              stroke={COLORS.red}
              strokeWidth="26"
              strokeLinecap="round"
              strokeDasharray={2450}
              strokeDashoffset={2450 * (1 - surgeProgress)}
            />
            <circle cx="60" cy="760" r="28" fill={COLORS.amber} />
            {surgeProgress > 0.85 ? (
              <g>
                <circle
                  cx="1860"
                  cy="72"
                  r="48"
                  fill="rgba(217, 45, 32, 0.35)"
                />
                <circle
                  cx="1860"
                  cy="72"
                  r="26"
                  fill={COLORS.red}
                  stroke="#FFFFFF"
                  strokeWidth="6"
                />
              </g>
            ) : null}
          </svg>
        </div>
      ) : null}

      {/* BEAT 3: Interactive 2023 Regulatory Warning Document with Live Laser Scan */}
      {beat === 3 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: interpolate(docPop, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DarkCard
            padding="64px 66px"
            borderColor="#3A3A4E"
            bg="#0B0B12"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 36,
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Animated amber audit scan beam */}
            {frame < 570 ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: `${scanY}%`,
                  height: 6,
                  background: `linear-gradient(90deg, transparent, ${COLORS.amber}, transparent)`,
                  boxShadow: `0 0 28px ${COLORS.amber}`,
                  pointerEvents: "none",
                }}
              />
            ) : null}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "3px solid #242434",
                paddingBottom: 30,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <FileWarning size={64} color={COLORS.amber} />
                <div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 36,
                      fontWeight: 800,
                      color: COLORS.amber,
                    }}
                  >
                    REGULATORY SUPERVISORY MEMO
                  </div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 30,
                      color: COLORS.pureBlackTextSecondary,
                      marginTop: 6,
                    }}
                  >
                    FILED: 2023 (3 YEARS BEFORE SHUTDOWN)
                  </div>
                </div>
              </div>
              <DarkPill
                label="EXHIBITS: CRE"
                bg="#161622"
                border="#323244"
                color="#D4D4E0"
              />
            </div>

            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 80,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.12,
              }}
            >
              Official Risk Warning Issued in{" "}
              <span style={{ color: COLORS.amber }}>2023</span>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              {[
                "Excessive Commercial Real Estate concentration (~90%)",
                "Weak underwriting & interest rate mismatch controls",
              ].map((line) => (
                <div
                  key={line}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                    padding: "32px 38px",
                    borderRadius: 26,
                    backgroundColor: "#141420",
                    border: "2.5px solid #2A2A3B",
                    fontFamily: MONO_FONT,
                    fontSize: 38,
                    fontWeight: 700,
                    color: "#FFFFFF",
                  }}
                >
                  <AlertTriangle size={46} color={COLORS.amber} />
                  <span>{line}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 12,
                paddingTop: 30,
                borderTop: "3px solid #242434",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 800,
                  color: COLORS.pureBlackTextSecondary,
                }}
              >
                2023 WARNING → 2026 SHUTDOWN
              </div>
              <div
                style={{
                  padding: "20px 42px",
                  borderRadius: 20,
                  border: `4px solid ${COLORS.red}`,
                  backgroundColor: "rgba(217, 45, 32, 0.18)",
                  color: "#FF786E",
                  fontFamily: MONO_FONT,
                  fontSize: 40,
                  fontWeight: 800,
                  scale: String(interpolate(stampPop, [0, 1], [1.4, 1])),
                  opacity: Math.min(1, stampPop * 1.5),
                }}
              >
                WARNING IGNORED
              </div>
            </div>
          </DarkCard>
        </div>
      ) : null}
    </BlackExplainerScene>
  );
};
