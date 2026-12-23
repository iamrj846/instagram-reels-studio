import React from "react";

type GoldBarProps = {
  readonly width?: number;
  readonly height?: number;
  readonly style?: React.CSSProperties;
};

export const GoldBarSvg: React.FC<GoldBarProps> = ({
  width = 110,
  height = 56,
  style,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 120 62"
      fill="none"
      style={style}
    >
      <defs>
        <linearGradient id="goldTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE57F" />
          <stop offset="55%" stopColor="#F5B82E" />
          <stop offset="100%" stopColor="#D48E0D" />
        </linearGradient>
        <linearGradient id="goldSide" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9820B" />
          <stop offset="100%" stopColor="#8F5704" />
        </linearGradient>
      </defs>
      {/* Base trapezoid */}
      <path
        d="M16 14L104 14L116 48L4 48L16 14Z"
        fill="url(#goldTop)"
        stroke="#B97709"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Bottom bevel */}
      <path
        d="M4 48L116 48L112 58L8 58L4 48Z"
        fill="url(#goldSide)"
        stroke="#8F5704"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Specular gleam */}
      <path d="M36 16L52 16L42 46L26 46L36 16Z" fill="rgba(255,255,255,0.34)" />
    </svg>
  );
};
