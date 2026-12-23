import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { staticFile } from "remotion";
import rawCaptions from "../../../videos/video-15/captions.json";
import meta from "../../../videos/video-15/meta.json";
import {
  crosswarp,
  filmBurn,
  whipPan,
  zoomBlur,
} from "../../components/remocn/transitions";
import {
  S1aStartJetStrikes,
  S1bDronesIntelligence,
  S2aBorder100Skirmishes,
  S2bFeb21UndeclaredConflict,
  S3ChinaTrucesCollapsed,
} from "./Act1OpeningStrikesAndSkirmishes";
import {
  S4aDec5RekoDiqAttack,
  S4bPakistaniJetsNimroz,
  S5aDronesHitBalochistan,
  S5bIslamabadJammedDrones,
  S6aCheckpointsOverrun,
  S6bEconomiesStrain,
} from "./Act2DecemberRekoDiqToCheckpoints";
import {
  S7aCivilians1800Displaced118k,
  S7bMillionAfghansWinter,
  S8aIslamabad25Networks,
  S8bSabotageMiningDeals,
  S8cKabulCrossBorderClaim,
  S9aWashingtonWarningPlay,
  S9bBackIntoCorner,
} from "./Act3HumanTollAndProxyBlame";
import {
  S10aLandlockedBlockade,
  S10bRefugeeAndNuclearPakistan,
  S10cRegionalClashBroadcast,
  S11TwentyYearStrategy,
  S12WhoIsInControlCloser,
} from "./Act4BlockadeRegionalClashCloser";
import { Video15BareTopCaptions } from "./Video15Visuals";

const captions: Caption[] = rawCaptions as Caption[];
const TRANSITION_FRAMES = 6;

const PAPER_RANGES: ReadonlyArray<readonly [number, number]> = [
  [448, 562],
  [2004, 2128],
];

const CRIMSON_RANGES: ReadonlyArray<readonly [number, number]> = [
  [2726, 2906],
];

export const Video15: React.FC = () => {
  const t = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", background: "#070709" }}>
      {/* Clean crisp voiceover ONLY — zero SFX / zero synthetic ringing */}
      <Audio src={staticFile(meta.publicAudio)} volume={1} />

      <TransitionSeries>
        <TransitionSeries.Sequence name="1a. Start Jet Strikes" durationInFrames={186}>
          <S1aStartJetStrikes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="1b. Drones Intelligence" durationInFrames={161}>
          <S1bDronesIntelligence />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "right" })} timing={t} />

        <TransitionSeries.Sequence name="2a. 100 Skirmishes Map" durationInFrames={119}>
          <S2aBorder100Skirmishes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "left", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="2b. Feb 21 Conflict" durationInFrames={126}>
          <S2bFeb21UndeclaredConflict />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 12, hueShift: 355 })} timing={t} />

        <TransitionSeries.Sequence name="3. China Talks Collapsed" durationInFrames={122}>
          <S3ChinaTrucesCollapsed />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "up", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="4a. Dec 5 Reko Diq" durationInFrames={214}>
          <S4aDec5RekoDiqAttack />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="4b. Jets Struck Nimroz" durationInFrames={114}>
          <S4bPakistaniJetsNimroz />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "left" })} timing={t} />

        <TransitionSeries.Sequence name="5a. Drones Balochistan" durationInFrames={204}>
          <S5aDronesHitBalochistan />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "right", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="5b. Jammed Mid-Air" durationInFrames={126}>
          <S5bIslamabadJammedDrones />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="6a. Checkpoints Overrun" durationInFrames={140}>
          <S6aCheckpointsOverrun />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 19, hueShift: 4 })} timing={t} />

        <TransitionSeries.Sequence name="6b. Economies Strain" durationInFrames={82}>
          <S6bEconomiesStrain />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "left", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="7a. 1800 & 118k Displaced" durationInFrames={158}>
          <S7aCivilians1800Displaced118k />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "right" })} timing={t} />

        <TransitionSeries.Sequence name="7b. 22M Winter Aid" durationInFrames={114}>
          <S7bMillionAfghansWinter />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="8a. 25 Outlawed Networks" durationInFrames={158}>
          <S8aIslamabad25Networks />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 28, hueShift: 356 })} timing={t} />

        <TransitionSeries.Sequence name="8b. Sabotage Mining" durationInFrames={70}>
          <S8bSabotageMiningDeals />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "down", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="8c. Mutual Accusations" durationInFrames={136}>
          <S8cKabulCrossBorderClaim />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 8, rise: 1.04 })} timing={t} />

        <TransitionSeries.Sequence name="9a. Washington Warning" durationInFrames={130}>
          <S9aWashingtonWarningPlay />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "left" })} timing={t} />

        <TransitionSeries.Sequence name="9b. US Backing Globe" durationInFrames={94}>
          <S9bBackIntoCorner />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "up", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="10a. Landlocked Blockade" durationInFrames={116}>
          <S10aLandlockedBlockade />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 35, hueShift: 5 })} timing={t} />

        <TransitionSeries.Sequence name="10b. Nuclear Multi-Front" durationInFrames={146}>
          <S10bRefugeeAndNuclearPakistan />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="10c. Regional Clash Map" durationInFrames={136}>
          <S10cRegionalClashBroadcast />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "right", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="11. 20-Year Strategy" durationInFrames={104}>
          <S11TwentyYearStrategy />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.06 })} timing={t} />

        <TransitionSeries.Sequence name="12. Who Is In Control" durationInFrames={82}>
          <S12WhoIsInControlCloser />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Video15BareTopCaptions captions={captions} paperFrames={PAPER_RANGES} crimsonFrames={CRIMSON_RANGES} />
    </div>
  );
};
