import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Loop, staticFile } from "remotion";
import { WordCaptions } from "../../components";
import { SAFE_ZONE_4K } from "../../theme";
import rawCaptions from "../../../videos/video-5/captions.json";
import meta from "../../../videos/video-5/meta.json";
import { Scene1WalkInChaosHook } from "./Scene1WalkInChaosHook";
import { Scene2DoubleSqueeze } from "./Scene2DoubleSqueeze";
import { Scene3FresherShockFees } from "./Scene3FresherShockFees";
import { Scene4AIAutomationLeverage } from "./Scene4AIAutomationLeverage";
import { Scene5ClosingTruthOutro } from "./Scene5ClosingTruthOutro";

const captions: Caption[] = rawCaptions as Caption[];

const TRANSITION_FRAMES = 8;

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

// Frame-accurate SFX synced 1:1 to videos/video-5/audio/speech.wav (102.52s / 3076 frames @ 30fps)
const SFX_CUES: readonly SfxCue[] = [
  { name: "Hook opening impact", frame: 2, file: "sfx/whoosh.wav", volume: 0.24 },
  { name: "Gujarat whip-pan", frame: 150, file: "sfx/whip.wav", volume: 0.25 },
  { name: "Railing chaos hit", frame: 272, file: "sfx/padlock-clank.wav", volume: 0.18 },
  { name: "19% sub-drop punch", frame: 327, file: "sfx/sub-drop.wav", volume: 0.3 },
  { name: "Question tension switch", frame: 441, file: "sfx/switch.wav", volume: 0.2 },
  { name: "Double squeeze scene cut", frame: 495, file: "sfx/page-turn.wav", volume: 0.22 },
  { name: "Batch stack slams", frame: 615, file: "sfx/sub-drop.wav", volume: 0.2 },
  { name: "Layoffs phase shift", frame: 867, file: "sfx/whip.wav", volume: 0.22 },
  { name: "TCS & AI cut hit", frame: 1117, file: "sfx/sonar-ping.wav", volume: 0.2 },
  { name: "Hiring report cut", frame: 1471, file: "sfx/whoosh.wav", volume: 0.22 },
  { name: "3.7% micro-ding irony", frame: 1680, file: "sfx/ding.wav", volume: 0.2 },
  { name: "15-year salary flatline", frame: 2010, file: "sfx/flatline-beep.wav", volume: 0.18 },
  { name: "AI automation scene cut", frame: 2243, file: "sfx/shutter-modern.wav", volume: 0.22 },
  { name: "AI laser scan sweep", frame: 2389, file: "sfx/sonar-ping.wav", volume: 0.22 },
  { name: "1 Senior + AI = 3X chime", frame: 2480, file: "sfx/chime-rising.wav", volume: 0.24 },
  { name: "Closing truth wipe", frame: 2721, file: "sfx/page-turn.wav", volume: 0.2 },
  { name: "Degree slash strike", frame: 2750, file: "sfx/marker-swipe.wav", volume: 0.2 },
  { name: "Degree vs Skills poll", frame: 2839, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Follow cursor click", frame: 3047, file: "sfx/mouse-click.wav", volume: 0.28 },
  { name: "Follow chime", frame: 3052, file: "sfx/ding.wav", volume: 0.24 },
];

export const Video5: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_FRAMES,
  });

  // Compensated durations with four 8-frame transitions (total = 3076 frames = 102.52s):
  // 503 + 984 + 780 + 486 + 355 - 32 = 3076
  return (
    <>
      {meta.publicAudio ? (
        <Audio name="Voiceover" src={staticFile(meta.publicAudio)} volume={1} />
      ) : null}

      {/* Continuous subtle dark documentary ambient pulse across full video */}
      <Loop durationInFrames={450}>
        <Audio
          name="Dark Ambient Bed"
          src={staticFile("sfx/dark-ambient-bed.wav")}
          volume={0.075}
        />
      </Loop>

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
          name="1. Pune & Gujarat Walk-In Chaos (19%)"
          durationInFrames={503}
        >
          <Scene1WalkInChaosHook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="2. Backlog Stack & Tech Layoffs"
          durationInFrames={984}
        >
          <Scene2DoubleSqueeze />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="3. 3.7% Freshers & ₹10L–25L Fee Trap"
          durationInFrames={780}
        >
          <Scene3FresherShockFees />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="4. AI Scanner & 1 Senior + AI = 3X"
          durationInFrames={486}
        >
          <Scene4AIAutomationLeverage />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="5. Degree vs Skills Poll & Epilogue"
          durationInFrames={355}
        >
          <Scene5ClosingTruthOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Safe left/right mobile margins on captions (maxWidth: 1780 on 2160px canvas = 190px margin each side) */}
      <WordCaptions
        captions={captions}
        theme="dark"
        top={SAFE_ZONE_4K.captionTop}
        fontSize={128}
        maxWidth={1780}
        scaleFactor={2}
      />
    </>
  );
};
