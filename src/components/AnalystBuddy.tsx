import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../theme";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "./Motion";

export type BuddyMood =
  | "panic"
  | "pointDown"
  | "think"
  | "shocked"
  | "shield"
  | "thumbsUp"
  | "magnify";

type AnalystBuddyProps = {
  readonly mood: BuddyMood;
  readonly accentColor?: string;
  readonly delayFrames?: number;
  readonly instant?: boolean;
  readonly size?: number;
};

/**
 * Stylized, expressive dark-mode fintech character companion (upgrade from plain stick figure):
 * Rounded layered silhouette, collared tech hoodie + accent core badge, animated blinking eyes,
 * eyewear visor rim, and contextual props (magnifying glass, shield, laser pointer, alert sparks).
 */
export const AnalystBuddy: React.FC<AnalystBuddyProps> = ({
  mood,
  accentColor = COLORS.blue,
  delayFrames = 6,
  instant = false,
  size = 336,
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

  const action = instant
    ? 1
    : spring({
        frame: frame - (delayFrames + 4),
        fps,
        config: SPRING_SNAPPY,
      });

  const bobY = Math.sin(frame / 7) * 2.6;
  const trembleX = mood === "panic" ? Math.sin(frame * 1.45) * 2.6 : 0;
  // Natural periodic eye blink
  const blinkCycle = frame % 84;
  const isBlinking =
    mood !== "panic" && mood !== "shocked" && blinkCycle >= 78 && blinkCycle <= 81;

  const headX = 80 + trembleX;
  const headY = 42 + bobY * 0.65;

  // Limb coordinates
  let lElbow = [50, 96];
  let lHand = [40, 120];
  let rElbow = [110, 96];
  let rHand = [120, 120];

  if (mood === "panic") {
    const wave = Math.sin(frame / 3.2) * 5;
    lElbow = [44, 68];
    lHand = [54, 38 + wave];
    rElbow = [116, 68];
    rHand = [106, 38 - wave];
  } else if (mood === "pointDown") {
    const dip = Math.sin(frame / 5) * 3.5;
    const reachDown = interpolate(action, [0, 1], [96, 138]) + dip;
    lElbow = [50, 96];
    lHand = [42, 118];
    rElbow = [112, 94];
    rHand = [126, reachDown];
  } else if (mood === "think" || mood === "magnify") {
    const tap = Math.sin(frame / 8) * 2.5;
    lElbow = [50, 98];
    lHand = [56, 118];
    rElbow = [110, 82];
    rHand = [96, 58 + tap];
  } else if (mood === "shocked") {
    const spread = interpolate(action, [0, 1], [0, 16]);
    lElbow = [44 - spread * 0.4, 78];
    lHand = [32 - spread, 56];
    rElbow = [116 + spread * 0.4, 78];
    rHand = [128 + spread, 56];
  } else if (mood === "shield") {
    lElbow = [50, 90];
    lHand = [48, 70];
    rElbow = [110, 88];
    rHand = [114, 76];
  } else if (mood === "thumbsUp") {
    const lift = interpolate(action, [0, 1], [108, 60]);
    lElbow = [50, 98];
    lHand = [42, 120];
    rElbow = [112, 86];
    rHand = [128, lift];
  }

  return (
    <div
      style={{
        width: size,
        height: Math.round(size * 1.12),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        opacity: interpolate(enter, [0, 0.35], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: String(interpolate(enter, [0, 1], [0.78, 1])),
      }}
    >
      <svg
        width={size}
        height={Math.round(size * 1.12)}
        viewBox="0 0 160 180"
        fill="none"
      >
        <defs>
          <radialGradient id="buddyAura" cx="50%" cy="54%" r="50%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle luminous studio aura + floor shadow */}
        <circle cx="80" cy="96" r="68" fill="url(#buddyAura)" />
        <ellipse cx="80" cy="162" rx="34" ry="6" fill="rgba(255,255,255,0.12)" />

        {/* Legs / sneakers */}
        <path
          d="M66 122 L58 156 M94 122 L102 156"
          stroke="#FFFFFF"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <ellipse cx="55" cy="158" rx="9" ry="4.5" fill={accentColor} />
        <ellipse cx="105" cy="158" rx="9" ry="4.5" fill={accentColor} />

        {/* Rounded jacket torso */}
        <rect
          x="56"
          y="72"
          width="48"
          height="54"
          rx="20"
          fill="#181822"
          stroke="#FFFFFF"
          strokeWidth="5"
        />
        {/* Glowing chest tie / core beacon */}
        <path d="M80 76 L73 94 L80 112 L87 94 Z" fill={accentColor} />

        {/* Arms + gloved hands */}
        <path
          d={`M58 80 L${lElbow[0]} ${lElbow[1]} L${lHand[0]} ${lHand[1]}`}
          stroke="#FFFFFF"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={lHand[0]} cy={lHand[1]} r="5.5" fill={accentColor} />

        <path
          d={`M102 80 L${rElbow[0]} ${rElbow[1]} L${rHand[0]} ${rHand[1]}`}
          stroke="#FFFFFF"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={rHand[0]} cy={rHand[1]} r="5.5" fill={accentColor} />

        {/* Head with headphones / sleek rim */}
        <rect
          x={headX - 24}
          y={headY - 12}
          width="48"
          height="24"
          rx="12"
          fill="none"
          stroke={accentColor}
          strokeWidth="3.5"
        />
        <circle
          cx={headX}
          cy={headY}
          r="21"
          fill="#12121A"
          stroke="#FFFFFF"
          strokeWidth="5"
        />
        {/* Earcups */}
        <rect x={headX - 25} y={headY - 7} width="6" height="14" rx="3" fill={accentColor} />
        <rect x={headX + 19} y={headY - 7} width="6" height="14" rx="3" fill={accentColor} />

        {/* Expressive eyes */}
        {isBlinking ? (
          <>
            <line
              x1={headX - 11}
              y1={headY - 2}
              x2={headX - 3}
              y2={headY - 2}
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <line
              x1={headX + 3}
              y1={headY - 2}
              x2={headX + 11}
              y2={headY - 2}
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </>
        ) : mood === "panic" || mood === "shocked" ? (
          <>
            <circle cx={headX - 7} cy={headY - 3} r="4" fill="#FFFFFF" />
            <circle cx={headX - 7} cy={headY - 3} r="1.6" fill="#000000" />
            <circle cx={headX + 7} cy={headY - 3} r="4" fill="#FFFFFF" />
            <circle cx={headX + 7} cy={headY - 3} r="1.6" fill="#000000" />
          </>
        ) : (
          <>
            <circle cx={headX - 7} cy={headY - 3} r="3" fill="#FFFFFF" />
            <circle cx={headX + 7} cy={headY - 3} r="3" fill="#FFFFFF" />
          </>
        )}

        {/* Mouth expression */}
        {mood === "panic" || mood === "shocked" ? (
          <circle
            cx={headX}
            cy={headY + 8}
            r="4.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
          />
        ) : mood === "thumbsUp" ? (
          <path
            d={`M${headX - 6} ${headY + 6} Q${headX} ${headY + 12} ${headX + 6} ${headY + 6}`}
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : (
          <line
            x1={headX - 5}
            y1={headY + 7}
            x2={headX + 5}
            y2={headY + 7}
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}

        {/* Contextual animated props */}
        {mood === "panic" ? (
          <g>
            <text x="122" y="34" fill={COLORS.red} fontSize="28" fontWeight="900">
              !
            </text>
            <text x="26" y="38" fill={COLORS.amber} fontSize="22" fontWeight="900">
              !
            </text>
          </g>
        ) : null}

        {mood === "think" ? (
          <text x="120" y="34" fill={accentColor} fontSize="28" fontWeight="900">
            ?
          </text>
        ) : null}

        {mood === "magnify" ? (
          <g>
            <circle
              cx={rHand[0] + 10}
              cy={rHand[1] - 12}
              r="11"
              fill="rgba(0, 122, 255, 0.25)"
              stroke="#60A5FA"
              strokeWidth="3.5"
            />
            <line
              x1={rHand[0] + 2}
              y1={rHand[1] - 4}
              x2={rHand[0] - 4}
              y2={rHand[1] + 2}
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>
        ) : null}

        {mood === "pointDown" ? (
          <path
            d={`M${rHand[0]} ${rHand[1] + 6} L${rHand[0]} ${rHand[1] + 22} M${rHand[0] - 6} ${rHand[1] + 16} L${rHand[0]} ${rHand[1] + 23} L${rHand[0] + 6} ${rHand[1] + 16}`}
            stroke={accentColor}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}

        {mood === "shield" ? (
          <path
            d="M118 58 L138 66 V82 C138 96 129 104 118 109 C107 104 98 96 98 82 V66 L118 58 Z"
            fill="rgba(34, 169, 71, 0.26)"
            stroke={COLORS.green}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
        ) : null}

        {mood === "thumbsUp" ? (
          <circle cx={rHand[0] + 5} cy={rHand[1] - 5} r="8" fill={COLORS.green} />
        ) : null}
      </svg>
    </div>
  );
};
