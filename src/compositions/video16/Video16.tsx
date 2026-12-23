import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { staticFile } from "remotion";
import rawCaptions from "../../../videos/video-16/captions.json";
import meta from "../../../videos/video-16/meta.json";
import {
  crosswarp,
  filmBurn,
  whipPan,
  zoomBlur,
} from "../../components/remocn/transitions";
import {
  S1aStartHook,
  S1bUsCallsLie,
  S2aDec13Clip,
  S2bDec14Totals,
  S3Vid1HudEscorts,
  S4Vid2JetsFalse,
  S5Vid3MineQuote,
} from "./Act1HookAndClaims";
import {
  S6aHardDataIntro,
  S6b219Incidents,
  S6cFourConfirmed,
  S6dZeroVerified,
  S7aVid4FinePrint,
  S7bCentcomClip,
} from "./Act2HardDataAndFinePrint";
import {
  S8aDarkTanker,
  S8bNoNamesOrCrew,
  S9aEverythingHide,
  S9bVid5IsraelBan,
  S9cVid6Insurance,
  S10aLondonLloyds,
  S10bPureHormuzMap,
  S10cOilFertilizer,
  S11WhoBluffing,
} from "./Act3InsuranceLondonAndMap";
import { Video16BareTopCaptions } from "./Video16Visuals";

const captions: Caption[] = rawCaptions as Caption[];
const TRANSITION_FRAMES = 6;

const PAPER_RANGES: ReadonlyArray<readonly [number, number]> = [
  [655, 942],
  [2048, 2140],
];

const CRIMSON_RANGES: ReadonlyArray<readonly [number, number]> = [
  [1307, 1398],
  [1796, 1862],
  [2361, 2512],
];

export const Video16: React.FC = () => {
  const t = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", background: "#070709" }}>
      {/* Pure clean voiceover ONLY — zero SFX / zero synthetic audio ringing */}
      <Audio src={staticFile(meta.publicAudio)} volume={1} />

      <TransitionSeries>
        <TransitionSeries.Sequence name="1a. Start Patrol Tanker" durationInFrames={136}>
          <S1aStartHook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="1b. US Says Lie" durationInFrames={131}>
          <S1bUsCallsLie />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "right" })} timing={t} />

        <TransitionSeries.Sequence name="2a. Dec 13-14 Claim Clip" durationInFrames={131}>
          <S2aDec13Clip />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "left", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="2b. 5 Sun + 5 Mon" durationInFrames={78}>
          <S2bDec14Totals />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="3. Vid1 HUD Escorts" durationInFrames={87}>
          <S3Vid1HudEscorts />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 10, hueShift: 356 })} timing={t} />

        <TransitionSeries.Sequence name="4. Vid2 Jets False" durationInFrames={128}>
          <S4Vid2JetsFalse />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "up", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="5. Vid3 Mine Quote" durationInFrames={186}>
          <S5Vid3MineQuote />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "left" })} timing={t} />

        <TransitionSeries.Sequence name="6a. Hard Data Intro" durationInFrames={113}>
          <S6aHardDataIntro />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="6b. 219 Incidents" durationInFrames={140}>
          <S6b219Incidents />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "right", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="6c. 4 Confirmed" durationInFrames={92}>
          <S6cFourConfirmed />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="6d. 0 Verified" durationInFrames={151}>
          <S6dZeroVerified />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 18, hueShift: 4 })} timing={t} />

        <TransitionSeries.Sequence name="7a. Vid4 Fine Print" durationInFrames={97}>
          <S7aVid4FinePrint />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "right" })} timing={t} />

        <TransitionSeries.Sequence name="7b. CENTCOM Clipping" durationInFrames={151}>
          <S7bCentcomClip />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "left", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="8a. Dark Tanker" durationInFrames={135}>
          <S8aDarkTanker />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.05 })} timing={t} />

        <TransitionSeries.Sequence name="8b. No Names or Crew" durationInFrames={130}>
          <S8bNoNamesOrCrew />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "down", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="9a. Everything to Hide" durationInFrames={72}>
          <S9aEverythingHide />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 25, hueShift: 356 })} timing={t} />

        <TransitionSeries.Sequence name="9b. Vid5 Israel Ban" durationInFrames={114}>
          <S9bVid5IsraelBan />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={crosswarp({ direction: "left" })} timing={t} />

        <TransitionSeries.Sequence name="9c. Vid6 Insurance Spike" durationInFrames={84}>
          <S9cVid6Insurance />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "up", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="10a. Lloyds London" durationInFrames={98}>
          <S10aLondonLloyds />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={zoomBlur({ blur: 9, rise: 1.06 })} timing={t} />

        <TransitionSeries.Sequence name="10b. Pure Hormuz 3D Map" durationInFrames={90}>
          <S10bPureHormuzMap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={whipPan({ direction: "right", blur: 9 })} timing={t} />

        <TransitionSeries.Sequence name="10c. 25% Oil / 30% Fert" durationInFrames={143}>
          <S10cOilFertilizer />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={filmBurn({ seed: 33, hueShift: 5 })} timing={t} />

        <TransitionSeries.Sequence name="11. Who Is Bluffing" durationInFrames={151}>
          <S11WhoBluffing />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Video16BareTopCaptions captions={captions} paperFrames={PAPER_RANGES} crimsonFrames={CRIMSON_RANGES} />
    </div>
  );
};
