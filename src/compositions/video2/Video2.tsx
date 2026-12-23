import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { staticFile } from "remotion";
import { WordCaptions } from "../../components";
import { SAFE_ZONE_4K } from "../../theme";
import { Scene1BlackFridayHook } from "./Scene1BlackFridayHook";
import { Scene2ThreeTimeBombs } from "./Scene2ThreeTimeBombs";
import { Scene3BadLoanExplosion } from "./Scene3BadLoanExplosion";
import { Scene4USMapFailures } from "./Scene4USMapFailures";
import { Scene5FirstCitizensFDIC } from "./Scene5FirstCitizensFDIC";
import { Scene6ThreeSignals } from "./Scene6ThreeSignals";
import { Scene7OutroDark } from "./Scene7OutroDark";
import rawCaptions from "../../../videos/video-2/captions.json";
import meta from "../../../videos/video-2/meta.json";

const captions: Caption[] = rawCaptions as Caption[];

const TRANSITION_FRAMES = 10;

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

// Synced 1:1 to videos/video-2/audio/speech.wav (157.36s / 4721 frames @ 30fps)
const SFX_CUES: readonly SfxCue[] = [
  { name: "Hook padlock", frame: 2, file: "sfx/whoosh.wav", volume: 0.24 },
  { name: "5.9B locked", frame: 151, file: "sfx/ding.wav", volume: 0.24 },
  { name: "Search typing", frame: 262, file: "sfx/switch.wav", volume: 0.2 },
  { name: "Search click", frame: 312, file: "sfx/mouse-click.wav", volume: 0.28 },
  { name: "Zero panic", frame: 394, file: "sfx/whip.wav", volume: 0.22 },
  { name: "Scene 2 bombs", frame: 570, file: "sfx/whip.wav", volume: 0.22 },
  { name: "90% apartments", frame: 632, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Margin bleed", frame: 812, file: "sfx/page-turn.wav", volume: 0.24 },
  { name: "Scene 3 cliff", frame: 1086, file: "sfx/whoosh.wav", volume: 0.22 },
  { name: "129x explosion", frame: 1290, file: "sfx/page-turn.wav", volume: 0.24 },
  { name: "2.16B peak", frame: 1453, file: "sfx/ding.wav", volume: 0.26 },
  { name: "2023 memo stamp", frame: 1596, file: "sfx/shutter-modern.wav", volume: 0.24 },
  { name: "Scene 4 US map", frame: 1799, file: "sfx/whip.wav", volume: 0.22 },
  { name: "SVB CA pin", frame: 1843, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Republic First PA", frame: 2138, file: "sfx/switch.wav", volume: 0.22 },
  { name: "2026 9-yr high", frame: 2268, file: "sfx/page-turn.wav", volume: 0.24 },
  { name: "16 banks total", frame: 2535, file: "sfx/ding.wav", volume: 0.26 },
  { name: "Scene 5 First Citizens", frame: 2573, file: "sfx/whoosh.wav", volume: 0.22 },
  { name: "Acquirer bridge", frame: 2745, file: "sfx/switch.wav", volume: 0.22 },
  { name: "FDIC 1.83B hit", frame: 2960, file: "sfx/whip.wav", volume: 0.22 },
  { name: "31 cents lost", frame: 3254, file: "sfx/ding.wav", volume: 0.25 },
  { name: "Scene 6 3 signals", frame: 3337, file: "sfx/whoosh.wav", volume: 0.22 },
  { name: "CRE pressure", frame: 3540, file: "sfx/switch.wav", volume: 0.22 },
  { name: "2023 vs 2026 wave", frame: 3882, file: "sfx/page-turn.wav", volume: 0.24 },
  { name: "Mega banks swallow", frame: 4100, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Scene 7 safety net", frame: 4295, file: "sfx/whip.wav", volume: 0.22 },
  { name: "2027 poll", frame: 4465, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Follow click", frame: 4663, file: "sfx/mouse-click.wav", volume: 0.28 },
  { name: "Follow ding", frame: 4668, file: "sfx/ding.wav", volume: 0.24 },
];

export const Video2: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_FRAMES,
  });

  // Compensated scene durations with six 10-frame transitions (total = 4721 frames = 157.36s):
  // Sum: 580 + 526 + 723 + 784 + 774 + 968 + 426 - 60 = 4721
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
          name="1. Black Friday Bank Seizure"
          durationInFrames={580}
        >
          <Scene1BlackFridayHook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="2. Three Time Bombs"
          durationInFrames={526}
        >
          <Scene2ThreeTimeBombs />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="3. 129x Bad Loan Explosion"
          durationInFrames={723}
        >
          <Scene3BadLoanExplosion />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="4. US Bank Closures Map (2023-2026)"
          durationInFrames={784}
        >
          <Scene4USMapFailures />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="5. First Citizens & FDIC $1.83B Hit"
          durationInFrames={774}
        >
          <Scene5FirstCitizensFDIC />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="6. Three Banking Signals"
          durationInFrames={968}
        >
          <Scene6ThreeSignals />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="7. 2027 Poll & Follow Epilogue"
          durationInFrames={426}
        >
          <Scene7OutroDark />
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
