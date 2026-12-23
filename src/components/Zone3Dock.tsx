import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, INTER_FONT, MONO_FONT } from "../theme";
import { AnalystBuddy, type BuddyMood } from "./AnalystBuddy";
import { SPRING_SNAPPY } from "./Motion";
import { StickFigure, type StickFigureMood } from "./StickFigure";

type Zone3DockProps = {
  readonly children: React.ReactNode;
  readonly mood: StickFigureMood | BuddyMood;
  readonly companionSide?: "left" | "right";
  readonly character?: "stick" | "buddy";
  readonly dark?: boolean;
  readonly accentColor?: string;
  readonly delayFrames?: number;
  readonly instant?: boolean;
  readonly scaleFactor?: number;
};

/**
 * Supporting dock pairing a straight (0deg) news article screenshot / insight card
 * with either the classic StickFigure or the stylized AnalystBuddy companion.
 */
export const Zone3Dock: React.FC<Zone3DockProps> = ({
  children,
  mood,
  companionSide = "right",
  character = "stick",
  dark = false,
  accentColor = COLORS.gold,
  delayFrames = 6,
  instant = false,
  scaleFactor = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = instant
    ? 1
    : spring({
        frame: frame - delayFrames,
        fps,
        config: SPRING_SNAPPY,
      });

  const yOffset = interpolate(enter, [0, 1], [28 * scaleFactor, 0]);
  const opacity = interpolate(enter, [0, 0.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const resolvedSize = Math.round((dark ? 168 : 148) * scaleFactor);
  const figure =
    character === "buddy" ? (
      <AnalystBuddy
        mood={mood as BuddyMood}
        accentColor={accentColor}
        delayFrames={delayFrames + 2}
        instant={instant}
        size={resolvedSize}
      />
    ) : (
      <StickFigure
        mood={mood as StickFigureMood}
        dark={dark}
        accentColor={accentColor}
        delayFrames={delayFrames + 2}
        instant={instant}
        size={resolvedSize}
      />
    );

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "flex-end",
        gap: 18 * scaleFactor,
        opacity,
        translate: `0px ${yOffset.toFixed(1)}px`,
      }}
    >
      {companionSide === "left" ? figure : null}
      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
      {companionSide === "right" ? figure : null}
    </div>
  );
};

type MicroStatCardProps = {
  readonly eyebrow: string;
  readonly title: string;
  readonly detail?: string;
  readonly pill?: string;
  readonly pillColor?: string;
  readonly dark?: boolean;
  readonly pureBlack?: boolean;
  readonly sparklinePath?: string;
  readonly sparklineColor?: string;
  readonly scaleFactor?: number;
  readonly focusMode?: boolean;
};

/**
 * Compact straight (0deg) Zone 3 insight / micro-chart card.
 */
export const MicroStatCard: React.FC<MicroStatCardProps> = ({
  eyebrow,
  title,
  detail,
  pill,
  pillColor = COLORS.gold,
  dark = false,
  pureBlack = false,
  sparklinePath,
  sparklineColor = COLORS.green,
  scaleFactor = 1,
  focusMode = false,
}) => {
  const isDark = dark || pureBlack;
  const s = scaleFactor;
  return (
    <div
      style={{
        width: "100%",
        borderRadius: 24 * s,
        backgroundColor: pureBlack
          ? "#0D0D12"
          : dark
            ? "#1B1B1E"
            : "#FFFFFF",
        border: `${1.8 * s}px solid ${
          pureBlack ? "#2D2D3C" : dark ? "#2E2E34" : COLORS.lightBorder
        }`,
        boxShadow: isDark
          ? `0 ${18 * s}px ${48 * s}px rgba(0, 0, 0, 0.78)`
          : `0 ${12 * s}px ${30 * s}px rgba(17, 17, 17, 0.06)`,
        padding: pureBlack
          ? `${26 * s}px ${30 * s}px`
          : `${20 * s}px ${24 * s}px`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 18 * s,
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12 * s,
            marginBottom: (pureBlack ? 9 : 6) * s,
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: (focusMode ? 24 : pureBlack ? 20 : 16) * s,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: isDark ? "#A4A4B6" : COLORS.lightTextSecondary,
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </span>
          {pill ? (
            <span
              style={{
                padding: pureBlack
                  ? `${4 * s}px ${12 * s}px`
                  : `${3 * s}px ${10 * s}px`,
                borderRadius: 999,
                backgroundColor: pillColor,
                color: "#FFFFFF",
                fontFamily: MONO_FONT,
                fontSize: (focusMode ? 21 : pureBlack ? 18 : 14) * s,
                fontWeight: 800,
              }}
            >
              {pill}
            </span>
          ) : null}
        </div>
        <div
          style={{
            fontFamily: INTER_FONT,
            fontSize: (focusMode ? 43 : pureBlack ? 35 : 28) * s,
            fontWeight: 800,
            color: isDark ? "#FFFFFF" : COLORS.lightTextPrimary,
            lineHeight: 1.16,
          }}
        >
          {title}
        </div>
        {detail ? (
          <div
            style={{
              fontFamily: INTER_FONT,
              fontSize: (focusMode ? 27 : pureBlack ? 24 : 19) * s,
              fontWeight: focusMode ? 600 : 500,
              color: isDark ? "#C0C0D0" : COLORS.lightTextSecondary,
              marginTop: (pureBlack ? 8 : 4) * s,
              lineHeight: 1.3,
            }}
          >
            {detail}
          </div>
        ) : null}
      </div>

      {sparklinePath ? (
        <svg
          width={118 * s}
          height={54 * s}
          viewBox="0 0 118 54"
          fill="none"
          style={{ flexShrink: 0 }}
        >
          <path
            d={sparklinePath}
            stroke={sparklineColor}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : null}
    </div>
  );
};
