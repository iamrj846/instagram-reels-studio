import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { Loop, staticFile } from "remotion";
import rawCaptions from "../../../videos/video-13/captions.json";
import meta from "../../../videos/video-13/meta.json";
import {
  crosswarp,
  filmBurn,
  whipPan,
  zoomBlur,
} from "../../components/remocn/transitions";
import {
  S1BlastHook,
  S2BelgradeMap,
  S3Seismograph28,
  S4aDead11,
  S4bInjured1772,
} from "./Act1BlastAndQuake";
import {
  S5aPrvaIskraPlant,
  S5bRareTNTFacility,
  S6aTenExplosions,
  S6bHomesAndWater,
  S7Evacuation6000AndMourning,
  S8BlastVaultFirefighters,
} from "./Act2PrvaIskraAndEvacuation";
import {
  S9ProsecutorOrganizedCrime,
  S10aVucicSuspicious,
  S10bGasicSabotage,
  S11ZastavaTervoSecondFire,
} from "./Act3SabotageInvestigationAndZastava";
import {
  S12MoscowUkraineAmmo,
  S13aCaretakerGov,
  S13bDec27Election,
  S14History1996And2006,
  S15CoordinatedStrikeProbe,
  S16TwoPlantsOneMorning,
  S17AccidentOrSabotageCloser,
} from "./Act4MoscowElectionAndClimax";
import { Video13BareTopCaptions } from "./Video13Visuals";

const captions: Caption[] = rawCaptions as Caption[];
const TRANSITION_FRAMES = 6;

const CRIMSON_STAGE_RANGES: ReadonlyArray<readonly [number, number]> = [
  [534, 642],
  [1560, 1668],
  [2672, 2787],
];

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

const SFX_CUES: readonly SfxCue[] = [
  { name: "3:40 AM catastrophic blast", frame: 54, file: "sfx/sub-drop.wav", volume: 0.28 },
  { name: "Catastrophic stamp", frame: 58, file: "sfx/stamp-slam.wav", volume: 0.24 },
  { name: "Belgrade lock", frame: 138, file: "sfx/sonar-ping.wav", volume: 0.2 },
  { name: "2.8 Quake pulse", frame: 295, file: "sfx/riser-impact.wav", volume: 0.24 },
  { name: "1,772 counter ticks", frame: 540, file: "sfx/keyboard-ticks.wav", volume: 0.18 },
  { name: "Prva Iskra plant", frame: 644, file: "sfx/paper-whip.wav", volume: 0.2 },
  { name: "10 consecutive blasts", frame: 932, file: "sfx/sub-drop.wav", volume: 0.25 },
  { name: "Homes shattered glass", frame: 1030, file: "sfx/cable-snip.wav", volume: 0.22 },
  { name: "Evacuated stamp", frame: 1154, file: "sfx/stamp-slam.wav", volume: 0.22 },
  { name: "Vault contained", frame: 1375, file: "sfx/padlock-clank.wav", volume: 0.22 },
  { name: "Prosecutor case", frame: 1456, file: "sfx/page-turn.wav", volume: 0.22 },
  { name: "Vucic suspicious", frame: 1588, file: "sfx/riser-impact.wav", volume: 0.22 },
  { name: "Red flags stamp", frame: 1776, file: "sfx/stamp-slam.wav", volume: 0.25 },
  { name: "Zastava second fire", frame: 1830, file: "sfx/sub-drop.wav", volume: 0.24 },
  { name: "Moscow criticism", frame: 1990, file: "sfx/clock-tick-midnight.wav", volume: 0.22 },
  { name: "Dec 27 election", frame: 2234, file: "sfx/pos-declined-beep.wav", volume: 0.2 },
  { name: "Coordinated strike", frame: 2460, file: "sfx/stamp-slam.wav", volume: 0.24 },
  { name: "Accident or sabotage closer", frame: 2686, file: "sfx/sub-drop.wav", volume: 0.25 },
];

export const Video13: React.FC = () => {
  const t = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  // Sum of 22 fast scenes = 2913 - (21 * 6) = 2787 frames exact!
  return (
    <>
      {meta.publicAudio ? (
        <Audio name="Voiceover" src={staticFile(meta.publicAudio)} volume={1} />
      ) : null}

      <Loop durationInFrames={480}>
        <Audio
          name="Video 13 Sabotage Thriller BGM"
          src={staticFile("sfx/video13-belgrade-sabotage-bgm.wav")}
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
        <TransitionSeries.Sequence name="1. 3:40 AM Blast" durationInFrames={142}>
          <S1BlastHook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.06 })} timing={t} />

        <TransitionSeries.Sequence name="2. Belgrade Baric Map" durationInFrames={142}>
          <S2BelgradeMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "left", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="3. 2.8 Quake 700km" durationInFrames={160}>
          <S3Seismograph28 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "right" })} timing={t} />

        <TransitionSeries.Sequence name="4a. 11 Killed" durationInFrames={114}>
          <S4aDead11 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "up", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="4b. 1,772 Injured" durationInFrames={114}>
          <S4bInjured1772 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="5a. Prva Iskra Plant" durationInFrames={138}>
          <S5aPrvaIskraPlant />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "left" })} timing={t} />

        <TransitionSeries.Sequence name="5b. Military TNT Globe" durationInFrames={142}>
          <S5bRareTNTFacility />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 13, hueShift: 355 })} timing={t} />

        <TransitionSeries.Sequence name="6a. 10+ Blasts" durationInFrames={120}>
          <S6aTenExplosions />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "right", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="6b. Homes & Water" durationInFrames={110}>
          <S6bHomesAndWater />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="7. 6,000 Evacuated" durationInFrames={168}>
          <S7Evacuation6000AndMourning />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "down", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="8. Adjacent Vault" durationInFrames={148}>
          <S8BlastVaultFirefighters />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "right" })} timing={t} />

        <TransitionSeries.Sequence name="9. Prosecutor Probe" durationInFrames={134}>
          <S9ProsecutorOrganizedCrime />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "left", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="10a. Vucic Very Suspicious" durationInFrames={114}>
          <S10aVucicSuspicious />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 8, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="10b. Gasic & Red Flags" durationInFrames={160}>
          <S10bGasicSabotage />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 26, hueShift: 4 })} timing={t} />

        <TransitionSeries.Sequence name="11. Zastava TERVO Fire" durationInFrames={164}>
          <S11ZastavaTervoSecondFire />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "up", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="12. Moscow & Ukraine Ammo" durationInFrames={152}>
          <S12MoscowUkraineAmmo />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "left" })} timing={t} />

        <TransitionSeries.Sequence name="13a. Caretaker Govt" durationInFrames={100}>
          <S13aCaretakerGov />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 8, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="13b. Dec 27 Election" durationInFrames={102}>
          <S13bDec27Election />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "right", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="14. 1996 & 2006 History" durationInFrames={130}>
          <S14History1996And2006 />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.06 })} timing={t} />

        <TransitionSeries.Sequence name="15. Coordinated Strike" durationInFrames={112}>
          <S15CoordinatedStrikeProbe />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "down", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="16. Two Plants One Morning" durationInFrames={132}>
          <S16TwoPlantsOneMorning />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 39, hueShift: 356 })} timing={t} />

        <TransitionSeries.Sequence name="17. Accident or Sabotage?" durationInFrames={115}>
          <S17AccidentOrSabotageCloser />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Video13BareTopCaptions
        captions={captions}
        crimsonFrames={CRIMSON_STAGE_RANGES}
      />
    </>
  );
};
