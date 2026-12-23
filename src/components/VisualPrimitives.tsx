import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, INTER_FONT } from "../theme";
import { EASE_APPLE, SPRING_SNAPPY, useCountUp, useDrawProgress } from "./Motion";

type CardProps = {
  readonly children: React.ReactNode;
  readonly width?: number | string;
  readonly padding?: number;
  readonly dark?: boolean;
  readonly style?: React.CSSProperties;
};

export const Card: React.FC<CardProps> = ({
  children,
  width = "100%",
  padding = 36,
  dark = false,
  style,
}) => {
  return (
    <div
      style={{
        width,
        padding,
        borderRadius: 28,
        backgroundColor: dark ? COLORS.darkSurface : COLORS.lightSurface,
        border: `1.5px solid ${dark ? COLORS.darkBorder : COLORS.lightBorder}`,
        boxShadow: dark
          ? "0 20px 50px rgba(0, 0, 0, 0.45)"
          : "0 18px 48px rgba(17, 17, 17, 0.06)",
        fontFamily: INTER_FONT,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

type PillTabProps = {
  readonly label: string;
  readonly active?: boolean;
  readonly accentColor?: string;
  readonly icon?: React.ReactNode;
};

export const PillTab: React.FC<PillTabProps> = ({
  label,
  active = false,
  accentColor = COLORS.lightTextPrimary,
  icon,
}) => {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "14px 26px",
        borderRadius: 999,
        backgroundColor: active ? accentColor : COLORS.lightSurface,
        border: `1.5px solid ${active ? accentColor : COLORS.lightBorder}`,
        color: active ? "#FFFFFF" : COLORS.lightTextSecondary,
        fontFamily: INTER_FONT,
        fontSize: 26,
        fontWeight: 600,
        letterSpacing: "-0.01em",
      }}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
};

type RadialGaugeProps = {
  /** Percentage between 0 and 100. */
  readonly percentage: number;
  readonly size?: number;
  readonly strokeWidth?: number;
  readonly color?: string;
  readonly label?: string;
  readonly valueFormatter?: (currentValue: number) => string;
  readonly delayFrames?: number;
};

export const RadialGauge: React.FC<RadialGaugeProps> = ({
  percentage,
  size = 280,
  strokeWidth = 22,
  color = COLORS.blue,
  label,
  valueFormatter = (v) => `${Math.round(v)}%`,
  delayFrames = 6,
}) => {
  const progress = useDrawProgress(delayFrames, 28);
  const displayValue = useCountUp(percentage, delayFrames, 28);

  const clampedPct = Math.max(0, Math.min(100, percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - (clampedPct / 100) * progress);

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={COLORS.lightBorder}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={targetOffset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          fontFamily: INTER_FONT,
        }}
      >
        <span
          style={{
            fontSize: Math.round(size * 0.2),
            fontWeight: 800,
            color: COLORS.lightTextPrimary,
            letterSpacing: "-0.03em",
          }}
        >
          {valueFormatter(displayValue)}
        </span>
        {label ? (
          <span
            style={{
              fontSize: Math.round(size * 0.085),
              fontWeight: 600,
              color: COLORS.lightTextSecondary,
              marginTop: 4,
            }}
          >
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
};

export type BarDatum = {
  readonly label: string;
  readonly value: number;
  readonly displayValue?: string;
  readonly color?: string;
};

type BarChartProps = {
  readonly data: readonly BarDatum[];
  readonly maxValue?: number;
  readonly height?: number;
  readonly delayFrames?: number;
};

export const BarChart: React.FC<BarChartProps> = ({
  data,
  maxValue,
  height = 300,
  delayFrames = 6,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const resolvedMax =
    maxValue ?? Math.max(...data.map((d) => d.value), 1);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 24,
        width: "100%",
        minHeight: height + 108,
        paddingTop: 48,
        fontFamily: INTER_FONT,
      }}
    >
      {data.map((item, idx) => {
        const barSpring = spring({
          frame: frame - (delayFrames + idx * 4),
          fps,
          config: SPRING_SNAPPY,
        });
        const barHeight = Math.max(
          8,
          (item.value / resolvedMax) * height * barSpring,
        );

        return (
          <div
            key={item.label}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
            }}
          >
            <span
              style={{
                fontSize: 24,
                fontWeight: 700,
                lineHeight: 1.2,
                color: COLORS.lightTextPrimary,
                marginBottom: 12,
                flexShrink: 0,
                opacity: interpolate(barSpring, [0.3, 1], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              {item.displayValue ?? Math.round(item.value * barSpring)}
            </span>
            <div
              style={{
                width: "100%",
                maxWidth: 92,
                height: barHeight,
                flexShrink: 0,
                borderRadius: 18,
                backgroundColor: item.color ?? COLORS.blue,
              }}
            />
            <span
              style={{
                fontSize: 22,
                fontWeight: 600,
                lineHeight: 1.2,
                color: COLORS.lightTextSecondary,
                marginTop: 14,
                flexShrink: 0,
              }}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

type MiniCalendarProps = {
  readonly monthLabel: string;
  readonly daysInMonth?: number;
  readonly highlightedDays?: readonly number[];
  readonly accentColor?: string;
  readonly delayFrames?: number;
};

export const MiniCalendar: React.FC<MiniCalendarProps> = ({
  monthLabel,
  daysInMonth = 30,
  highlightedDays = [],
  accentColor = COLORS.blue,
  delayFrames = 8,
}) => {
  const frame = useCurrentFrame();
  const weekdays = ["M", "T", "W", "T", "F", "S", "S"];
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <Card padding={28}>
      <div
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: COLORS.lightTextPrimary,
          marginBottom: 18,
          letterSpacing: "-0.02em",
        }}
      >
        {monthLabel}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 10,
          textAlign: "center",
        }}
      >
        {weekdays.map((day, idx) => (
          <div
            key={`${day}-${idx}`}
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: COLORS.lightTextSecondary,
              paddingBottom: 6,
            }}
          >
            {day}
          </div>
        ))}
        {days.map((day) => {
          const highlightIdx = highlightedDays.indexOf(day);
          const isHighlighted = highlightIdx !== -1;
          const highlightProgress = isHighlighted
            ? interpolate(
                frame,
                [
                  delayFrames + highlightIdx * 4,
                  delayFrames + highlightIdx * 4 + 8,
                ],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE_APPLE,
                },
              )
            : 0;

          return (
            <div
              key={day}
              style={{
                height: 52,
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: isHighlighted ? 700 : 500,
                backgroundColor:
                  highlightProgress > 0.5 ? accentColor : "transparent",
                color:
                  highlightProgress > 0.5 ? "#FFFFFF" : COLORS.lightTextPrimary,
                scale: isHighlighted
                  ? String(0.92 + 0.08 * highlightProgress)
                  : "1",
              }}
            >
              {day}
            </div>
          );
        })}
      </div>
    </Card>
  );
};

type AnimatedCursorProps = {
  readonly fromX: number;
  readonly fromY: number;
  readonly toX: number;
  readonly toY: number;
  readonly moveStartFrame?: number;
  readonly moveDurationFrames?: number;
  readonly clickFrame?: number;
  readonly size?: number;
};

export const AnimatedCursor: React.FC<AnimatedCursorProps> = ({
  fromX,
  fromY,
  toX,
  toY,
  moveStartFrame = 10,
  moveDurationFrames = 20,
  clickFrame,
  size = 44,
}) => {
  const frame = useCurrentFrame();
  const s = size / 44;
  const moveProgress = interpolate(
    frame,
    [moveStartFrame, moveStartFrame + moveDurationFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_APPLE,
    },
  );

  const x = interpolate(moveProgress, [0, 1], [fromX, toX]);
  const y = interpolate(moveProgress, [0, 1], [fromY, toY]);

  const clickScale =
    clickFrame !== undefined
      ? interpolate(
          frame,
          [clickFrame - 2, clickFrame + 2, clickFrame + 7],
          [1, 0.82, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        )
      : 1;

  const rippleOpacity =
    clickFrame !== undefined
      ? interpolate(frame, [clickFrame, clickFrame + 14], [0.55, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const rippleScale =
    clickFrame !== undefined
      ? interpolate(frame, [clickFrame, clickFrame + 14], [0.3, 1.8], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_APPLE,
        })
      : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        translate: `${x.toFixed(1)}px ${y.toFixed(1)}px`,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {clickFrame !== undefined && frame >= clickFrame ? (
        <div
          style={{
            position: "absolute",
            left: -18 * s,
            top: -18 * s,
            width: 44 * s,
            height: 44 * s,
            borderRadius: 999,
            border: `${3 * s}px solid ${COLORS.blue}`,
            opacity: rippleOpacity,
            scale: String(rippleScale),
          }}
        />
      ) : null}
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        style={{
          scale: String(clickScale),
          filter: `drop-shadow(0 ${6 * s}px ${14 * s}px rgba(0, 0, 0, 0.35))`,
        }}
      >
        <path
          d="M5.5 3.2L19.5 10.6L12.8 13.1L10.3 19.8L5.5 3.2Z"
          fill="#111111"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
