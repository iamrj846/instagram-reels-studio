import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { Loop, staticFile } from "remotion";
import rawCaptions from "../../../videos/video-10/captions.json";
import meta from "../../../videos/video-10/meta.json";
import {
  crosswarp,
  filmBurn,
  whipPan,
  zoomBlur,
} from "../../components/remocn/transitions";
import { CyberTopCaptions } from "./Video10Visuals";
import { Scene1CyberHook } from "./Scene1CyberHook";
import { Scene2NovemberCracks } from "./Scene2NovemberCracks";
import { Scene3December4DoubleStrike } from "./Scene3December4DoubleStrike";
import { Scene4MonashIvfRansom } from "./Scene4MonashIvfRansom";
import { Scene5Dec8To10Dominoes } from "./Scene5Dec8To10Dominoes";
import { Scene6AiSwarmAndQantas } from "./Scene6AiSwarmAndQantas";
import { Scene7CanberraEmergency } from "./Scene7CanberraEmergency";
import { Scene8G20PasswordOutro } from "./Scene8G20PasswordOutro";

const captions: Caption[] = rawCaptions as Caption[];

const TRANSITION_FRAMES = 8;

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

// Frame-accurate cyberwarfare SFX synced 1:1 to videos/video-10/audio/speech.wav (130.53s / 3916f @ 30fps)
const SFX_CUES: readonly SfxCue[] = [
  { name: "Australia globe radar strike", frame: 4, file: "sfx/riser-impact.wav", volume: 0.3 },
  { name: "Under cyber attack slam", frame: 26, file: "sfx/sub-drop.wav", volume: 0.38 },
  { name: "Zero missiles strike", frame: 98, file: "sfx/cable-snip.wav", volume: 0.3 },
  { name: "Zero soldiers strike", frame: 132, file: "sfx/cable-snip.wav", volume: 0.3 },
  { name: "Australia map 15+ hit", frame: 174, file: "sfx/sonar-ping.wav", volume: 0.3 },
  { name: "Half country grid counter", frame: 295, file: "sfx/keyboard-ticks.wav", volume: 0.24 },
  { name: "Worlds first cyberwave", frame: 400, file: "sfx/stamp-slam.wav", volume: 0.36 },
  { name: "Timeline No Spin slam", frame: 525, file: "sfx/sub-drop.wav", volume: 0.38 },
  { name: "November cracks Cabcharge", frame: 730, file: "sfx/switch.wav", volume: 0.26 },
  { name: "Airtasker Coles Flight", frame: 785, file: "sfx/switch.wav", volume: 0.26 },
  { name: "Kinatico Nov 27 report", frame: 905, file: "sfx/page-turn.wav", volume: 0.3 },
  { name: "External AI agents sweep", frame: 970, file: "sfx/marker-swipe.wav", volume: 0.32 },
  { name: "Warning shots slam", frame: 1105, file: "sfx/stamp-slam.wav", volume: 0.36 },
  { name: "Dec 4 double strike", frame: 1275, file: "sfx/sub-drop.wav", volume: 0.4 },
  { name: "Woolworths 14M odometer", frame: 1365, file: "sfx/keyboard-ticks.wav", volume: 0.24 },
  { name: "10M dark web leak", frame: 1490, file: "sfx/pos-declined-beep.wav", volume: 0.3 },
  { name: "Australia Post 5M", frame: 1625, file: "sfx/paper-whip.wav", volume: 0.3 },
  { name: "Monash IVF 18k ransom", frame: 1815, file: "sfx/clock-tick-midnight.wav", volume: 0.32 },
  { name: "Pay or leak slam", frame: 1928, file: "sfx/stamp-slam.wav", volume: 0.36 },
  { name: "Dec 8 Woolworths toggle", frame: 2125, file: "sfx/cable-snip.wav", volume: 0.34 },
  { name: "Dec 9 NAB Chemist flood", frame: 2300, file: "sfx/riser-impact.wav", volume: 0.32 },
  { name: "Dec 10 Bunnings 70k", frame: 2475, file: "sfx/stamp-slam.wav", volume: 0.36 },
  { name: "Autonomous AI swarms", frame: 2710, file: "sfx/sub-drop.wav", volume: 0.38 },
  { name: "31 minute clock race", frame: 2820, file: "sfx/clock-tick-midnight.wav", volume: 0.3 },
  { name: "Breach before humans", frame: 2990, file: "sfx/pos-declined-beep.wav", volume: 0.32 },
  { name: "Qantas 2B rocket spike", frame: 3080, file: "sfx/rocket-whoosh.wav", volume: 0.3 },
  { name: "1000x stamp", frame: 3190, file: "sfx/stamp-slam.wav", volume: 0.36 },
  { name: "Canberra crisis briefing", frame: 3295, file: "sfx/paper-whip.wav", volume: 0.3 },
  { name: "New era bank alert", frame: 3415, file: "sfx/sonar-ping.wav", volume: 0.28 },
  { name: "G20 No app untouchable", frame: 3680, file: "sfx/sub-drop.wav", volume: 0.38 },
  { name: "Password vault lock", frame: 3750, file: "sfx/padlock-clank.wav", volume: 0.38 },
];

export const Video10: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_FRAMES,
  });

  // Exact compensation for 7 transitions of 8 frames (56 overlap frames):
  // 645 + 538 + 628 + 263 + 593 + 648 + 333 + 324 - 56 = 3916 frames (130.53s @ 30fps)
  return (
    <>
      {meta.publicAudio ? (
        <Audio name="Voiceover" src={staticFile(meta.publicAudio)} volume={1} />
      ) : null}

      <Loop durationInFrames={480}>
        <Audio
          name="Video 10 Dark Cyber Siege BGM"
          src={staticFile("sfx/video10-cyber-siege-bgm.wav")}
          volume={0.25}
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
          name="1. Australia Cyber Globe, AU Map & Timeline Slam"
          durationInFrames={645}
        >
          <Scene1CyberHook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 18, rise: 60 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="2. November Cracks & Kinatico AI Breach"
          durationInFrames={538}
        >
          <Scene2NovemberCracks />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 22 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="3. Dec 4 Double Strike: Woolworths & AusPost"
          durationInFrames={628}
        >
          <Scene3December4DoubleStrike />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={filmBurn({ seed: 2.1, hueShift: 0 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="4. Monash IVF 18,000 Patient Ransom"
          durationInFrames={263}
        >
          <Scene4MonashIvfRansom />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={crosswarp({ direction: "left" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="5. Dec 8-10: Grocery Shutdown, NAB & Bunnings"
          durationInFrames={593}
        >
          <Scene5Dec8To10Dominoes />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={whipPan({ direction: "up", blur: 20 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="6. Autonomous AI 31-Min Clock & Qantas 2B"
          durationInFrames={648}
        >
          <Scene6AiSwarmAndQantas />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={filmBurn({ seed: 3.4, hueShift: 0 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="7. Canberra Crisis & Bank Intelligence Briefing"
          durationInFrames={333}
        >
          <Scene7CanberraEmergency />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={zoomBlur({ blur: 16, rise: 40 })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="8. G20 Paralysis & Password Reuse Closer"
          durationInFrames={324}
        >
          <Scene8G20PasswordOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <CyberTopCaptions captions={captions} crimsonBgStartFrame={3745} />
    </>
  );
};
