import React from "react";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { CalculateMetadataFunction, Composition, staticFile } from "remotion";
import { Video1 } from "./compositions/Video1";
import { Video2 } from "./compositions/video2/Video2";
import { Video3 } from "./compositions/video3/Video3";
import { Video4 } from "./compositions/video4/Video4";
import { Video5 } from "./compositions/video5/Video5";
import { Video6 } from "./compositions/video6/Video6";
import { Video7 } from "./compositions/video7/Video7";
import { Video8 } from "./compositions/video8/Video8";
import { Video9 } from "./compositions/video9/Video9";
import { Video10 } from "./compositions/video10/Video10";
import { Video11 } from "./compositions/video11/Video11";
import { Video12 } from "./compositions/video12/Video12";
import { Video13 } from "./compositions/video13/Video13";
import { Video14 } from "./compositions/video14/Video14";
import { Video15 } from "./compositions/video15/Video15";
import { Video16 } from "./compositions/video16/Video16";
import {
  REEL_4K_HEIGHT,
  REEL_4K_WIDTH,
  REEL_FPS,
  REEL_HEIGHT,
  REEL_WIDTH,
} from "./theme";
import video1Meta from "../videos/video-1/meta.json";
import video2Meta from "../videos/video-2/meta.json";
import video3Meta from "../videos/video-3/meta.json";
import video4Meta from "../videos/video-4/meta.json";
import video5Meta from "../videos/video-5/meta.json";
import video6Meta from "../videos/video-6/meta.json";
import video7Meta from "../videos/video-7/meta.json";
import video8Meta from "../videos/video-8/meta.json";
import video9Meta from "../videos/video-9/meta.json";
import video10Meta from "../videos/video-10/meta.json";
import video11Meta from "../videos/video-11/meta.json";
import video12Meta from "../videos/video-12/meta.json";
import video13Meta from "../videos/video-13/meta.json";
import video14Meta from "../videos/video-14/meta.json";
import video15Meta from "../videos/video-15/meta.json";
import video16Meta from "../videos/video-16/meta.json";

const createAudioMetadataCalculator = (
  publicAudio: string | undefined,
  fallbackFrames: number,
): CalculateMetadataFunction<Record<string, unknown>> => {
  return async () => {
    if (!publicAudio) {
      return { durationInFrames: fallbackFrames };
    }
    const durationSeconds = await getAudioDurationInSeconds(
      staticFile(publicAudio),
    );
    return {
      durationInFrames: Math.ceil(durationSeconds * REEL_FPS),
    };
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Video1"
        component={Video1}
        durationInFrames={video1Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_WIDTH}
        height={REEL_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video1Meta.publicAudio,
          video1Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video2"
        component={Video2}
        durationInFrames={video2Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video2Meta.publicAudio,
          video2Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video3"
        component={Video3}
        durationInFrames={video3Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video3Meta.publicAudio,
          video3Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video4"
        component={Video4}
        durationInFrames={video4Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video4Meta.publicAudio,
          video4Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video5"
        component={Video5}
        durationInFrames={video5Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video5Meta.publicAudio,
          video5Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video6"
        component={Video6}
        durationInFrames={video6Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video6Meta.publicAudio,
          video6Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video7"
        component={Video7}
        durationInFrames={video7Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video7Meta.publicAudio,
          video7Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video8"
        component={Video8}
        durationInFrames={video8Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video8Meta.publicAudio,
          video8Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video9"
        component={Video9}
        durationInFrames={video9Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video9Meta.publicAudio,
          video9Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video10"
        component={Video10}
        durationInFrames={video10Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video10Meta.publicAudio,
          video10Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video11"
        component={Video11}
        durationInFrames={video11Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video11Meta.publicAudio,
          video11Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video12"
        component={Video12}
        durationInFrames={video12Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video12Meta.publicAudio,
          video12Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video13"
        component={Video13}
        durationInFrames={video13Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video13Meta.publicAudio,
          video13Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video14"
        component={Video14}
        durationInFrames={video14Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video14Meta.publicAudio,
          video14Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video15"
        component={Video15}
        durationInFrames={video15Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video15Meta.publicAudio,
          video15Meta.durationInFrames,
        )}
      />
      <Composition
        id="Video16"
        component={Video16}
        durationInFrames={video16Meta.durationInFrames}
        fps={REEL_FPS}
        width={REEL_4K_WIDTH}
        height={REEL_4K_HEIGHT}
        calculateMetadata={createAudioMetadataCalculator(
          video16Meta.publicAudio,
          video16Meta.durationInFrames,
        )}
      />
    </>
  );
};
