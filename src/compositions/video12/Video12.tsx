import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { Loop, staticFile } from "remotion";
import rawCaptions from "../../../videos/video-12/captions.json";
import meta from "../../../videos/video-12/meta.json";
import {
  crosswarp,
  filmBurn,
  whipPan,
  zoomBlur,
} from "../../components/remocn/transitions";
import { Scene1ClosingBellWallStMap } from "./Scene1ClosingBellWallStMap";
import { Scene2DowPlungeRedTape } from "./Scene2DowPlungeRedTape";
import { Scene3FedDoubleShockNscale } from "./Scene3FedDoubleShockNscale";
import { Scene4NvidiaLawsuitsChipTumble } from "./Scene4NvidiaLawsuitsChipTumble";
import { Scene5Oct6Nov5GapTrap } from "./Scene5Oct6Nov5GapTrap";
import { Scene6ChipWipeoutNvidia47 } from "./Scene6ChipWipeoutNvidia47";
import { Scene7DotCom2000Comparison } from "./Scene7DotCom2000Comparison";
import { Scene8GlobalShockwaveCashQuestion } from "./Scene8GlobalShockwaveCashQuestion";
import { Video12BareTopCaptions } from "./Video12Visuals";

const captions: Caption[] = rawCaptions as Caption[];
const TRANSITION_FRAMES = 8;

// Crimson-stage segments where active caption blocks flip from red to obsidian black
const CRIMSON_STAGE_RANGES: ReadonlyArray<readonly [number, number]> = [
  [1860, 2203],
  [2698, 2950],
];

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

const SFX_CUES: readonly SfxCue[] = [
  { name: "Wall St closing bell alarm", frame: 14, file: "sfx/stamp-slam.wav", volume: 0.25 },
  { name: "4PM NYSE drop", frame: 118, file: "sfx/sub-drop.wav", volume: 0.26 },
  { name: "Dow 1587 plunge ticks", frame: 248, file: "sfx/keyboard-ticks.wav", volume: 0.18 },
  { name: "S&P and Nasdaq red", frame: 380, file: "sfx/pos-declined-beep.wav", volume: 0.2 },
  { name: "Fed Powell double shock", frame: 572, file: "sfx/riser-impact.wav", volume: 0.22 },
  { name: "Data center paused lock", frame: 826, file: "sfx/padlock-clank.wav", volume: 0.24 },
  { name: "Nvidia SEC filing alert", frame: 1200, file: "sfx/paper-whip.wav", volume: 0.22 },
  { name: "Oct 6 bubble crack", frame: 1365, file: "sfx/cable-snip.wav", volume: 0.24 },
  { name: "Nov 5 1833 plunge", frame: 1479, file: "sfx/sub-drop.wav", volume: 0.26 },
  { name: "9:30 AM Bull Trap", frame: 1628, file: "sfx/stamp-slam.wav", volume: 0.24 },
  { name: "$2.7T wiped stamp", frame: 2000, file: "sfx/stamp-slam.wav", volume: 0.26 },
  { name: "Dot-com 2000 parallel", frame: 2375, file: "sfx/clock-tick-midnight.wav", volume: 0.22 },
  { name: "Global shockwave risk", frame: 2570, file: "sfx/riser-impact.wav", volume: 0.22 },
  { name: "Protect cash CTA", frame: 2845, file: "sfx/mouse-click.wav", volume: 0.2 },
];

export const Video12: React.FC = () => {
  const transitionTiming = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  // 244 + 340 + 470 + 331 + 515 + 351 + 327 + 413 - (7 * 8) = 2935 frames exact!
  return (
    <>
      {meta.publicAudio ? (
        <Audio name="Voiceover" src={staticFile(meta.publicAudio)} volume={1} />
      ) : null}

      <Loop durationInFrames={480}>
        <Audio
          name="Video 12 Wall Street Thriller BGM"
          src={staticFile("sfx/video12-wallstreet-crash-bgm.wav")}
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
        <TransitionSeries.Sequence name="1. Closing Bell Wall St Map" durationInFrames={244}>
          <Scene1ClosingBellWallStMap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPan({ direction: "left", blur: 10 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence name="2. Dow -1,587 & S&P/Nasdaq" durationInFrames={340}>
          <Scene2DowPlungeRedTape />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 10, rise: 1.06 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence name="3. Fed Shock & Nscale Halt" durationInFrames={470}>
          <Scene3FedDoubleShockNscale />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={crosswarp({ direction: "right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence name="4. Nvidia Lawsuits & Chip Tumble" durationInFrames={331}>
          <Scene4NvidiaLawsuitsChipTumble />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={filmBurn({ seed: 12, hueShift: 355 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence name="5. Oct 6 -> Nov 5 & 9:30 Trap" durationInFrames={515}>
          <Scene5Oct6Nov5GapTrap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 10 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence name="6. Chips -35%, Nvidia -47%, Intel -60%" durationInFrames={351}>
          <Scene6ChipWipeoutNvidia47 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 9, rise: 1.05 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence name="7. 40% S&P vs 2000 Dot-Com" durationInFrames={327}>
          <Scene7DotCom2000Comparison />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={filmBurn({ seed: 25, hueShift: 5 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence name="8. Global Shockwave & Cash Poll" durationInFrames={413}>
          <Scene8GlobalShockwaveCashQuestion />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Video12BareTopCaptions
        captions={captions}
        crimsonFrames={CRIMSON_STAGE_RANGES}
      />
    </>
  );
};
