import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Loop, staticFile } from "remotion";
import { WordCaptions } from "../../components";
import { SAFE_ZONE_4K } from "../../theme";
import rawCaptions from "../../../videos/video-6/captions.json";
import meta from "../../../videos/video-6/meta.json";
import { Scene1CardTrapHook } from "./Scene1CardTrapHook";
import { Scene2DebtExplosionTimeline } from "./Scene2DebtExplosionTimeline";
import { Scene3NicheWalletIllusion } from "./Scene3NicheWalletIllusion";
import { Scene4GenZDebtSurge } from "./Scene4GenZDebtSurge";
import { Scene5MinDueTrap } from "./Scene5MinDueTrap";
import { Scene6EmiSaleRoulette } from "./Scene6EmiSaleRoulette";
import { Scene7RecoveryCrackdown } from "./Scene7RecoveryCrackdown";
import { Scene8WealthPollOutro } from "./Scene8WealthPollOutro";

const captions: Caption[] = rawCaptions as Caption[];

const TRANSITION_FRAMES = 8;

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

// Frame-accurate SFX synced 1:1 to videos/video-6/audio/speech.wav (137.92s / 4138 frames @ 30fps)
const SFX_CUES: readonly SfxCue[] = [
  { name: "Lifetime free chime", frame: 2, file: "sfx/approval-chime.wav", volume: 0.22 },
  { name: "Zero fee chime", frame: 46, file: "sfx/approval-chime.wav", volume: 0.22 },
  { name: "Instant approval chime", frame: 87, file: "sfx/approval-chime.wav", volume: 0.24 },
  { name: "Credit card trap slam", frame: 128, file: "sfx/stamp-slam.wav", volume: 0.3 },
  { name: "3.10L Cr counter sub-drop", frame: 263, file: "sfx/sub-drop.wav", volume: 0.28 },
  { name: "Scene 2 debt chart cut", frame: 398, file: "sfx/whoosh.wav", volume: 0.22 },
  { name: "8X jump impact", frame: 853, file: "sfx/chime-rising.wav", volume: 0.24 },
  { name: "Scene 3 wallet cards cut", frame: 942, file: "sfx/page-turn.wav", volume: 0.22 },
  { name: "Points devaluation thud", frame: 1295, file: "sfx/stamp-slam.wav", volume: 0.2 },
  { name: "Scene 4 Gen Z matrix cut", frame: 1394, file: "sfx/switch.wav", volume: 0.22 },
  { name: "2X debt double ping", frame: 1509, file: "sfx/sonar-ping.wav", volume: 0.2 },
  { name: "Scene 5 Min Due cut", frame: 1794, file: "sfx/whip.wav", volume: 0.22 },
  { name: "Interest-free killed snap", frame: 1959, file: "sfx/stamp-slam.wav", volume: 0.28 },
  { name: "Scene 6 EMI checkout cut", frame: 2250, file: "sfx/whoosh.wav", volume: 0.22 },
  { name: "Groceries on EMI ding", frame: 2425, file: "sfx/ding.wav", volume: 0.22 },
  { name: "Bank roulette ticks", frame: 2513, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Scene 7 phone buzz flood", frame: 2886, file: "sfx/phone-buzz.wav", volume: 0.26 },
  { name: "Pune & Mumbai crackdown", frame: 3206, file: "sfx/stamp-slam.wav", volume: 0.24 },
  { name: "Scene 8 bitter truth", frame: 3710, file: "sfx/page-turn.wav", volume: 0.2 },
  { name: "Poll prompt switch", frame: 3929, file: "sfx/switch.wav", volume: 0.22 },
  { name: "Follow cursor click", frame: 4112, file: "sfx/mouse-click.wav", volume: 0.28 },
  { name: "Follow chime", frame: 4117, file: "sfx/ding.wav", volume: 0.24 },
];

export const Video6: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_FRAMES,
  });

  // Compensated durations with seven 8-frame transitions (total = 4138 frames = 137.92s):
  // 406 + 552 + 460 + 408 + 464 + 644 + 832 + 428 - 56 = 4138
  return (
    <>
      {meta.publicAudio ? (
        <Audio name="Voiceover" src={staticFile(meta.publicAudio)} volume={1} />
      ) : null}

      {/* Continuous subtle dark-documentary sub-bass pulse across full video */}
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
          name="1. Lifetime Free Trap & ₹3.10L Cr Debt"
          durationInFrames={406}
        >
          <Scene1CardTrapHook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="2. 8X Debt Surge (2016–2026)"
          durationInFrames={552}
        >
          <Scene2DebtExplosionTimeline />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="3. 3-5 Niche Cards & Point Devaluation"
          durationInFrames={460}
        >
          <Scene3NicheWalletIllusion />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="4. Gen Z 50% Surge & Debt Doubling"
          durationInFrames={408}
        >
          <Scene4GenZDebtSurge />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="5. 5% Min Due Kills Grace & 45% APR"
          durationInFrames={464}
        >
          <Scene5MinDueTrap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="6. Groceries on EMI & Bank Sale Roulette"
          durationInFrames={644}
        >
          <Scene6EmiSaleRoulette />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="7. 300 Threat Calls & Police Busts"
          durationInFrames={832}
        >
          <Scene7RecoveryCrackdown />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="8. Wealth Transfer Poll & Epilogue"
          durationInFrames={428}
        >
          <Scene8WealthPollOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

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
