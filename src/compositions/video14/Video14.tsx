import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { Loop, Sequence, staticFile } from "remotion";
import rawCaptions from "../../../videos/video-14/captions.json";
import meta from "../../../videos/video-14/meta.json";
import {
  crosswarp,
  filmBurn,
  whipPan,
  zoomBlur,
} from "../../components/remocn/transitions";
import {
  S1aSuperpowerHook,
  S1bShutdownTwice,
  S2SecondLargestGasGlobe,
  S3aClosedToKeepWarm,
  S3bSparkingFury,
  S4aDec9And12Orders,
  S4bCut20Percent,
  S5TwentyNineProvincesMap,
} from "./Act1EnergySuperpowerAndLockdown";
import {
  S6UnheatedDormsLocked,
  S7Factories60Rationing,
  S8aPezeshkianDeskLamp,
  S8bNormalizingPoverty,
  S9RunningOnEmpty,
} from "./Act2DormsFactoriesAndLampMockery";
import {
  S10SouthParsStrikes,
  S11aNavalBlockade,
  S11bRialCrash3M,
  S12aStateWasteIndictment,
  S12bGasFlaringBillions,
} from "./Act3StrikesBlockadeAndWaste";
import {
  S13CryptoMiningDrain,
  S14aToxicFuelOilSmog,
  S14bTurkeyIraqGasTrailMap,
  S15ColdWeatherExcuse,
  S16aCrushProtests,
  S16bMilitaryBasesPowered,
  S17WarVsMismanagementCloser,
} from "./Act4CryptoExportAndClimax";
import { Video14BareTopCaptions } from "./Video14Visuals";

const captions: Caption[] = rawCaptions as Caption[];
const TRANSITION_FRAMES = 6;

const PAPER_RANGES: ReadonlyArray<readonly [number, number]> = [
  [488, 580],
  [1134, 1238],
  [2068, 2156],
];

const CRIMSON_RANGES: ReadonlyArray<readonly [number, number]> = [
  [2346, 2505],
];

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

const SFX_CUES: readonly SfxCue[] = [
  { name: "Superpower boom", frame: 10, file: "sfx/sub-drop.wav", volume: 0.28 },
  { name: "Blackout twice switch", frame: 106, file: "sfx/cable-snip.wav", volume: 0.24 },
  { name: "Globe lock Iran", frame: 190, file: "sfx/sonar-ping.wav", volume: 0.22 },
  { name: "Three sector breakers", frame: 310, file: "sfx/keyboard-ticks.wav", volume: 0.2 },
  { name: "Fury slam", frame: 416, file: "sfx/stamp-slam.wav", volume: 0.24 },
  { name: "Dec 9 & 12 stamp", frame: 518, file: "sfx/page-turn.wav", volume: 0.22 },
  { name: "20% drop pulse", frame: 600, file: "sfx/riser-impact.wav", volume: 0.22 },
  { name: "29 provinces online", frame: 694, file: "sfx/sonar-ping.wav", volume: 0.2 },
  { name: "Dorms padlock", frame: 826, file: "sfx/padlock-clank.wav", volume: 0.24 },
  { name: "Factories 60%", frame: 936, file: "sfx/sub-drop.wav", volume: 0.24 },
  { name: "Desk lamp mockery", frame: 1030, file: "sfx/paper-whip.wav", volume: 0.22 },
  { name: "Poverty stamp", frame: 1152, file: "sfx/stamp-slam.wav", volume: 0.25 },
  { name: "Running empty", frame: 1254, file: "sfx/pos-declined-beep.wav", volume: 0.2 },
  { name: "South Pars blast", frame: 1352, file: "sfx/sub-drop.wav", volume: 0.28 },
  { name: "Naval blockade", frame: 1478, file: "sfx/sonar-ping.wav", volume: 0.22 },
  { name: "Rial 3M crash", frame: 1586, file: "sfx/riser-impact.wav", volume: 0.25 },
  { name: "State waste leaks", frame: 1656, file: "sfx/stamp-slam.wav", volume: 0.22 },
  { name: "Gas flaring", frame: 1742, file: "sfx/keyboard-ticks.wav", volume: 0.18 },
  { name: "Crypto farm drain", frame: 1840, file: "sfx/clock-tick-midnight.wav", volume: 0.2 },
  { name: "Turkey & Iraq pipelines", frame: 1986, file: "sfx/paper-whip.wav", volume: 0.22 },
  { name: "Official excuse stamp", frame: 2088, file: "sfx/stamp-slam.wav", volume: 0.24 },
  { name: "Crush protests", frame: 2178, file: "sfx/sub-drop.wav", volume: 0.25 },
  { name: "Military 100% lit", frame: 2280, file: "sfx/riser-impact.wav", volume: 0.22 },
  { name: "Final dichotomy", frame: 2366, file: "sfx/sub-drop.wav", volume: 0.28 },
];

