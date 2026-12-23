import React, { useMemo } from "react";
import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  interpolateColors,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, JAKARTA_FONT, SAFE_ZONE } from "../theme";

type PhraseToken = {
  readonly text: string;
  readonly fromMs: number;
  readonly toMs: number;
};

type PhrasePage = {
  readonly startMs: number;
  readonly endMs: number;
  readonly tokens: PhraseToken[];
};

/**
 * Groups word-level captions into natural 3-5 word Hinglish phrases,
 * never crossing sentence endings or leaving awkward 1-2 word fragments.
 */
function buildNaturalPhrasePages(captions: readonly Caption[]): PhrasePage[] {
  const pages: PhrasePage[] = [];
  let bucket: Caption[] = [];
  let charCount = 0;

  const flush = () => {
    if (bucket.length === 0) return;
    const tokens: PhraseToken[] = bucket.map((c, idx) => ({
      text: idx === 0 ? c.text.trimStart() : c.text,
      fromMs: c.startMs,
      toMs: c.endMs,
    }));
    pages.push({
      startMs: bucket[0].startMs,
      endMs: bucket[bucket.length - 1].endMs,
      tokens,
    });
    bucket = [];
    charCount = 0;
  };

  for (let i = 0; i < captions.length; i++) {
    const cap = captions[i];
    const trimmed = cap.text.trim();
    if (!trimmed) continue;

    bucket.push(cap);
    charCount += trimmed.length + 1;

    const next = i + 1 < captions.length ? captions[i + 1] : null;
    const gapToNext = next ? next.startMs - cap.endMs : 9999;

    const isSentenceEnd =
      Boolean(cap.pageBreakAfter) || /[.?!]$/.test(trimmed);
    const isCommaBreak = /,$/.test(trimmed) && bucket.length >= 3;
    const isPauseBreak = gapToNext > 520 && bucket.length >= 2;
    const isFullPhrase =
      bucket.length >= 5 || (bucket.length >= 3 && charCount >= 26);

    // Avoid leaving a 1-word orphan before a sentence end when easy to keep together
    const nextIsLastOfSentence =
      next &&
      (Boolean(next.pageBreakAfter) || /[.?!]$/.test(next.text.trim())) &&
      bucket.length < 6 &&
      charCount < 32;

    if (isSentenceEnd) {
      flush();
    } else if ((isCommaBreak || isPauseBreak || isFullPhrase) && !nextIsLastOfSentence) {
      flush();
    }
  }
  flush();

  return pages;
}

export type WordCaptionsProps = {
  readonly captions: readonly Caption[];
  /**
   * Milliseconds from the start of the video during which the dark hook theme
   * (#686870 -> #FFFFFF) is used instead of the light theme (#AEACA5 -> #111111).
   */
  readonly darkUntilMs?: number;
  /** Force a specific theme instead of switching at darkUntilMs. */
  readonly theme?: "auto" | "light" | "dark";
  /** Vertical offset inside the upper-middle safe zone (px). Default: 335. */
  readonly top?: number;
  /** Font size in px. Default: 64. */
  readonly fontSize?: number;
  /** Maximum container width in px. Default: 960. */
  readonly maxWidth?: number;
  /** Optional offset added to the current frame time (ms). Default: 0. */
  readonly timeOffsetMs?: number;
  /** Resolution multiplier (1 for 1080p, 2 for 4K). Default: 1. */
  readonly scaleFactor?: number;
  /** Optional per-word accent color override when spoken (e.g. Gold/Crimson power words). */
  readonly accentColorFn?: (word: string) => string | undefined;
};

export const WordCaptions: React.FC<WordCaptionsProps> = ({
  captions,
  darkUntilMs = 0,
  theme = "auto",
  top = SAFE_ZONE.captionTop,
  fontSize = 64,
  maxWidth = SAFE_ZONE.captionWidth,
  timeOffsetMs = 0,
  scaleFactor = 1,
  accentColorFn,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pages = useMemo(() => buildNaturalPhrasePages(captions), [captions]);
  const currentMs = (frame / fps) * 1000 + timeOffsetMs;

  const activePageIndex = useMemo(() => {
    for (let i = pages.length - 1; i >= 0; i--) {
      const page = pages[i];
      const nextPageStart =
        i + 1 < pages.length ? pages[i + 1].startMs : page.endMs + 500;
      const visibleUntilMs = Math.min(page.endMs + 420, nextPageStart);
      if (currentMs >= page.startMs && currentMs < visibleUntilMs) {
        return i;
      }
    }
    return -1;
  }, [pages, currentMs]);

  if (activePageIndex === -1) {
    return null;
  }

  const page = pages[activePageIndex];
  const isDark =
    theme === "dark" || (theme === "auto" && currentMs < darkUntilMs);

  const inactiveColor = isDark ? COLORS.darkTextMuted : COLORS.lightTextMuted;
  const activeColor = isDark
    ? COLORS.darkTextPrimary
    : COLORS.lightTextPrimary;

  const pageOpacity = interpolate(
    currentMs,
    [page.startMs, page.startMs + 80],
    [0.35, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const pageTranslateY = interpolate(
    currentMs,
    [page.startMs, page.startMs + 95],
    [8 * scaleFactor, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: top,
        zIndex: 40,
      }}
    >
      <div
        style={{
          maxWidth,
          width: "100%",
          paddingLeft: 24 * scaleFactor,
          paddingRight: 24 * scaleFactor,
          textAlign: "center",
          fontFamily: JAKARTA_FONT,
          fontSize,
          fontWeight: 800,
          lineHeight: 1.24,
          letterSpacing: "-0.02em",
          wordSpacing: "0.09em",
          opacity: pageOpacity,
          translate: `0px ${pageTranslateY.toFixed(2)}px`,
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          textShadow: isDark
            ? `0 ${4 * scaleFactor}px ${20 * scaleFactor}px rgba(0, 0, 0, 0.72)`
            : `0 ${2 * scaleFactor}px ${12 * scaleFactor}px rgba(243, 240, 232, 0.9)`,
        }}
      >
        {page.tokens.map((token, idx) => {
          const leadingSpace = token.text.startsWith(" ") ? " " : "";
          const wordText = leadingSpace ? token.text.slice(1) : token.text;
          const targetActiveColor =
            (accentColorFn ? accentColorFn(wordText) : undefined) ?? activeColor;
          const color = interpolateColors(
            currentMs,
            [token.fromMs - 25, token.fromMs + 45],
            [inactiveColor, targetActiveColor],
          );

          const isCurrentlySpoken =
            currentMs >= token.fromMs && currentMs <= token.toMs + 35;
          const wordScale = isCurrentlySpoken
            ? interpolate(
                currentMs,
                [token.fromMs, token.fromMs + 55, token.toMs + 35],
                [1.0, 1.045, 1.0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )
            : 1;

          return (
            <React.Fragment key={`${page.startMs}-${idx}-${token.fromMs}`}>
              {leadingSpace}
              <span
                style={{
                  color,
                  display: "inline-block",
                  scale: String(wordScale),
                }}
              >
                {wordText}
              </span>
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
