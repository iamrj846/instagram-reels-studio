import React from "react";
import { Building2, Landmark, Link2, ShieldAlert, Tag } from "lucide-react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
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
 * Scene 5 (85.77s - 111.23s / local frames 0 - 774):
 *   Beat 1 (0 - 380f): Visual Deal Trajectory — SVB (2023) + United Fidelity (2026) -> First Citizens Bank
 *   Beat 2 (380 - 774f): Cracked Dollar Coin (cracked-coin.jpg) + $1.83B FDIC Hit & Exact 31¢ / $1.00 Loss
 */
export const Scene5FirstCitizensFDIC: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 380 ? 1 : 2;

  const buyerPop = spring({ frame: frame - 140, fps, config: SPRING_BOUNCY });
  const linkProgress = interpolate(frame, [160, 265], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lossCount = interpolate(frame, [440, 560], [0, 1.83], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const centCount = Math.round(
    interpolate(frame, [620, 705], [0, 31], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const fdicPop = spring({ frame: frame - 386, fps, config: SPRING_SNAPPY });

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock
        mood="shocked"
        companionSide="right"
        dark
        accentColor={COLORS.blue}
        delayFrames={10}
        scaleFactor={SCALE_4K}
      >
        <NewsClipping
          masthead="DEAL ARCHIVE • 2023 & 2026"
          dateTag="REPEAT BUYER"
          badgeLabel="M&A LINK"
          badgeColor={COLORS.blue}
          headlinePrefix="First Citizens buys United Fidelity — after acquiring "
          highlightedPhrase="Silicon Valley Bank"
          headlineSuffix=" in 2023"
          dark
          compact
          scaleFactor={SCALE_4K}
          delayFrames={14}
          highlightDelayFrames={265}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock
        mood="panic"
        companionSide="left"
        dark
        accentColor={COLORS.red}
        delayFrames={384}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="FDIC DEPOSIT INSURANCE FUND"
          pill="-$1.83B HIT"
          pillColor={COLORS.red}
          title="31 Cents Lost Per $1 Asset"
          detail="Public insurance fund absorbed the shock"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    );

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow={
        beat === 1
          ? "radial-gradient(circle at 50% 65%, rgba(0, 122, 255, 0.18) 0%, rgba(0, 0, 0, 0) 64%)"
          : "radial-gradient(circle at 50% 65%, rgba(217, 45, 32, 0.22) 0%, rgba(0, 0, 0, 0) 64%)"
      }
    >
      {/* BEAT 1: Visual Acquisition Bridge (SVB + United Fidelity -> First Citizens) */}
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
          <DarkPill
            label="SHOCKING BUYER CONNECTION"
            bg="rgba(0, 122, 255, 0.16)"
            border={COLORS.blue}
            color="#60A5FA"
            icon={<Link2 size={38} />}
          />

          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 36,
            }}
          >
            <DarkCard
              padding="48px 40px"
              borderColor={COLORS.amber}
              bg="rgba(217, 155, 30, 0.09)"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
                textAlign: "center",
              }}
            >
              <Landmark size={92} color={COLORS.amber} />
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 22px",
                  borderRadius: 999,
                  backgroundColor: "rgba(217, 155, 30, 0.2)",
                  fontFamily: MONO_FONT,
                  fontSize: 28,
                  fontWeight: 800,
                  color: COLORS.amber,
                }}
              >
                <Tag size={26} />
                2023 DISCOUNT BUY
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 60,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 1.08,
                }}
              >
                Silicon Valley Bank
              </div>
            </DarkCard>

            <DarkCard
              padding="48px 40px"
              borderColor={COLORS.red}
              bg="rgba(217, 45, 32, 0.10)"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
                textAlign: "center",
              }}
            >
              <Landmark size={92} color={COLORS.red} />
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 22px",
                  borderRadius: 999,
                  backgroundColor: "rgba(217, 45, 32, 0.2)",
                  fontFamily: MONO_FONT,
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#FF786E",
                }}
              >
                <Tag size={26} />
                2026 TAKEOVER
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 60,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 1.08,
                }}
              >
                United Fidelity Bank
              </div>
            </DarkCard>
          </div>

          <svg width="1660" height="260" viewBox="0 0 1660 260" fill="none">
            <path
              d="M390 12 L390 110 Q390 140 420 140 L800 140 Q830 140 830 170 L830 245"
              stroke={COLORS.amber}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={900}
              strokeDashoffset={900 * (1 - linkProgress)}
            />
            <path
              d="M1270 12 L1270 110 Q1270 140 1240 140 L860 140 Q830 140 830 170 L830 245"
              stroke={COLORS.red}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={900}
              strokeDashoffset={900 * (1 - linkProgress)}
            />
            {linkProgress > 0.8 ? (
              <circle cx="830" cy="236" r="24" fill={COLORS.blue} />
            ) : null}
          </svg>

          <DarkCard
            padding="60px 60px"
            borderColor={COLORS.blue}
            bg="rgba(0, 122, 255, 0.14)"
            style={{
              opacity: interpolate(buyerPop, [0, 0.4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: String(interpolate(buyerPop, [0, 1], [0.92, 1])),
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 36,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
              <div
                style={{
                  width: 140,
                  height: 140,
                  borderRadius: 34,
                  backgroundColor: COLORS.blue,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Building2 size={76} color="#FFFFFF" />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 34,
                    fontWeight: 800,
                    color: "#60A5FA",
                  }}
                >
                  BOUGHT BOTH AT DISCOUNT
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 88,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    marginTop: 6,
                  }}
                >
                  First Citizens Bank
                </div>
              </div>
            </div>
          </DarkCard>
        </div>
      ) : null}

      {/* BEAT 2: Custom 3D Cracked Coin + $1.83B FDIC Hit + 31¢ / $1 Bar */}
      {beat === 2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: interpolate(fdicPop, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DarkPill
            label="FDIC INSURANCE FUND LOSS"
            bg="rgba(217, 45, 32, 0.16)"
            border={COLORS.red}
            color="#FF786E"
            icon={<ShieldAlert size={38} />}
          />

          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "820px 1fr",
              alignItems: "center",
              gap: 40,
            }}
          >
            <div
              style={{
                width: 820,
                height: 820,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Img
                src={staticFile("videos/video-2/assets/cracked-coin.jpg")}
                style={{
                  width: 820,
                  height: 820,
                  objectFit: "contain",
                  mixBlendMode: "lighten",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 34,
                  fontWeight: 800,
                  color: "#FF786E",
                }}
              >
                FUND HIT TO SAVE 1 BANK
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 210,
                  fontWeight: 800,
                  color: COLORS.red,
                  lineHeight: 0.9,
                  letterSpacing: "-0.04em",
                }}
              >
                ${lossCount < 1.8 ? lossCount.toFixed(2) : "1.83"}B
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 54,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 1.15,
                }}
              >
                31¢ Wiped Out On Every $1 Asset
              </div>
            </div>
          </div>

          <DarkCard padding="48px 54px" borderColor="#323244">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 22,
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 38,
                  fontWeight: 800,
                  color: COLORS.red,
                }}
              >
                {centCount}¢ WIPED OUT
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 36,
                  fontWeight: 800,
                  color: COLORS.pureBlackTextSecondary,
                }}
              >
                OUT OF EVERY $1.00 ASSET
              </span>
            </div>

            <div
              style={{
                width: "100%",
                height: 92,
                borderRadius: 28,
                backgroundColor: "#14141D",
                border: "2.5px solid #2A2A38",
                padding: 10,
                display: "flex",
                gap: 10,
              }}
            >
              <div
                style={{
                  width: `${Math.max(4, centCount)}%`,
                  height: "100%",
                  borderRadius: 20,
                  backgroundColor: COLORS.red,
                }}
              />
              <div
                style={{
                  flex: 1,
                  height: "100%",
                  borderRadius: 20,
                  backgroundColor: "#242432",
                }}
              />
            </div>
          </DarkCard>
        </div>
      ) : null}
    </BlackExplainerScene>
  );
};
