import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Loop, staticFile } from "remotion";
import { WordCaptions } from "../../components";
import { SAFE_ZONE_4K } from "../../theme";
import rawCaptions from "../../../videos/video-4/captions.json";
import meta from "../../../videos/video-4/meta.json";
import { Scene1ParadoxHook } from "./Scene1ParadoxHook";
import { Scene2UnsoldInventory } from "./Scene2UnsoldInventory";
import { Scene3PriceSurgeIndiaMap } from "./Scene3PriceSurgeIndiaMap";
import { Scene4LuxuryTakeover } from "./Scene4LuxuryTakeover";
import { Scene5HiddenDiscounts } from "./Scene5HiddenDiscounts";
import { Scene6PhasedTowers } from "./Scene6PhasedTowers";
import { Scene7WeakRupeeNRIMap } from "./Scene7WeakRupeeNRIMap";
import { Scene8OutroRealEstate } from "./Scene8OutroRealEstate";

const captions: Caption[] = rawCaptions as Caption[];

const TRANSITION_FRAMES = 8;

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

// Synced 1:1 to videos/video-4/audio/speech.wav (145.20s / 4356 frames @ 30fps)
const SFX_CUES: readonly SfxCue[] = [
  { name: "Hook camera impact", frame: 2, file: "sfx/whoosh.wav", volume: 0.24 },
  { name: "Paradox contrast flip", frame: 98, file: "sfx/shutter-modern.wav", volume: 0.2 },
  { name: "4 reasons teaser", frame: 206, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Scene 2 inventory wipe", frame: 274, file: "sfx/page-turn.wav", volume: 0.22 },
  { name: "6.30L +12% ding", frame: 614, file: "sfx/ding.wav", volume: 0.22 },
  { name: "Scene 3 India map cut", frame: 780, file: "sfx/whoosh.wav", volume: 0.22 },
  { name: "2024 +23% ping", frame: 1042, file: "sfx/sonar-ping.wav", volume: 0.18 },
  { name: "+43% 3-year surge", frame: 1385, file: "sfx/chime-rising.wav", volume: 0.22 },
  { name: "Scene 4 Bengaluru cut", frame: 1480, file: "sfx/whip.wav", volume: 0.22 },
  { name: "Sub-40L ZERO thud", frame: 1748, file: "sfx/padlock-clank.wav", volume: 0.2 },
  { name: "Scene 5 hidden perks cut", frame: 1984, file: "sfx/page-turn.wav", volume: 0.22 },
  { name: "Rate card lock", frame: 2068, file: "sfx/padlock-clank.wav", volume: 0.18 },
  { name: "Marker highlight swipe", frame: 2224, file: "sfx/marker-swipe.wav", volume: 0.18 },
  { name: "Scene 6 phased towers cut", frame: 2431, file: "sfx/whoosh.wav", volume: 0.22 },
  { name: "Tower 2 higher rate unlock", frame: 2916, file: "sfx/chime-rising.wav", volume: 0.24 },
  { name: "Scene 7 global NRI cut", frame: 3095, file: "sfx/whip.wav", volume: 0.22 },
  { name: "Rupee past 95 sonar", frame: 3185, file: "sfx/sonar-ping.wav", volume: 0.2 },
  { name: "Scene 8 middle class squeeze", frame: 3787, file: "sfx/page-turn.wav", volume: 0.2 },
  { name: "Poll prompt switch", frame: 3941, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Epilogue whoosh", frame: 4200, file: "sfx/whoosh.wav", volume: 0.18 },
  { name: "Follow click", frame: 4303, file: "sfx/mouse-click.wav", volume: 0.28 },
  { name: "Follow ding", frame: 4308, file: "sfx/ding.wav", volume: 0.24 },
];

export const Video4: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_FRAMES,
  });

  // Compensated durations with seven 8-frame transitions (total = 4356 frames = 145.20s):
  // 282 + 514 + 708 + 512 + 455 + 672 + 700 + 569 - 56 = 4356
  return (
    <>
      {meta.publicAudio ? (
        <Audio name="Voiceover" src={staticFile(meta.publicAudio)} volume={1} />
      ) : null}

      {/* Continuous subtle sub-bass dark ambient pulse bed across full video */}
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
          name="1. 6.30L Homes Empty Yet Prices Soar"
          durationInFrames={282}
        >
          <Scene1ParadoxHook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="2. Top 7 Cities Inventory 5.76L -> 6.30L"
          durationInFrames={514}
        >
          <Scene2UnsoldInventory />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="3. Price Surge +43% India Metro Map"
          durationInFrames={708}
        >
          <Scene3PriceSurgeIndiaMap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="4. Luxury Takeover (62% 1.5Cr+ / 0 <40L)"
          durationInFrames={512}
        >
          <Scene4LuxuryTakeover />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="5. Hidden Discounts Keep Paper Price High"
          durationInFrames={455}
        >
          <Scene5HiddenDiscounts />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="6. Cash-Rich Builders & Phased Towers 3D"
          durationInFrames={672}
        >
          <Scene6PhasedTowers />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="7. Weak Rupee Past 95 & Global NRI Inflow"
          durationInFrames={700}
        >
          <Scene7WeakRupeeNRIMap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="8. Middle Class Poll & Epilogue Follow"
          durationInFrames={569}
        >
          <Scene8OutroRealEstate />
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
