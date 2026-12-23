import React, { useMemo } from "react";
import type { Caption } from "@remotion/captions";
import { noise2D } from "@remotion/noise";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MONO_FONT } from "../theme";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "./Motion";

export type PresenterMode = "full" | "lowerHalf" | "pip" | "hidden";

export type TalkingPresenterProps = {
  /** Transparent Colab ProRes 4444 (.mov) or WebM alpha video path under `public/` */
  readonly videoSrc?: string;
  /** High-res transparent PNG portrait cutout under `public/` (used when videoSrc is absent or for M1 preview) */
  readonly cutoutSrc?: string;
  /** Active display layout mode */
  readonly mode?: PresenterMode;
  /** Optional circular vs rounded-rect shape in PiP mode */
  readonly pipShape?: "circle" | "rounded";
  /** Rim backlight glow color matching current narrative beat */
  readonly rimColor?: string;
  /** Optional synced captions array for audio-reactive subtle micro-motion during cutout fallback */
  readonly captions?: readonly Caption[];
  /** Optional subtle presenter label tag shown only in PiP mode */
  readonly pipBadge?: string;
  /** Optional entrance delay frames */
  readonly delayFrames?: number;
};

/**
 * Photorealistic Talking Presenter Overlay (`src/components/TalkingPresenter.tsx`).
 * - Supports true hardware-decoded transparent ProRes 4444 (`yuva444p10le`) video from Colab (`EchoMimicV2` / `Hallo2` + `BRIA RMBG-2.0`)
 * - Falls back cleanly to high-res `rembg` portrait cutout with organic M1 `noise2D` breathing/cadence motion
 * - Switches fluidly across `full`, `lowerHalf`, `pip`, and `hidden` (auto-exit for data shock beats).
 */
export const TalkingPresenter: React.FC<TalkingPresenterProps> = ({
  videoSrc,
  cutoutSrc,
  mode = "lowerHalf",
  pipShape = "rounded",
  rimColor = "#F59E0B",
  captions = [],
  pipBadge,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: mode === "pip" ? SPRING_BOUNCY : SPRING_SNAPPY,
  });

  // Determine whether voice is currently speaking (drives organic speech cadence on cutout)
  const isSpeaking = useMemo(() => {
    if (captions.length === 0) return true;
    for (let i = 0; i < captions.length; i++) {
      if (currentMs >= captions[i].startMs - 40 && currentMs <= captions[i].endMs + 40) {
        return true;
      }
    }
    return false;
  }, [captions, currentMs]);

  if (mode === "hidden") {
    return null;
  }

  // Organic studio breathing + subtle conversational head sway driven by Perlin noise
  const t = frame * 0.035;
  const speechBoost = isSpeaking ? 1.0 : 0.35;
  const breathY = noise2D("breath-y", t * 0.7, 0) * 10 * speechBoost;
  const swayX = noise2D("sway-x", t * 0.5, 1.3) * 8 * speechBoost;
  const tiltDeg = noise2D("tilt", t * 0.45, 2.7) * 1.15 * speechBoost;
  const scalePulse = isSpeaking
    ? 1.0 + Math.max(0, noise2D("talk-pulse", frame * 0.22, 4.1)) * 0.012
    : 1.0;

  const renderMedia = (objectFit: "cover" | "contain" = "contain") => {
    // Avoid expensive CSS filter: drop-shadow / blur on 4K alpha layers for fast M1 compositing;
    // the radial studio backlight div below delivers cleaner glow with zero CPU blur overhead.
    const mediaStyle: React.CSSProperties = {
      width: "100%",
      height: "100%",
      objectFit,
      objectPosition: "center bottom",
    };

    if (videoSrc) {
      return (
        <OffthreadVideo
          src={staticFile(videoSrc)}
          muted
          transparent
          style={mediaStyle}
        />
      );
    }

    if (cutoutSrc) {
      return <Img src={staticFile(cutoutSrc)} style={mediaStyle} />;
    }

    return null;
  };

  // Mode: Picture-in-Picture (rounded card or circle docked cleanly inside safe zone)
  if (mode === "pip") {
    const isCircle = pipShape === "circle";
    return (
      <div
        style={{
          position: "absolute",
          right: 165,
          bottom: 430,
          width: isCircle ? 420 : 450,
          height: isCircle ? 420 : 540,
          borderRadius: isCircle ? "50%" : 48,
          overflow: "hidden",
          backgroundColor: "rgba(10, 13, 20, 0.92)",
          border: `4px solid ${rimColor}`,
          boxShadow: `0 24px 80px rgba(0,0,0,0.85), 0 0 70px ${rimColor}45`,
          transform: `scale(${interpolate(enter, [0, 1], [0.72, 1])}) translateY(${breathY * 0.4}px)`,
          opacity: enter,
          zIndex: 30,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            transform: `translate(${swayX * 0.5}px, ${breathY * 0.5}px) scale(${(scalePulse * 1.12).toFixed(4)})`,
            transformOrigin: "50% 35%",
          }}
        >
          {renderMedia("cover")}
        </div>

        {pipBadge ? (
          <div
            style={{
              position: "absolute",
              bottom: 18,
              left: "50%",
              transform: "translateX(-50%)",
              padding: "6px 20px",
              borderRadius: 999,
              backgroundColor: "rgba(0,0,0,0.78)",
              border: `2px solid ${rimColor}88`,
              fontFamily: MONO_FONT,
              fontSize: 22,
              fontWeight: 700,
              color: "#FFFFFF",
              whiteSpace: "nowrap",
            }}
          >
            {pipBadge}
          </div>
        ) : null}
      </div>
    );
  }

  // Mode: Full-screen or Lower-Half Foreground Studio Overlay
  const isFull = mode === "full";

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "flex-end",
        alignItems: "center",
        zIndex: 25,
        overflow: "hidden",
      }}
    >
      {/* Subtle studio backlight halo behind shoulders (pure radial gradient for M1 GPU speed) */}
      <div
        style={{
          position: "absolute",
          bottom: isFull ? 240 : 120,
          width: isFull ? 1750 : 1580,
          height: isFull ? 1750 : 1500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${rimColor}38 0%, ${rimColor}14 42%, rgba(0,0,0,0) 72%)`,
          opacity: enter,
        }}
      />

      {/* Transparent Talking Presenter Foreground */}
      <div
        style={{
          width: isFull ? 1960 : 1920,
          height: isFull ? 2750 : 2260,
          marginBottom: 0,
          opacity: enter,
          transform: `translate(${swayX.toFixed(1)}px, ${(
            breathY + interpolate(enter, [0, 1], [120, 0])
          ).toFixed(1)}px) rotate(${tiltDeg.toFixed(2)}deg) scale(${scalePulse.toFixed(4)})`,
          transformOrigin: "50% 92%",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 88%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 88%, rgba(0,0,0,0) 100%)",
        }}
      >
        {renderMedia("contain")}
      </div>
    </AbsoluteFill>
  );
};
