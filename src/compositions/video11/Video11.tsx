import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { Loop, staticFile } from "remotion";
import rawCaptions from "../../../videos/video-11/captions.json";
import meta from "../../../videos/video-11/meta.json";
import {
  crosswarp,
  filmBurn,
  whipPan,
  zoomBlur,
} from "../../components/remocn/transitions";
import { Scene1NetanyahuOutMap } from "./Scene1NetanyahuOutMap";
import { Scene2SurvivedAnd58to50 } from "./Scene2SurvivedAnd58to50";
import { Scene3NoSpinOct27Loss } from "./Scene3NoSpinOct27Loss";
import { Scene4HerzogMandateEisenkot } from "./Scene4HerzogMandateEisenkot";
import { Scene5AllianceCrackedDefections } from "./Scene5AllianceCrackedDefections";
import { Scene6Dec6DeadlineAndDec10Vote } from "./Scene6Dec6DeadlineAndDec10Vote";
import { Scene7NetanyahuWarningQuote } from "./Scene7NetanyahuWarningQuote";
import { Scene8Eisenkot15thPMMinorityMath } from "./Scene8Eisenkot15thPMMinorityMath";
import { Scene9CabinetRivalsAnd10Women } from "./Scene9CabinetRivalsAnd10Women";
import { Scene10OppositionAndResidenceCTA } from "./Scene10OppositionAndResidenceCTA";
import { Video11TopCaptions } from "./Video11Visuals";

const captions: Caption[] = rawCaptions as Caption[];

const TRANSITION_FRAMES = 8;

// Frame spans where backdrop is vibrant crimson (#DC1424) so active caption boxes flip to obsidian black
const CRIMSON_STAGE_RANGES: ReadonlyArray<readonly [number, number]> = [
  [589, 734],
  [1309, 1500],
  [2798, 2928],
  [3723, 3895],
];

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

// Restrained, purposeful political-noir SFX synced 1:1 to voiceover inflection points
const SFX_CUES: readonly SfxCue[] = [
  { name: "OUT slam", frame: 14, file: "sfx/stamp-slam.wav", volume: 0.24 },
  { name: "19 years counter", frame: 96, file: "sfx/keyboard-ticks.wav", volume: 0.16 },
  { name: "58 to 50 vote", frame: 382, file: "sfx/sub-drop.wav", volume: 0.24 },
  { name: "No Majority stamp", frame: 444, file: "sfx/stamp-slam.wav", volume: 0.22 },
  { name: "No spin faceoff", frame: 589, file: "sfx/paper-whip.wav", volume: 0.2 },
  { name: "Likud 8 short", frame: 918, file: "sfx/pos-declined-beep.wav", volume: 0.18 },
  { name: "Nov 8 mandate", frame: 1122, file: "sfx/clock-tick-midnight.wav", volume: 0.22 },
  { name: "Eisenkot IDF step-up", frame: 1315, file: "sfx/riser-impact.wav", volume: 0.2 },
  { name: "Alliance cracked", frame: 1586, file: "sfx/cable-snip.wav", volume: 0.24 },
  { name: "UTJ broke ranks", frame: 2010, file: "sfx/stamp-slam.wav", volume: 0.22 },
  { name: "Dec 6 deadline secured", frame: 2307, file: "sfx/approval-chime.wav", volume: 0.2 },
  { name: "Dec 10 vote oust", frame: 2485, file: "sfx/sub-drop.wav", volume: 0.26 },
  { name: "Netanyahu quote paper", frame: 2620, file: "sfx/page-turn.wav", volume: 0.2 },
  { name: "15th PM stage", frame: 2798, file: "sfx/riser-impact.wav", volume: 0.2 },
  { name: "More Yes Than No", frame: 2976, file: "sfx/stamp-slam.wav", volume: 0.22 },
  { name: "Cabinet rivals", frame: 3260, file: "sfx/paper-whip.wav", volume: 0.2 },
  { name: "10 Women record", frame: 3500, file: "sfx/chime-rising.wav", volume: 0.2 },
  { name: "Opposition stamp", frame: 3741, file: "sfx/stamp-slam.wav", volume: 0.25 },
  { name: "Share CTA", frame: 3905, file: "sfx/mouse-click.wav", volume: 0.2 },
];

export const Video11: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_FRAMES,
  });

  // 252 + 353 + 536 + 391 + 703 + 425 + 194 + 470 + 471 + 292 - (9 * 8) = 4015 frames exact!
  return (
    <>
      {meta.publicAudio ? (
        <Audio name="Voiceover" src={staticFile(meta.publicAudio)} volume={1} />
      ) : null}

      <Loop durationInFrames={480}>
        <Audio
          name="Video 11 Knesset Thriller BGM"
          src={staticFile("sfx/video11-knesset-thriller-bgm.wav")}
          volume={0.21}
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
          name="1. Netanyahu OUT Map & 19 Years"
          durationInFrames={252}
        >
          <Scene1NetanyahuOutMap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 10 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="2. Survived Storms & 58-50 Vote"
          durationInFrames={353}
        >
          <Scene2SurvivedAnd58to50 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 10, rise: 1.06 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="3. No Spin & Oct 27 Likud Loss"
          durationInFrames={536}
        >
          <Scene3NoSpinOct27Loss />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={crosswarp({ direction: "right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="4. Herzog Nov 8 Mandate to Eisenkot"
          durationInFrames={391}
        >
          <Scene4HerzogMandateEisenkot />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={filmBurn({ seed: 11, hueShift: 355 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="5. Alliance Cracked & UTJ Deal"
          durationInFrames={703}
        >
          <Scene5AllianceCrackedDefections />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 10 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="6. Dec 6 Midnight & Dec 10 Floor Vote"
          durationInFrames={425}
        >
          <Scene6Dec6DeadlineAndDec10Vote />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 9, rise: 1.05 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="7. Netanyahu Arab Parties Quote"
          durationInFrames={194}
        >
          <Scene7NetanyahuWarningQuote />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPan({ direction: "down", blur: 12 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="8. Eisenkot 15th PM & Arab Swing Math"
          durationInFrames={470}
        >
          <Scene8Eisenkot15thPMMinorityMath />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={crosswarp({ direction: "left" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="9. Cabinet Rivals & 10 Women Record"
          durationInFrames={471}
        >
          <Scene9CabinetRivalsAnd10Women />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={filmBurn({ seed: 22, hueShift: 4 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="10. Opposition Stamp & Share CTA"
          durationInFrames={292}
        >
          <Scene10OppositionAndResidenceCTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Video11TopCaptions
        captions={captions}
        crimsonFrames={CRIMSON_STAGE_RANGES}
      />
    </>
  );
};
