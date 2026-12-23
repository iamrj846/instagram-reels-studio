import React from "react";
import { AlertTriangle, Flame, TrendingDown } from "lucide-react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ArticleScreenshot,
  BlackExplainerScene,
  SPRING_BOUNCY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { DarkCard, DarkPill, SCALE_4K } from "../video2/Video2Shared";

/**
 * Scene 1 (0.00s - 8.22s / local frames 0 - 255):
 *   Beat 1 (0 - 171f): Instant cover-ready 30-Day AI Wall Street Shockwave (ai-bubble.jpg)
 *   Beat 2 (171 - 255f): Tension rim & crimson alert ("IS THE AI BUBBLE POPPING?")
 */
export const Scene1AICrashHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beat = frame < 171 ? 1 : 2;
  const orbPulse = 1 + Math.sin(frame / 8) * 0.018;
  const beat2Pop = spring({ frame: frame - 171, fps, config: SPRING_BOUNCY });

  const zone3Node = (
    <Zone3Dock
      mood="panic"
      companionSide="right"
      character="buddy"
      dark
      accentColor={COLORS.red}
      instant
      scaleFactor={SCALE_4K}
    >
      <ArticleScreenshot
        outletName="WALL STREET JOURNAL"
        outletInitials="W"
        outletColor="#1D4ED8"
        dateLabel="30-DAY SHOCK"
        byline="Markets & Tech Desk • 3 min read"
        headlinePrefix="AI market rout "
        highlightedPhrase="shakes Wall Street"
        headlineSuffix=" in 30 days"
        leadSnippet="Sharp sell-offs across top AI infrastructure & chip names."
        thumbnailAsset="videos/video-3/assets/ai-bubble.jpg"
        instant
        scaleFactor={SCALE_4K}
      />
    </Zone3Dock>
  );

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow={
        beat === 1
          ? "radial-gradient(circle at 50% 65%, rgba(0, 122, 255, 0.22) 0%, rgba(0, 0, 0, 0) 64%)"
          : "radial-gradient(circle at 50% 65%, rgba(217, 45, 32, 0.28) 0%, rgba(0, 0, 0, 0) 64%)"
      }
    >
      {/* Bespoke AI Core Bubble Centerpiece */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
        }}
      >
        <div style={{ display: "flex", gap: 22 }}>
          <DarkPill
            label="LAST 30 DAYS"
            bg="rgba(217, 45, 32, 0.16)"
            border={COLORS.red}
            color="#FF786E"
            icon={<Flame size={36} />}
          />
          <DarkPill
            label="WALL STREET SHAKEN"
            bg="rgba(0, 122, 255, 0.16)"
            border={COLORS.blue}
            color="#60A5FA"
            icon={<TrendingDown size={36} />}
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
            src={staticFile("videos/video-3/assets/ai-bubble.jpg")}
            style={{
              width: 1120,
              height: 1120,
              objectFit: "contain",
              mixBlendMode: "lighten",
              scale: String(orbPulse),
            }}
          />
          {beat === 2 ? (
            <div
              style={{
                position: "absolute",
                inset: 60,
                borderRadius: 999,
                border: `8px dashed ${COLORS.red}`,
                opacity: interpolate(beat2Pop, [0, 1], [0, 0.8]),
                pointerEvents: "none",
              }}
            />
          ) : null}
        </div>

        {beat === 1 ? (
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 156,
                fontWeight: 800,
                lineHeight: 0.96,
                letterSpacing: "-0.04em",
                color: "#FFFFFF",
              }}
            >
              30-DAY <span style={{ color: COLORS.red }}>AI SHOCK</span>
            </div>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 38,
                fontWeight: 800,
                color: COLORS.pureBlackTextSecondary,
                marginTop: 12,
                letterSpacing: "0.08em",
              }}
            >
              WALL STREET ON EDGE AS LEADERS TUMBLE
            </div>
          </div>
        ) : (
          <DarkCard
            padding="44px 52px"
            borderColor={COLORS.red}
            bg="rgba(217, 45, 32, 0.14)"
            style={{
              scale: String(interpolate(beat2Pop, [0, 1], [0.92, 1])),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
            }}
          >
            <AlertTriangle size={68} color={COLORS.red} />
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 92,
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.03em",
              }}
            >
              AI BUBBLE <span style={{ color: COLORS.red }}>POPPING?</span>
            </div>
          </DarkCard>
        )}
      </div>
    </BlackExplainerScene>
  );
};
