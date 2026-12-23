import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { Loop, staticFile } from "remotion";
import rawCaptions from "../../../videos/video-9/captions.json";
import meta from "../../../videos/video-9/meta.json";
import {
  crosswarp,
  filmBurn,
  whipPan,
  zoomBlur,
} from "../../components/remocn/transitions";
import { EditorialTopCaptions } from "./Video9Visuals";
import { Scene1EuropeUkraineMap } from "./Scene1EuropeUkraineMap";
import { Scene2CapitolPentagonDeadline } from "./Scene2CapitolPentagonDeadline";
import { Scene3DraftDirectiveMemo } from "./Scene3DraftDirectiveMemo";
import { Scene4TroopWithdrawal80K } from "./Scene4TroopWithdrawal80K";
import { Scene5TrumpTruthSocial } from "./Scene5TrumpTruthSocial";
import { Scene6UnsignedMemoSplit } from "./Scene6UnsignedMemoSplit";
import { Scene7CongressVoteOutro } from "./Scene7CongressVoteOutro";

const captions: Caption[] = rawCaptions as Caption[];

const TRANSITION_FRAMES = 8;

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

// Frame-accurate tactical SFX synced 1:1 to videos/video-9/audio/speech.wav (88.32s / 2650f @ 30fps)
const SFX_CUES: readonly SfxCue[] = [
  { name: "Globe Atlantic sweep", frame: 4, file: "sfx/riser-impact.wav", volume: 0.28 },
  { name: "Pentagon draft alert", frame: 20, file: "sfx/sonar-ping.wav", volume: 0.28 },
  { name: "Cut off Ukraine snip", frame: 72, file: "sfx/cable-snip.wav", volume: 0.36 },
  { name: "Europe evacuation map", frame: 112, file: "sfx/whoosh.wav", volume: 0.28 },
  { name: "The facts no spin slam", frame: 205, file: "sfx/sub-drop.wav", volume: 0.38 },
  { name: "Capitol clock countdown", frame: 268, file: "sfx/clock-tick-midnight.wav", volume: 0.32 },
  { name: "FRI DEC 11 stamp", frame: 326, file: "sfx/stamp-slam.wav", volume: 0.36 },
  { name: "Pentagon WSJ leak", frame: 410, file: "sfx/paper-whip.wav", volume: 0.3 },
  { name: "Pete Hegseth crimson", frame: 522, file: "sfx/whip.wav", volume: 0.3 },
  { name: "Draft dossier unfold", frame: 572, file: "sfx/page-turn.wav", volume: 0.3 },
  { name: "Halt Ukraine marker", frame: 668, file: "sfx/marker-swipe.wav", volume: 0.32 },
  { name: "ORDER HALT slam", frame: 712, file: "sfx/stamp-slam.wav", volume: 0.36 },
  { name: "Rzeszow zoom cut", frame: 790, file: "sfx/whoosh.wav", volume: 0.28 },
  { name: "Switch Intel cut", frame: 858, file: "sfx/switch.wav", volume: 0.28 },
  { name: "Switch Weapons halt", frame: 932, file: "sfx/switch.wav", volume: 0.28 },
  { name: "Switch Rzeszow block", frame: 986, file: "sfx/cable-snip.wav", volume: 0.34 },
  { name: "EUCOM airbase withdraw", frame: 1080, file: "sfx/rocket-whoosh.wav", volume: 0.3 },
  { name: "80,000 counter climb", frame: 1228, file: "sfx/keyboard-ticks.wav", volume: 0.26 },
  { name: "NEARLY EVERY slam", frame: 1445, file: "sfx/sub-drop.wav", volume: 0.38 },
  { name: "Trump Truth Social", frame: 1550, file: "sfx/paper-whip.wav", volume: 0.3 },
  { name: "Asia / Europe / Africa pins", frame: 1778, file: "sfx/marker-swipe.wav", volume: 0.32 },
  { name: "NOT SIGNED stamp", frame: 1968, file: "sfx/stamp-slam.wav", volume: 0.38 },
  { name: "UNSIGNED DRAFT stamp", frame: 1992, file: "sfx/stamp-slam.wav", volume: 0.32 },
  { name: "Washington Split", frame: 2068, file: "sfx/riser-impact.wav", volume: 0.3 },
  { name: "Congress vote chamber", frame: 2300, file: "sfx/whip.wav", volume: 0.28 },
  { name: "Vote threshold broken", frame: 2404, file: "sfx/pos-declined-beep.wav", volume: 0.3 },
  { name: "THIS WEEKEND slam", frame: 2448, file: "sfx/sub-drop.wav", volume: 0.38 },
  { name: "Locked Park Gate clank", frame: 2505, file: "sfx/padlock-clank.wav", volume: 0.36 },
];

export const Video9: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_FRAMES,
  });

  // Exact compensation for 6 transitions of 8 frames (48 overlap frames):
  // 268 + 320 + 516 + 478 + 408 + 358 + 350 - 48 = 2650 frames (88.32s @ 30fps)
  return (
    <>
      {meta.publicAudio ? (
        <Audio name="Voiceover" src={staticFile(meta.publicAudio)} volume={1} />
      ) : null}

      <Loop durationInFrames={480}>
        <Audio
          name="Video 9 Crimson Briefing BGM"
          src={staticFile("sfx/video9-crimson-briefing-bgm.wav")}
          volume={0.24}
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
          name="1. 3D Globe, Europe Map & Facts Slam"
          durationInFrames={268}
        >
          <Scene1EuropeUkraineMap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 18, rise: 60 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="2. Capitol Countdown, WSJ & Hegseth"
          durationInFrames={320}
        >
          <Scene2CapitolPentagonDeadline />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 24 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="3. Draft Dossier & Rzeszow Interactive Cuts"
          durationInFrames={516}
        >
          <Scene3DraftDirectiveMemo />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={filmBurn({ seed: 1.7, hueShift: 0 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="4. NATO Airbase & ~80,000 Troop Grid"
          durationInFrames={478}
        >
          <Scene4TroopWithdrawal80K />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={crosswarp({ direction: "left" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="5. Trump Truth Social & Live 3D Globe"
          durationInFrames={408}
        >
          <Scene5TrumpTruthSocial />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 20 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="6. Unsigned Draft & Washington Split"
          durationInFrames={358}
        >
          <Scene6UnsignedMemoSplit />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16, rise: 40 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="7. Congress Vote & Locked Park Closer"
          durationInFrames={350}
        >
          <Scene7CongressVoteOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <EditorialTopCaptions captions={captions} crimsonBgStartFrame={2505} />
    </>
  );
};
