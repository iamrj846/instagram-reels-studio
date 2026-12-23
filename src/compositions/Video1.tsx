import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { staticFile } from "remotion";
import { WordCaptions } from "../components";
import { Scene1Hook } from "./video1/Scene1Hook";
import { Scene2Streak } from "./video1/Scene2Streak";
import { Scene3Vault } from "./video1/Scene3Vault";
import { Scene4ImportSurge } from "./video1/Scene4ImportSurge";
import { Scene5Treasuries } from "./video1/Scene5Treasuries";
import { Scene6Reasons1And2 } from "./video1/Scene6Reasons1And2";
import { Scene7Reason3 } from "./video1/Scene7Reason3";
import { Scene8Outro } from "./video1/Scene8Outro";
import rawCaptions from "../../videos/video-1/captions.json";
import meta from "../../videos/video-1/meta.json";

const captions: Caption[] = rawCaptions as Caption[];

const TRANSITION_FRAMES = 8;

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

// Synced directly to speech.wav (122.12s / 3664 frames)
const SFX_CUES: readonly SfxCue[] = [
  { name: "Hook start", frame: 2, file: "sfx/whoosh.wav", volume: 0.22 },
  { name: "Bullion pyramid", frame: 115, file: "sfx/switch.wav", volume: 0.2 },
  { name: "China reveal", frame: 210, file: "sfx/ding.wav", volume: 0.25 },
  { name: "Scene 2 cut", frame: 269, file: "sfx/whip.wav", volume: 0.22 },
  { name: "News clipping 1", frame: 383, file: "sfx/page-turn.wav", volume: 0.24 },
  { name: "24 month streak", frame: 476, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Streak finish", frame: 546, file: "sfx/ding.wav", volume: 0.2 },
  { name: "Scene 3 26T", frame: 554, file: "sfx/whip.wav", volume: 0.22 },
  { name: "129T bar jump", frame: 662, file: "sfx/switch.wav", volume: 0.22 },
  { name: "2435T Vault", frame: 794, file: "sfx/ding.wav", volume: 0.26 },
  { name: "Vault audit clipping", frame: 834, file: "sfx/page-turn.wav", volume: 0.22 },
  { name: "Scene 4 dip", frame: 972, file: "sfx/whoosh.wav", volume: 0.22 },
  { name: "7% drop snap", frame: 1142, file: "sfx/shutter-modern.wav", volume: 0.2 },
  { name: "Western exit", frame: 1184, file: "sfx/page-turn.wav", volume: 0.22 },
  { name: "Import clipping", frame: 1292, file: "sfx/page-turn.wav", volume: 0.24 },
  { name: "174% surge ding", frame: 1380, file: "sfx/ding.wav", volume: 0.26 },
  { name: "Discount split", frame: 1529, file: "sfx/switch.wav", volume: 0.2 },
  { name: "Scene 5 bonds", frame: 1662, file: "sfx/whoosh.wav", volume: 0.22 },
  { name: "Dual flow", frame: 1834, file: "sfx/switch.wav", volume: 0.22 },
  { name: "563.9B chart", frame: 2004, file: "sfx/page-turn.wav", volume: 0.24 },
  { name: "Lowest since 2008", frame: 2112, file: "sfx/ding.wav", volume: 0.24 },
  { name: "Scene 6 3 reasons", frame: 2200, file: "sfx/whip.wav", volume: 0.22 },
  { name: "40.7T debt alert", frame: 2258, file: "sfx/ding.wav", volume: 0.25 },
  { name: "Dollar trust gauge", frame: 2392, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Geo radar", frame: 2454, file: "sfx/shutter-modern.wav", volume: 0.2 },
  { name: "Freeze click", frame: 2647, file: "sfx/mouse-click.wav", volume: 0.28 },
  { name: "Physical gold shield", frame: 2684, file: "sfx/ding.wav", volume: 0.24 },
  { name: "Scene 7 Reason 3", frame: 2844, file: "sfx/whoosh.wav", volume: 0.22 },
  { name: "1 vs 10+ ratio", frame: 2944, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Runway reveal", frame: 3121, file: "sfx/ding.wav", volume: 0.22 },
  { name: "Scene 8 outro", frame: 3189, file: "sfx/whip.wav", volume: 0.22 },
  { name: "Central banks curve", frame: 3296, file: "sfx/switch.wav", volume: 0.2 },
  { name: "Gold vs Dollar", frame: 3401, file: "sfx/page-turn.wav", volume: 0.22 },
  { name: "Follow click", frame: 3605, file: "sfx/mouse-click.wav", volume: 0.28 },
  { name: "Follow ding", frame: 3610, file: "sfx/ding.wav", volume: 0.22 },
];

export const Video1: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_FRAMES,
  });

  // Compensated durations with 8-frame transitions (total = 3664 frames = 122.12s):
  // Scene boundaries: 0, 271, 554, 974, 1664, 2202, 2846, 3191 -> 3664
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
          name="1. Hook: Panic vs China"
          durationInFrames={279}
        >
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="2. Data & 24-Month Streak"
          durationInFrames={291}
        >
          <Scene2Streak />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="3. 26T / 129T / 2,435T Vault"
          durationInFrames={428}
        >
          <Scene3Vault />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="4. -7% Dip vs +174% Surge"
          durationInFrames={698}
        >
          <Scene4ImportSurge />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="5. US Treasury Sell-off"
          durationInFrames={546}
        >
          <Scene5Treasuries />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="6. Debt & Freeze Risk"
          durationInFrames={652}
        >
          <Scene6Reasons1And2 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="7. $1 Gold vs $10+ FX"
          durationInFrames={353}
        >
          <Scene7Reason3 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="8. Long Game & Follow CTA"
          durationInFrames={473}
        >
          <Scene8Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <WordCaptions captions={captions} darkUntilMs={9020} />
    </>
  );
};
