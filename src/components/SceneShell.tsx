import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, INTER_FONT, SAFE_ZONE } from "../theme";

type SceneShellProps = {
  readonly variant?: "dark" | "light" | "black";
  readonly children: React.ReactNode;
  readonly zone3?: React.ReactNode;
  readonly paddingTop?: number;
  readonly paddingBottom?: number;
  readonly paddingHorizontal?: number;
  readonly gridSize?: number;
  readonly zoneGap?: number;
  readonly mainGap?: number;
  readonly accentGlow?: string;
  readonly style?: React.CSSProperties;
};

/**
 * Virtual 3-Row Grid Layout (NO visible divider lines):
 *   First Half (0..50% height):
 *     - Row 1: Hinglish Subtitles (WordCaptions overlay)
 *     - Row 2: Stick Figure + Supporting Visual / News Clipping (passed via `zone3`)
 *   Second Half (50%..100% height):
 *     - Row 3: Main Visual Stage (`children`), pushed cleanly into the second half
 */
export const SceneShell: React.FC<SceneShellProps> = ({
  variant = "light",
  children,
  zone3,
  paddingTop = 540,
  paddingBottom = 240,
  paddingHorizontal = SAFE_ZONE.horizontal,
  gridSize = 56,
  zoneGap = 24,
  mainGap = 22,
  accentGlow,
  style,
}) => {
  const isDark = variant === "dark" || variant === "black";
  const isPureBlack = variant === "black";
  const gridColor = isDark
    ? isPureBlack
      ? "rgba(255, 255, 255, 0.04)"
      : "rgba(255, 255, 255, 0.045)"
    : "rgba(17, 17, 17, 0.05)";

  const defaultGlow = isPureBlack
    ? "radial-gradient(circle at 50% 62%, rgba(217, 45, 32, 0.13) 0%, rgba(0, 0, 0, 0) 64%)"
    : isDark
      ? "radial-gradient(circle at 50% 62%, rgba(217, 45, 32, 0.16) 0%, rgba(17, 17, 17, 0) 64%)"
      : "radial-gradient(circle at 50% 62%, rgba(255, 255, 255, 0.85) 0%, rgba(243, 240, 232, 0) 72%)";

  const hasSupportingRow = zone3 !== undefined && zone3 !== null;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isPureBlack
          ? COLORS.pureBlack
          : isDark
            ? COLORS.darkBg
            : COLORS.lightBg,
        color: isDark ? COLORS.darkTextPrimary : COLORS.lightTextPrimary,
        fontFamily: INTER_FONT,
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Seamless background graph-paper grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(to right, ${gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)`,
          backgroundSize: `${gridSize}px ${gridSize}px`,
          pointerEvents: "none",
        }}
      />
      {/* Radial depth glow */}
      <AbsoluteFill
        style={{
          background: accentGlow ?? defaultGlow,
          pointerEvents: "none",
        }}
      />

      {/* Virtual Row 2 (First Half) + Row 3 (Second Half) */}
      <AbsoluteFill
        style={{
          paddingTop,
          paddingBottom,
          paddingLeft: paddingHorizontal,
          paddingRight: paddingHorizontal,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: hasSupportingRow ? "space-between" : "center",
          gap: zoneGap,
        }}
      >
        {/* Row 2: First-half supporting dock (Stick Figure + Supporting Visual / News Clipping) */}
        {hasSupportingRow ? (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
              flexShrink: 0,
            }}
          >
            {zone3}
          </div>
        ) : null}

        {/* Row 3: Main Visual Stage pushed cleanly into the second half */}
        <div
          style={{
            width: "100%",
            flex: hasSupportingRow ? 1 : undefined,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: mainGap,
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const DarkHookScene: React.FC<Omit<SceneShellProps, "variant">> = (
  props,
) => <SceneShell variant="dark" {...props} />;

export const LightExplainerScene: React.FC<
  Omit<SceneShellProps, "variant">
> = (props) => <SceneShell variant="light" {...props} />;

export const BlackExplainerScene: React.FC<
  Omit<SceneShellProps, "variant">
> = (props) => (
  <SceneShell
    variant="black"
    paddingTop={1055}
    paddingBottom={420}
    paddingHorizontal={84}
    gridSize={112}
    zoneGap={36}
    mainGap={42}
    {...props}
  />
);
