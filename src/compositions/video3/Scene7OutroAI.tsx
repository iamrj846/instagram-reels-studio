import React from "react";
import { BellPlus, MessageCircle, Send } from "lucide-react";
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
import { DarkCard, DarkPill, SCALE_4K } from "../video2/Video2Shared";

/**
 * Scene 7 (79.04s - 85.62s / local frames 0 - 198):
 *   Beat 1 (0 - 102f): Interactive Poll ("Crash Beginning or Buying Opportunity?")
 *   Beat 2 (102 - 198f): PURE BLACK EPILOGUE KEPT COMPLETELY INTACT
 */
export const Scene7OutroAI: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 102 ? 1 : 2;
  const pollPop = spring({ frame: frame - 6, fps, config: SPRING_SNAPPY });

  // Beat 2 Follow click synced right before "follow kar lo" (global 2544 = local 173)
  const followClickFrame = 148;
  const isFollowed = frame >= followClickFrame;
  const followPop = spring({
    frame: frame - followClickFrame,
    fps,
    config: SPRING_BOUNCY,
  });

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock
        mood="think"
        companionSide="right"
        character="buddy"
        dark
        accentColor={COLORS.blue}
        delayFrames={4}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow="YOUR MARKET CALL"
          pill="COMMENT"
          pillColor={COLORS.blue}
          title="Crash Beginning or Buying Opportunity?"
          detail="Drop your prediction below"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : undefined;

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow={
        beat === 2
          ? "radial-gradient(circle at 50% 56%, rgba(217, 155, 30, 0.14) 0%, rgba(0, 0, 0, 0) 62%)"
          : "radial-gradient(circle at 50% 65%, rgba(0, 122, 255, 0.18) 0%, rgba(0, 0, 0, 0) 64%)"
      }
    >
      {/* BEAT 1: Interactive Mobile Poll & Comment Composer */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: interpolate(pollPop, [0, 0.35], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <DarkPill
            label="YOUR VERDICT IN COMMENTS"
            bg={COLORS.blue}
            border={COLORS.blue}
            color="#FFFFFF"
            icon={<MessageCircle size={38} />}
          />

          <DarkCard padding="54px 56px" borderColor="#36364A" bg="#0B0B12">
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
              Start of the AI Crash or Buying Opportunity?
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 26,
                marginBottom: 40,
              }}
            >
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
                  CRASH BEGINNING
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 34,
                    fontWeight: 800,
                    color: "#FF786E",
                  }}
                >
                  COMMENT CRASH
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
                  BUYING OPPORTUNITY
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 34,
                    fontWeight: 800,
                    color: COLORS.green,
                  }}
                >
                  COMMENT BUY
                </span>
              </div>
            </div>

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
                Share your take below...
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

      {/* BEAT 2: EPILOGUE KEPT COMPLETELY INTACT */}
      {beat === 2 ? (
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
            moveStartFrame={112}
            moveDurationFrames={30}
            clickFrame={followClickFrame}
            size={88}
          />
        </div>
      ) : null}
    </BlackExplainerScene>
  );
};
