import React from "react";
import {
  AlertTriangle,
  BellPlus,
  Landmark,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AnimatedCursor,
  BlackExplainerScene,
  MicroStatCard,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { DarkCard, DarkPill, SCALE_4K } from "./Video2Shared";

/**
 * Scene 7 (143.17s - 157.36s / local frames 0 - 426):
 *   Beat 1 (0 - 167f): FDIC Depositor Rescue Bridge Schematic (Buyer Saved Cash vs No Buyer Warning)
 *   Beat 2 (167 - 315f): Interactive Dark Instagram Poll & Comment Composer UI ("2027 Banking Crisis?")
 *   Beat 3 (315 - 426f): PURE BLACK EPILOGUE (Carried forward intact from Video 1 Beat 4)
 */
export const Scene7OutroDark: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 167 ? 1 : frame < 315 ? 2 : 3;

  const beat1Pop = spring({ frame: frame - 6, fps, config: SPRING_SNAPPY });
  const pollPop = spring({ frame: frame - 170, fps, config: SPRING_SNAPPY });
  const bridgeDraw = interpolate(frame, [18, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 3 Epilogue Follow Click synced right before "follow kar lo"
  const followClickFrame = 368;
  const isFollowed = frame >= followClickFrame;
  const followPop = spring({
    frame: frame - followClickFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock
        mood="shield"
        companionSide="right"
        dark
        accentColor={COLORS.green}
        delayFrames={6}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="DEPOSITOR OUTCOME"
          pill="FRAGILE NET"
          pillColor={COLORS.amber}
          title="Buyer Found This Time — Not Always"
          detail="Customer money survived only because a buyer stepped in"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : beat === 2 ? (
      <Zone3Dock
        mood="think"
        companionSide="left"
        dark
        accentColor={COLORS.blue}
        delayFrames={170}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="YOUR PREDICTION"
          pill="COMMENT"
          pillColor={COLORS.blue}
          title="Will 2027 See Another Banking Crisis?"
          detail="Drop YES or NO in the comments"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : undefined;

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow={
        beat === 3
          ? "radial-gradient(circle at 50% 56%, rgba(217, 155, 30, 0.14) 0%, rgba(0, 0, 0, 0) 62%)"
          : "radial-gradient(circle at 50% 65%, rgba(0, 122, 255, 0.18) 0%, rgba(0, 0, 0, 0) 64%)"
      }
    >
      {/* BEAT 1: FDIC Depositor Rescue Bridge Schematic */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: interpolate(beat1Pop, [0, 0.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DarkPill
            label="HOW DEPOSITS SURVIVED THIS TIME"
            bg="rgba(34, 169, 71, 0.16)"
            border={COLORS.green}
            color={COLORS.green}
            icon={<ShieldCheck size={38} />}
          />

          <DarkCard padding="52px 54px" borderColor="#323244" bg="#0B0B11">
            {/* Path A: Buyer Found -> Saved */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 440px 1fr",
                alignItems: "center",
                gap: 24,
                marginBottom: 44,
              }}
            >
              <div
                style={{
                  padding: "36px 28px",
                  borderRadius: 28,
                  backgroundColor: "#14141D",
                  border: "2.5px solid #2D2D3D",
                  textAlign: "center",
                }}
              >
                <Landmark size={72} color="#FFFFFF" />
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 44,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    marginTop: 12,
                  }}
                >
                  Depositors
                </div>
              </div>

              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 28,
                    fontWeight: 800,
                    color: COLORS.green,
                    marginBottom: 12,
                  }}
                >
                  BUYER BRIDGE
                </div>
                <svg width="420" height="44" viewBox="0 0 420 44" fill="none">
                  <path
                    d="M12 22 L404 22"
                    stroke={COLORS.green}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={400}
                    strokeDashoffset={400 * (1 - bridgeDraw)}
                  />
                  {bridgeDraw > 0.85 ? (
                    <path
                      d="M384 6 L406 22 L384 38"
                      stroke={COLORS.green}
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : null}
                </svg>
              </div>

              <div
                style={{
                  padding: "36px 28px",
                  borderRadius: 28,
                  backgroundColor: "rgba(34, 169, 71, 0.14)",
                  border: `3px solid ${COLORS.green}`,
                  textAlign: "center",
                }}
              >
                <ShieldCheck size={72} color={COLORS.green} />
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 48,
                    fontWeight: 800,
                    color: COLORS.green,
                    marginTop: 12,
                  }}
                >
                  SAVED ✓
                </div>
              </div>
            </div>

            {/* Path B: Warning If No Buyer Found Next Time */}
            <div
              style={{
                padding: "36px 42px",
                borderRadius: 28,
                backgroundColor: "rgba(217, 45, 32, 0.12)",
                border: `3px dashed ${COLORS.red}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <AlertTriangle size={68} color={COLORS.red} />
                <div>
                  <div
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 30,
                      fontWeight: 800,
                      color: "#FF786E",
                    }}
                  >
                    NEXT BANK FAILURE
                  </div>
                  <div
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 52,
                      fontWeight: 800,
                      color: "#FFFFFF",
                    }}
                  >
                    No Guarantee a Buyer Shows Up
                  </div>
                </div>
              </div>
            </div>
          </DarkCard>
        </div>
      ) : null}

      {/* BEAT 2: Interactive Mobile Comment & Poll Card UI */}
      {beat === 2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            position: "relative",
            opacity: interpolate(pollPop, [0, 0.35], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DarkPill
            label="SOUND OFF IN COMMENTS"
            bg={COLORS.blue}
            border={COLORS.blue}
            color="#FFFFFF"
            icon={<MessageCircle size={38} />}
          />

          <DarkCard padding="56px 56px" borderColor="#36364A" bg="#0B0B12">
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 66,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.15,
                marginBottom: 38,
                textAlign: "center",
              }}
            >
              Will 2027 See Another Real Estate Banking Crisis?
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 26, marginBottom: 42 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "34px 44px",
                  borderRadius: 28,
                  backgroundColor: "rgba(217, 45, 32, 0.14)",
                  border: `3px solid ${COLORS.red}`,
                }}
              >
                <span
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 54,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  YES — Crisis Coming
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 34,
                    fontWeight: 800,
                    color: "#FF786E",
                  }}
                >
                  COMMENT YES
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "34px 44px",
                  borderRadius: 28,
                  backgroundColor: "rgba(34, 169, 71, 0.14)",
                  border: `3px solid ${COLORS.green}`,
                }}
              >
                <span
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 54,
                    fontWeight: 800,
                    color: "#FFFFFF",
                  }}
                >
                  NO — Contained
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 34,
                    fontWeight: 800,
                    color: COLORS.green,
                  }}
                >
                  COMMENT NO
                </span>
              </div>
            </div>

            {/* Simulated Mobile Comment Composer */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "26px 36px",
                borderRadius: 999,
                backgroundColor: "#151520",
                border: "2.5px solid #2E2E3E",
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 34,
                  color: COLORS.pureBlackTextSecondary,
                }}
              >
                Add your prediction for 2027...
              </span>
              <div
                style={{
                  padding: "16px 30px",
                  borderRadius: 999,
                  backgroundColor: COLORS.blue,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  color: "#FFFFFF",
                  fontFamily: MONO_FONT,
                  fontSize: 30,
                  fontWeight: 800,
                }}
              >
                <Send size={28} />
                POST
              </div>
            </div>
          </DarkCard>
        </div>
      ) : null}

      {/* BEAT 3: EPILOGUE KEPT INTACT — Pure Dark Mode 4K */}
      {beat === 3 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 72,
            position: "relative",
          }}
        >
          <div
            style={{
              fontFamily: MONO_FONT,
              fontSize: 48,
              fontWeight: 800,
              color: COLORS.amber,
              letterSpacing: "0.08em",
            }}
          >
            DATA-BACKED FINANCE UPDATES
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 128,
              fontWeight: 800,
              color: "#FFFFFF",
              textAlign: "center",
              lineHeight: 1.15,
            }}
          >
            Don&apos;t Miss the Next One
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 32,
              padding: "60px 136px",
              borderRadius: 999,
              backgroundColor: isFollowed ? COLORS.green : "#FFFFFF",
              color: isFollowed ? "#FFFFFF" : "#000000",
              fontFamily: JAKARTA_FONT,
              fontSize: 96,
              fontWeight: 800,
              boxShadow: isFollowed
                ? "0 40px 100px rgba(34, 169, 71, 0.35)"
                : "0 40px 100px rgba(255, 255, 255, 0.16)",
              scale: isFollowed
                ? String(interpolate(followPop, [0, 0.5, 1], [1, 1.08, 1]))
                : "1",
            }}
          >
            <BellPlus
              size={88}
              color={isFollowed ? "#FFFFFF" : COLORS.amber}
            />
            {isFollowed ? "FOLLOWING ✓" : "FOLLOW"}
          </div>

          <AnimatedCursor
            fromX={480}
            fromY={720}
            toX={980}
            toY={490}
            moveStartFrame={330}
            moveDurationFrames={32}
            clickFrame={followClickFrame}
            size={88}
          />
        </div>
      ) : null}
    </BlackExplainerScene>
  );
};
