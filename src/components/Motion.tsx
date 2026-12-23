import React from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  type SpringConfig,
} from "remotion";

export const SPRING_SNAPPY: Partial<SpringConfig> = {
  damping: 22,
  stiffness: 240,
  mass: 0.85,
};

export const SPRING_SMOOTH: Partial<SpringConfig> = {
  damping: 28,
  stiffness: 160,
  mass: 1,
};

export const SPRING_BOUNCY: Partial<SpringConfig> = {
  damping: 14,
  stiffness: 200,
  mass: 0.9,
};

export const EASE_APPLE = Easing.bezier(0.22, 1, 0.36, 1);

export const usePopIn = (
  delayFrames = 0,
  config: Partial<SpringConfig> = SPRING_SNAPPY,
): { opacity: number; scale: number } => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delayFrames,
    fps,
    config,
    durationInFrames: Math.round(0.45 * fps),
  });

  return {
    opacity: interpolate(progress, [0, 0.45], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    scale: interpolate(progress, [0, 1], [0.88, 1]),
  };
};

export const useSlideUp = (
  delayFrames = 0,
  distancePx = 40,
  config: Partial<SpringConfig> = SPRING_SMOOTH,
): { opacity: number; translate: string } => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delayFrames,
    fps,
    config,
  });

  const y = interpolate(progress, [0, 1], [distancePx, 0]);
  const opacity = interpolate(progress, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return {
    opacity,
    translate: `0px ${y.toFixed(2)}px`,
  };
};

export const useFadeIn = (
  delayFrames = 0,
  durationFrames = 10,
): number => {
  const frame = useCurrentFrame();
  return interpolate(frame, [delayFrames, delayFrames + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_APPLE,
  });
};

export const useDrawProgress = (
  delayFrames = 0,
  durationFrames = 24,
): number => {
  const frame = useCurrentFrame();
  return interpolate(frame, [delayFrames, delayFrames + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_APPLE,
  });
};

export const useCountUp = (
  target: number,
  delayFrames = 0,
  durationFrames = 24,
): number => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [delayFrames, delayFrames + durationFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_APPLE,
    },
  );
  return target * progress;
};

type MotionWrapperProps = {
  readonly children: React.ReactNode;
  readonly delay?: number;
  readonly distance?: number;
  readonly style?: React.CSSProperties;
};

export const PopIn: React.FC<MotionWrapperProps> = ({
  children,
  delay = 0,
  style,
}) => {
  const { opacity, scale } = usePopIn(delay);
  return (
    <div
      style={{
        opacity,
        scale: String(scale),
        transformOrigin: "center center",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const SlideUp: React.FC<MotionWrapperProps> = ({
  children,
  delay = 0,
  distance = 40,
  style,
}) => {
  const { opacity, translate } = useSlideUp(delay, distance);
  return (
    <div
      style={{
        opacity,
        translate,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
