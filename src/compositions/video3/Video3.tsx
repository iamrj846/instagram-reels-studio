import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { staticFile } from "remotion";
import { WordCaptions } from "../../components";
import { SAFE_ZONE_4K } from "../../theme";
import { Scene1AICrashHook } from "./Scene1AICrashHook";
import { Scene2CoreWeaveCrash } from "./Scene2CoreWeaveCrash";
import { Scene3NvidiaMahaCrash } from "./Scene3NvidiaMahaCrash";
import { Scene4AnthropicIPO } from "./Scene4AnthropicIPO";
import { Scene5LBSStudyBubble } from "./Scene5LBSStudyBubble";
import { Scene6GlobalContagionSurvivors } from "./Scene6GlobalContagionSurvivors";
import { Scene7OutroAI } from "./Scene7OutroAI";
import rawCaptions from "../../../videos/video-3/captions.json";
import meta from "../../../videos/video-3/meta.json";

const captions: Caption[] = rawCaptions as Caption[];

const TRANSITION_FRAMES = 8;

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

// Synced 1:1 to videos/video-3/audio/speech.wav (85.62s / 2569 frames @ 30fps)
const SFX_CUES: readonly SfxCue[] = [
  { name: "Hook shockwave", frame: 2, file: "sfx/whoosh.wav", volume: 0.24 },
  { name: "Bubble alert", frame: 171, file: "sfx/switch.wav", volume: 0.22 },
  { name: "CoreWeave shock", frame: 247, file: "sfx/whip.wav", volume: 0.24 },
  { name: "69% crash ding", frame: 424, file: "sfx/ding.wav", volume: 0.22 },
  { name: "66B debt switch", frame: 493, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Nvidia crash cut", frame: 731, file: "sfx/whip.wav", volume: 0.24 },
  { name: "47% / 2.6T drop", frame: 897, file: "sfx/page-turn.wav", volume: 0.24 },
  { name: "Nasdaq worst week", frame: 1051, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Anthropic IPO cut", frame: 1273, file: "sfx/whoosh.wav", volume: 0.24 },
  { name: "81.3B record ding", frame: 1339, file: "sfx/ding.wav", volume: 0.24 },
  { name: "Below $83 break", frame: 1508, file: "sfx/switch.wav", volume: 0.22 },
  { name: "LBS 97% cut", frame: 1707, file: "sfx/page-turn.wav", volume: 0.24 },
  { name: "97% odds alert", frame: 1870, file: "sfx/ding.wav", volume: 0.24 },
  { name: "Chip order domino", frame: 1892, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Global crash cut", frame: 2013, file: "sfx/whip.wav", volume: 0.22 },
  { name: "Cash-rich survivors", frame: 2213, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Outro poll", frame: 2371, file: "sfx/whoosh.wav", volume: 0.2 },
  { name: "Follow click", frame: 2519, file: "sfx/mouse-click.wav", volume: 0.28 },
  { name: "Follow ding", frame: 2524, file: "sfx/ding.wav", volume: 0.24 },
];

export const Video3: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_FRAMES,
  });

  // Compensated durations with six 8-frame transitions (total = 2569 frames = 85.62s):
  // 255 + 492 + 550 + 442 + 314 + 366 + 198 - 48 = 2569
  return (
    <>
      {meta.publicAudio ? (
        <Audio name="Voiceover" src={staticFile(meta.publicAudio)} volume={1} />
      ) : null}

      {SFX_CUES.map((cue) => (
        <Audio
          key={`${cue.name}-${cue.frame}`}
          name={cue.name}
          from={cue.frame}
          src={staticFile(cue.file)}
          volume={cue.volume}
        />
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence
          name="1. 30-Day AI Wall Street Shock"
          durationInFrames={255}
        >
          <Scene1AICrashHook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="2. CoreWeave -69% & $66B Debt"
          durationInFrames={492}
        >
          <Scene2CoreWeaveCrash />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="3. Nvidia -47% / $2.6T & Nasdaq"
          durationInFrames={550}
        >
          <Scene3NvidiaMahaCrash />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="4. Anthropic $81.3B IPO & <$83"
          durationInFrames={442}
        >
          <Scene4AnthropicIPO />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="5. LBS 97% Bubble & Funding Freeze"
          durationInFrames={314}
        >
          <Scene5LBSStudyBubble />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="6. Global Crash & Cash-Rich Giants"
          durationInFrames={366}
        >
          <Scene6GlobalContagionSurvivors />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="7. Market Poll & Follow Epilogue"
          durationInFrames={198}
        >
          <Scene7OutroAI />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <WordCaptions
        captions={captions}
        theme="dark"
        top={SAFE_ZONE_4K.captionTop}
        fontSize={128}
        maxWidth={SAFE_ZONE_4K.captionWidth}
        scaleFactor={2}
      />
    </>
  );
};
