import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../theme";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "./Motion";

export type StickFigureMood =
  | "panic"
  | "pointUp"
  | "pointDown"
  | "think"
  | "shocked"
  | "shield"
  | "thumbsUp";

type StickFigureProps = {
  readonly mood: StickFigureMood;
  readonly dark?: boolean;
  readonly accentColor?: string;
  readonly delayFrames?: number;
  readonly instant?: boolean;
  readonly size?: number;
};

/**
 * Clean, Apple-minimalist animated SVG stick-figure companion.
 * Driven purely by useCurrentFrame() + spring()/interpolate() limb coordinates.
 */
export const StickFigure: React.FC<StickFigureProps> = ({
  mood,
  dark = false,
  accentColor = COLORS.gold,
  delayFrames = 6,
  instant = false,
  size = 148,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = instant
    ? 1
    : spring({
        frame: frame - delayFrames,
        fps,
        config: SPRING_BOUNCY,
      });

  const stroke = dark ? "#FFFFFF" : "#111111";
  const bgBadge = dark ? "rgba(255,255,255,0.08)" : "rgba(17,17,17,0.05)";

  const bobY = Math.sin(frame / 7) * 2.2;
  const trembleX = mood === "panic" ? Math.sin(frame * 1.4) * 2.5 : 0;

  const action = instant
    ? 1
    : spring({
        frame: frame - (delayFrames + 4),
        fps,
        config: SPRING_SNAPPY,
      });

  const headX = 70 + trembleX;
  const headY = 38 + bobY * 0.6;

  let lElbow = [48, 86];
  let lHand = [40, 106];
  let rElbow = [92, 86];
  let rHand = [100, 106];

  if (mood === "panic") {
    const wave = Math.sin(frame / 3.5) * 4;
    lElbow = [44, 62];
    lHand = [52, 34 + wave];
    rElbow = [96, 62];
    rHand = [88, 34 - wave];
  } else if (mood === "pointUp") {
    const reach = interpolate(action, [0, 1], [86, 22]);
    lElbow = [50, 86];
    lHand = [42, 106];
    rElbow = [92, 54];
    rHand = [106, reach];
  } else if (mood === "pointDown") {
    const dip = Math.sin(frame / 5) * 3;
    const reachDown = interpolate(action, [0, 1], [88, 124]) + dip;
    lElbow = [50, 86];
    lHand = [42, 106];
    rElbow = [92, 84];
    rHand = [106, reachDown];
  } else if (mood === "think") {
    const tap = Math.sin(frame / 8) * 2;
    lElbow = [50, 88];
    lHand = [58, 106];
    rElbow = [92, 74];
    rHand = [78, 52 + tap];
  } else if (mood === "shocked") {
    const spread = interpolate(action, [0, 1], [0, 16]);
    lElbow = [44 - spread * 0.4, 72];
    lHand = [34 - spread, 56];
    rElbow = [96 + spread * 0.4, 72];
    rHand = [106 + spread, 56];
  } else if (mood === "shield") {
    lElbow = [48, 80];
    lHand = [46, 62];
    rElbow = [92, 78];
    rHand = [96, 68];
  } else if (mood === "thumbsUp") {
    const lift = interpolate(action, [0, 1], [96, 56]);
    lElbow = [50, 88];
    lHand = [42, 108];
    rElbow = [94, 78];
    rHand = [108, lift];
  }

  return (
    <div
      style={{
        width: size,
        height: Math.round(size * 1.1),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        opacity: interpolate(enter, [0, 0.35], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: String(interpolate(enter, [0, 1], [0.75, 1])),
      }}
    >
      <svg
        width={size}
        height={Math.round(size * 1.1)}
        viewBox="0 0 140 156"
        fill="none"
      >
        <circle cx="70" cy="86" r="56" fill={bgBadge} />
        <ellipse
          cx="70"
          cy="142"
          rx="28"
          ry="5"
          fill={dark ? "rgba(255,255,255,0.14)" : "rgba(17,17,17,0.12)"}
        />
        <path
          d="M70 106 L54 138 M70 106 L86 138"
          stroke={stroke}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <line
          x1={headX}
          y1={headY + 18}
          x2="70"
          y2="106"
          stroke={stroke}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d={`M${headX} ${headY + 28} L${lElbow[0]} ${lElbow[1]} L${lHand[0]} ${lHand[1]}`}
          stroke={stroke}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M${headX} ${headY + 28} L${rElbow[0]} ${rElbow[1]} L${rHand[0]} ${rHand[1]}`}
          stroke={stroke}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx={headX}
          cy={headY}
          r="18"
          fill={dark ? "#1B1B1E" : "#FFFFFF"}
          stroke={stroke}
          strokeWidth="5.5"
        />
        <circle cx={headX - 6} cy={headY - 2} r="2.3" fill={stroke} />
        <circle cx={headX + 6} cy={headY - 2} r="2.3" fill={stroke} />

        {mood === "panic" || mood === "shocked" ? (
          <circle
            cx={headX}
            cy={headY + 7}
            r="4.2"
            fill="none"
            stroke={stroke}
            strokeWidth="2.6"
          />
        ) : mood === "thumbsUp" ? (
          <path
            d={`M${headX - 6} ${headY + 5} Q${headX} ${headY + 11} ${headX + 6} ${headY + 5}`}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ) : (
          <line
            x1={headX - 5}
            y1={headY + 6}
            x2={headX + 5}
            y2={headY + 6}
            stroke={stroke}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        )}

        {mood === "panic" ? (
          <text
            x="108"
            y="30"
            fill={COLORS.red}
            fontSize="24"
            fontWeight="800"
          >
            !
          </text>
        ) : null}

        {mood === "think" ? (
          <text
            x="106"
            y="30"
            fill={accentColor}
            fontSize="24"
            fontWeight="800"
          >
            ?
          </text>
        ) : null}

        {mood === "pointUp" ? (
          <path
            d={`M${rHand[0]} ${rHand[1] - 6} L${rHand[0]} ${rHand[1] - 18} M${rHand[0] - 5} ${rHand[1] - 13} L${rHand[0]} ${rHand[1] - 19} L${rHand[0] + 5} ${rHand[1] - 13}`}
            stroke={accentColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}

        {mood === "pointDown" ? (
          <path
            d={`M${rHand[0]} ${rHand[1] + 4} L${rHand[0]} ${rHand[1] + 16} M${rHand[0] - 5} ${rHand[1] + 11} L${rHand[0]} ${rHand[1] + 17} L${rHand[0] + 5} ${rHand[1] + 11}`}
            stroke={accentColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}

        {mood === "shield" ? (
          <path
            d="M104 54 L122 61 V74 C122 86 114 93 104 97 C94 93 86 86 86 74 V61 L104 54 Z"
            fill="rgba(34, 169, 71, 0.22)"
            stroke={COLORS.green}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        ) : null}

        {mood === "thumbsUp" ? (
          <circle cx={rHand[0] + 3} cy={rHand[1] - 4} r="6.5" fill={COLORS.green} />
        ) : null}
      </svg>
    </div>
  );
};
