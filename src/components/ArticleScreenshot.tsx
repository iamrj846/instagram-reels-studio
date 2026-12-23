import React from "react";
import { Highlight } from "@remotion/rough-notation";
import { BadgeCheck, Bookmark, Share2 } from "lucide-react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, INTER_FONT, MONO_FONT, SERIF_FONT } from "../theme";
import { SPRING_SNAPPY } from "./Motion";

type ArticleScreenshotProps = {
  readonly outletName: string;
  readonly outletInitials: string;
  readonly outletColor?: string;
  readonly dateLabel: string;
  readonly byline?: string;
  readonly headlinePrefix: string;
  readonly highlightedPhrase: string;
  readonly headlineSuffix?: string;
  readonly leadSnippet: string;
  readonly thumbnailAsset?: string;
  readonly sparklinePath?: string;
  readonly sparklineColor?: string;
  readonly highlightColor?: string;
  readonly delayFrames?: number;
  readonly highlightDelayFrames?: number;
  readonly instant?: boolean;
  readonly scaleFactor?: number;
  readonly focusMode?: boolean;
};

/**
 * Rich, large dark-mode mobile news article screenshot card (straight 0deg).
 * Replaces plain 2-line news cards with authentic publication masthead,
 * verified check, byline, large editorial serif headline with highlight,
 * embedded thumbnail/chart strip, excerpt line, and article action bar.
 */
export const ArticleScreenshot: React.FC<ArticleScreenshotProps> = ({
  outletName,
  outletInitials,
  outletColor = COLORS.blue,
  dateLabel,
  byline = "Markets & Tech Desk • 3 min read",
  headlinePrefix,
  highlightedPhrase,
  headlineSuffix = "",
  leadSnippet,
  thumbnailAsset,
  sparklinePath,
  sparklineColor = COLORS.green,
  highlightColor = "rgba(229, 169, 26, 0.34)",
  delayFrames = 4,
  highlightDelayFrames = 14,
  instant = false,
  scaleFactor = 2,
  focusMode = false,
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

  const s = scaleFactor;
  const yOffset = interpolate(enter, [0, 1], [30 * s, 0]);
  const scale = interpolate(enter, [0, 1], [0.95, 1]);
  const opacity = interpolate(enter, [0, 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const highlightProgress = instant
    ? 1
    : interpolate(
        frame,
        [highlightDelayFrames, highlightDelayFrames + 18],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      );

  return (
    <div
      style={{
        width: "100%",
        borderRadius: 24 * s,
        background: "linear-gradient(170deg, #13131C 0%, #09090D 100%)",
        border: `${1.8 * s}px solid #303042`,
        boxShadow: `0 ${20 * s}px ${56 * s}px rgba(0, 0, 0, 0.88)`,
        padding: focusMode ? `${20 * s}px ${26 * s}px` : `${22 * s}px ${26 * s}px`,
        opacity,
        translate: `0px ${yOffset.toFixed(1)}px`,
        scale: String(scale),
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top Publication Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `${1.4 * s}px solid #232330`,
          paddingBottom: (focusMode ? 10 : 11) * s,
          marginBottom: (focusMode ? 12 : 13) * s,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 * s }}>
          <div
            style={{
              width: (focusMode ? 32 : 30) * s,
              height: (focusMode ? 32 : 30) * s,
              borderRadius: 8 * s,
              backgroundColor: outletColor,
              color: "#FFFFFF",
              fontFamily: SERIF_FONT,
              fontSize: (focusMode ? 17 : 15) * s,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {outletInitials}
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 * s }}>
              <span
                style={{
                  fontFamily: INTER_FONT,
                  fontSize: (focusMode ? 22 : 17) * s,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  letterSpacing: "-0.01em",
                }}
              >
                {outletName}
              </span>
              <BadgeCheck size={(focusMode ? 20 : 16) * s} color={COLORS.blue} />
            </div>
            {!focusMode ? (
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 12 * s,
                  fontWeight: 600,
                  color: "#8E8EA0",
                }}
              >
                {byline}
              </div>
            ) : null}
          </div>
        </div>

        <span
          style={{
            padding: focusMode ? `${5 * s}px ${13 * s}px` : `${4 * s}px ${10 * s}px`,
            borderRadius: 999,
            backgroundColor: "#1B1B26",
            border: `${1 * s}px solid #2D2D3E`,
            fontFamily: MONO_FONT,
            fontSize: (focusMode ? 16 : 12.5) * s,
            fontWeight: 700,
            color: "#C4C4D4",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {dateLabel}
        </span>
      </div>

      {/* Article Body: Headline + Embedded Visual / Sparkline Preview */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18 * s,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: SERIF_FONT,
              fontSize: (focusMode ? 45 : 36) * s,
              fontWeight: 700,
              lineHeight: focusMode ? 1.15 : 1.18,
              letterSpacing: "-0.015em",
              color: "#FFFFFF",
            }}
          >
            {headlinePrefix}
            <Highlight color={highlightColor} progress={highlightProgress}>
              <span style={{ fontWeight: 700, color: "#FFE082" }}>
                {highlightedPhrase}
              </span>
            </Highlight>
            {headlineSuffix}
          </div>

          {leadSnippet ? (
            <div
              style={{
                marginTop: (focusMode ? 10 : 8) * s,
                fontFamily: INTER_FONT,
                fontSize: (focusMode ? 22 : 16) * s,
                fontWeight: focusMode ? 600 : 500,
                color: focusMode ? "#C4C4D6" : "#A4A4B6",
                lineHeight: 1.28,
              }}
            >
              {leadSnippet}
            </div>
          ) : null}
        </div>

        {thumbnailAsset ? (
          <div
            style={{
              width: 112 * s,
              height: 112 * s,
              borderRadius: 16 * s,
              backgroundColor: "#040407",
              border: `${1.2 * s}px solid #2A2A38`,
              overflow: "hidden",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Img
              src={staticFile(thumbnailAsset)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        ) : sparklinePath ? (
          <div
            style={{
              width: 126 * s,
              height: 76 * s,
              borderRadius: 14 * s,
              backgroundColor: "#09090F",
              border: `${1.2 * s}px solid #262634`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 8 * s,
              flexShrink: 0,
            }}
          >
            <svg width="100%" height="100%" viewBox="0 0 118 54" fill="none">
              <path
                d={sparklinePath}
                stroke={sparklineColor}
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        ) : null}
      </div>

      {/* Article Footer Action Bar */}
      {!focusMode ? (
        <div
          style={{
            marginTop: 11 * s,
            paddingTop: 9 * s,
            borderTop: `${1 * s}px solid #1E1E2A`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "#7E7E90",
            fontFamily: MONO_FONT,
            fontSize: 11.5 * s,
            fontWeight: 700,
          }}
        >
          <span>VERIFIED SOURCE REPORT</span>
          <div style={{ display: "flex", alignItems: "center", gap: 14 * s }}>
            <Bookmark size={14 * s} />
            <Share2 size={14 * s} />
          </div>
        </div>
      ) : null}
    </div>
  );
};