export const Video14: React.FC = () => {
  const t = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", background: "#070709" }}>
      <Audio src={staticFile(meta.publicAudio)} volume={1} />
      <Loop durationInFrames={480}>
        <Audio src={staticFile("sfx/video14-tehran-grid-bgm.wav")} volume={0.14} />
      </Loop>

      {SFX_CUES.map((cue, idx) => (
        <Sequence key={`${cue.name}-${idx}`} from={cue.frame} durationInFrames={60}>
          <Audio src={staticFile(cue.file)} volume={cue.volume} />
        </Sequence>
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence name="1a. Energy Superpower" durationInFrames={92}>
          <S1aSuperpowerHook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="1b. Shut Down Twice" durationInFrames={100}>
          <S1bShutdownTwice />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "right" })} timing={t} />

        <TransitionSeries.Sequence name="2. #2 Gas Globe" durationInFrames={118}>
          <S2SecondLargestGasGlobe />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "left", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="3a. Closed Sectors" durationInFrames={108}>
          <S3aClosedToKeepWarm />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 11, hueShift: 355 })} timing={t} />

        <TransitionSeries.Sequence name="3b. Public Fury" durationInFrames={100}>
          <S3bSparkingFury />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "up", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="4a. Dec 9 & 12" durationInFrames={98}>
          <S4aDec9And12Orders />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="4b. -20% Demand" durationInFrames={102}>
          <S4bCut20Percent />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "left" })} timing={t} />

        <TransitionSeries.Sequence name="5. 29/31 Provinces Map" durationInFrames={130}>
          <S5TwentyNineProvincesMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "right", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="6. Dorms Locked" durationInFrames={116}>
          <S6UnheatedDormsLocked />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="7. Factories 60%" durationInFrames={110}>
          <S7Factories60Rationing />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 14, hueShift: 4 })} timing={t} />

        <TransitionSeries.Sequence name="8a. Desk Lamp Photo" durationInFrames={126}>
          <S8aPezeshkianDeskLamp />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "left", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="8b. Normalizing Poverty" durationInFrames={110}>
          <S8bNormalizingPoverty />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 8, rise: 1.04 })} timing={t} />

        <TransitionSeries.Sequence name="9. Running On Empty" durationInFrames={94}>
          <S9RunningOnEmpty />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 22, hueShift: 356 })} timing={t} />

        <TransitionSeries.Sequence name="10. South Pars Strikes" durationInFrames={146}>
          <S10SouthParsStrikes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "right" })} timing={t} />

        <TransitionSeries.Sequence name="11a. Naval Blockade" durationInFrames={100}>
          <S11aNavalBlockade />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "down", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="11b. Rial 3M Crash" durationInFrames={90}>
          <S11bRialCrash3M />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="12a. State Waste" durationInFrames={92}>
          <S12aStateWasteIndictment />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 31, hueShift: 6 })} timing={t} />

        <TransitionSeries.Sequence name="12b. Gas Flaring" durationInFrames={102}>
          <S12bGasFlaringBillions />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "left" })} timing={t} />

        <TransitionSeries.Sequence name="13. Crypto Mining Drain" durationInFrames={86}>
          <S13CryptoMiningDrain />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "left", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="14a. Toxic Fuel Smog" durationInFrames={76}>
          <S14aToxicFuelOilSmog />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 8, rise: 1.04 })} timing={t} />

        <TransitionSeries.Sequence name="14b. Turkey & Iraq Map" durationInFrames={98}>
          <S14bTurkeyIraqGasTrailMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "up", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="15. Cold & Flu Excuse" durationInFrames={94}>
          <S15ColdWeatherExcuse />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 44, hueShift: 358 })} timing={t} />

        <TransitionSeries.Sequence name="16a. Crush Protests" durationInFrames={116}>
          <S16aCrushProtests />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "right" })} timing={t} />

        <TransitionSeries.Sequence name="16b. Bases Lit 100%" durationInFrames={86}>
          <S16bMilitaryBasesPowered />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.06 })} timing={t} />

        <TransitionSeries.Sequence name="17. War vs Mismanagement" durationInFrames={159}>
          <S17WarVsMismanagementCloser />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Video14BareTopCaptions
        captions={captions}
        paperFrames={PAPER_RANGES}
        crimsonFrames={CRIMSON_RANGES}
      />
    </div>
  );
};
