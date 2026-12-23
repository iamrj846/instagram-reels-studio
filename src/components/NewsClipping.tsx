import React from "react";
import { Highlight } from "@remotion/rough-notation";
import { Newspaper } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, INTER_FONT, MONO_FONT, SERIF_FONT } from "../theme";
import { SPRING_SNAPPY } from "./Motion";

type NewsClippingProps = {
  readonly masthead: string;
  readonly dateTag: string;
  readonly headlinePrefix: string;
  readonly highlightedPhrase: string;
  readonly headlineSuffix?: string;
  readonly subtext?: string;
  readonly badgeLabel?: string;
  readonly badgeColor?: string;
  readonly highlightColor?: string;
  readonly delayFrames?: number;
  readonly highlightDelayFrames?: number;
  readonly compact?: boolean;
  readonly dark?: boolean;
  readonly scaleFactor?: number;
  readonly instant?: boolean;
};

/**
 * Strictly straight (0deg) editorial financial-wire clipping with animated
 * highlighter stroke on key verified claims. Supports dark mode & crisp 4K scaling.
 */
export const NewsClipping: React.FC<NewsClippingProps> = ({
  masthead,
  dateTag,
  headlinePrefix,
  highlightedPhrase,
  headlineSuffix = "",
  subtext,
  badgeLabel = "NEWS",
  badgeColor = COLORS.red,
  highlightColor,
  delayFrames = 4,
  highlightDelayFrames = 14,
  compact = false,
  dark = false,
  scaleFactor = 1,
  instant = false,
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

  const yOffset = interpolate(enter, [0, 1], [32 * scaleFactor, 0]);
  const scale = interpolate(enter, [0, 1], [0.95, 1]);
  const opacity = interpolate(enter, [0, 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const highlightProgress = instant
    ? 1
    : interpolate(frame, [highlightDelayFrames, highlightDelayFrames + 18], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const s = scaleFactor;
  const resolvedHighlightColor =
    highlightColor ??
    (dark ? "rgba(229, 169, 26, 0.34)" : "rgba(255, 225, 77, 0.72)");

  // Noticeably larger editorial serif & metadata sizing when scaled for 4K dark mode
  const headlineSize = compact
    ? (dark ? 41 : 27) * s
    : (dark ? 48 : 38) * s;

  return (
    <div
      style={{
        width: "100%",
        borderRadius: 24 * s,
        background: dark
          ? "linear-gradient(165deg, #13131A 0%, #0A0A0E 100%)"
          : "linear-gradient(165deg, #FFFDF7 0%, #F7F3E7 100%)",
        border: `${1.8 * s}px solid ${dark ? "#323242" : "#DED7C5"}`,
        boxShadow: dark
          ? `0 ${20 * s}px ${56 * s}px rgba(0, 0, 0, 0.85)`
          : `0 ${14 * s}px ${36 * s}px rgba(17, 17, 17, 0.08)`,
        padding: compact
          ? `${(dark ? 26 : 22) * s}px ${(dark ? 30 : 26) * s}px`
          : `${30 * s}px ${36 * s}px`,
        opacity,
        translate: `0px ${yOffset.toFixed(1)}px`,
        scale: String(scale),
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `${1.5 * s}px solid ${dark ? "#262634" : "#E4DEC9"}`,
          paddingBottom: (dark ? 14 : compact ? 11 : 14) * s,
          marginBottom: (dark ? 16 : compact ? 13 : 18) * s,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 11 * s }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7 * s,
              backgroundColor: badgeColor,
              color: "#FFFFFF",
              fontFamily: INTER_FONT,
              fontSize: (dark ? 20 : compact ? 16 : 20) * s,
              fontWeight: 800,
              letterSpacing: "0.05em",
              padding: dark
                ? `${5 * s}px ${13 * s}px`
                : compact
                  ? `${4 * s}px ${11 * s}px`
                  : `${6 * s}px ${14 * s}px`,
              borderRadius: 10 * s,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            <Newspaper size={(dark ? 20 : compact ? 16 : 18) * s} strokeWidth={2.4} />
            {badgeLabel}
          </span>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: (dark ? 20 : compact ? 16 : 20) * s,
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: dark ? "#C4C4D4" : "#4B4840",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {masthead}
          </span>
        </div>

        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: (dark ? 19 : compact ? 15 : 19) * s,
            fontWeight: 600,
            color: dark ? "#9494A6" : "#7A7569",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {dateTag}
        </span>
      </div>

      <div
        style={{
          fontFamily: SERIF_FONT,
          fontSize: headlineSize,
          fontWeight: 700,
          lineHeight: 1.24,
          letterSpacing: "-0.015em",
          color: dark ? "#FFFFFF" : "#141413",
        }}
      >
        {headlinePrefix}
        <Highlight color={resolvedHighlightColor} progress={highlightProgress}>
          <span
            style={{
              fontWeight: 700,
              color: dark ? "#FFE082" : "#141413",
            }}
          >
            {highlightedPhrase}
          </span>
        </Highlight>
        {headlineSuffix}
      </div>

      {subtext ? (
        <div
          style={{
            marginTop: 14 * s,
            fontFamily: INTER_FONT,
            fontSize: 24 * s,
            fontWeight: 500,
            color: dark ? "#A8A8B6" : "#5C584F",
            lineHeight: 1.35,
          }}
        >
          {subtext}
        </div>
      ) : null}
    </div>
  );
};
