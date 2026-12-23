import React from "react";
import { LightLeak } from "@remotion/light-leaks";
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { AbsoluteFill, interpolate } from "remotion";

export { zoomBlur } from "./zoom-blur";
export { whipPan } from "./whip-pan";
export { focusPull } from "./focus-pull";

export type FilmBurnProps = {
  readonly seed?: number;
  readonly hueShift?: number;
};

const FilmBurnPresentation: React.FC<
  TransitionPresentationComponentProps<FilmBurnProps>
> = ({ children, presentationProgress, presentationDirection, passedProps }) => {
  const { seed = 2.31, hueShift = 38 } = passedProps;
  const entering = presentationDirection === "entering";
  const p = presentationProgress;
  const leakAlpha = Math.sin(p * Math.PI) * 0.92;

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: entering ? p : 1 - p,
          filter: `brightness(${entering ? 1 + (1 - p) * 0.35 : 1 + p * 0.4})`,
        }}
      >
        {children}
      </AbsoluteFill>
      {entering ? (
        <AbsoluteFill style={{ opacity: leakAlpha, mixBlendMode: "screen", pointerEvents: "none" }}>
          <LightLeak seed={Math.round(seed * 10)} hueShift={hueShift} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

export function filmBurn(
  props: FilmBurnProps = {},
): TransitionPresentation<FilmBurnProps> {
  return {
    component: FilmBurnPresentation,
    props,
  };
}

export type CrosswarpProps = {
  readonly direction?: "left" | "right";
};

const CrosswarpPresentation: React.FC<
  TransitionPresentationComponentProps<CrosswarpProps>
> = ({ children, presentationProgress, presentationDirection, passedProps }) => {
  const { direction = "right" } = passedProps;
  const sign = direction === "right" ? 1 : -1;
  const entering = presentationDirection === "entering";
  const p = presentationProgress;

  const translateX = entering
    ? interpolate(p, [0, 1], [180 * sign, 0])
    : interpolate(p, [0, 1], [0, -180 * sign]);
  const scaleX = entering
    ? interpolate(p, [0, 0.5, 1], [1.18, 1.06, 1.0])
    : interpolate(p, [0, 0.5, 1], [1.0, 1.12, 1.2]);
  const skewX = entering
    ? interpolate(p, [0, 1], [-8 * sign, 0])
    : interpolate(p, [0, 1], [0, 8 * sign]);

  return (
    <AbsoluteFill
      style={{
        opacity: entering ? p : 1 - p,
        transform: `translateX(${translateX.toFixed(1)}px) scaleX(${scaleX.toFixed(3)}) skewX(${skewX.toFixed(2)}deg)`,
        filter: `blur(${(entering ? (1 - p) : p) * 10}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

export function crosswarp(
  props: CrosswarpProps = {},
): TransitionPresentation<CrosswarpProps> {
  return {
    component: CrosswarpPresentation,
    props,
  };
}
