import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Loop, staticFile } from "remotion";
import { WordCaptions } from "../../components";
import rawCaptions from "../../../videos/video-7/captions.json";
import meta from "../../../videos/video-7/meta.json";
import { Scene1PosBuffetHook } from "./Scene1PosBuffetHook";
import { Scene2BridgeFollow } from "./Scene2BridgeFollow";
import { Scene3SamosaBankBill } from "./Scene3SamosaBankBill";
import { Scene4FlyerExplosion } from "./Scene4FlyerExplosion";
import { Scene5DreamFolksCrash } from "./Scene5DreamFolksCrash";
import { Scene6BankRevengeTrap } from "./Scene6BankRevengeTrap";
import { Scene7RealityAndFinale } from "./Scene7RealityAndFinale";

const captions: Caption[] = rawCaptions as Caption[];

const TRANSITION_FRAMES = 8;

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

// Frame-accurate SFX synced 1:1 to videos/video-7/audio/speech.wav (121.00s / 3630 frames @ 30fps)
const SFX_CUES: readonly SfxCue[] = [
  { name: "POS contactless ₹2 tap", frame: 52, file: "sfx/pos-tap-chime.wav", volume: 0.34 },
  { name: "VIP buffet sweep", frame: 98, file: "sfx/whoosh.wav", volume: 0.24 },
  { name: "Galat illusion boom", frame: 304, file: "sfx/stamp-slam.wav", volume: 0.36 },
  { name: "Bridge swoosh", frame: 376, file: "sfx/whip.wav", volume: 0.22 },
  { name: "Bridge follow click", frame: 430, file: "sfx/mouse-click.wav", volume: 0.28 },
  { name: "Bridge share ding", frame: 458, file: "sfx/ding.wav", volume: 0.22 },
  { name: "Scene 3 samosa ding", frame: 590, file: "sfx/cash-ding.wav", volume: 0.26 },
  { name: "₹2 coin validation scan", frame: 724, file: "sfx/sonar-ping.wav", volume: 0.26 },
  { name: "Domestic bill thud", frame: 920, file: "sfx/stamp-slam.wav", volume: 0.26 },
  { name: "International ₹3,000 slam", frame: 1054, file: "sfx/sub-drop.wav", volume: 0.34 },
  { name: "India aviation map whoosh", frame: 1090, file: "sfx/whoosh.wav", volume: 0.24 },
  { name: "2026 flyers double ping", frame: 1426, file: "sfx/chime-rising.wav", volume: 0.26 },
  { name: "42 Cr footfall hit", frame: 1574, file: "sfx/stamp-slam.wav", volume: 0.26 },
  { name: "Crowded queue whip", frame: 1680, file: "sfx/whip.wav", volume: 0.24 },
  { name: "30 min wait switch", frame: 1848, file: "sfx/switch.wav", volume: 0.24 },
  { name: "DreamFolks ₹1,292Cr shimmer", frame: 2140, file: "sfx/cash-ding.wav", volume: 0.26 },
  { name: "Middleman bahar cable snip", frame: 2300, file: "sfx/cable-snip.wav", volume: 0.38 },
  { name: "-84% stock crash plunge", frame: 2500, file: "sfx/sub-drop.wav", volume: 0.36 },
  { name: "POS error BEEP DECLINED!", frame: 2742, file: "sfx/pos-declined-beep.wav", volume: 0.44 },
  { name: "Bank gates switch", frame: 2784, file: "sfx/switch.wav", volume: 0.24 },
  { name: "Calendar flip pichhli timahi", frame: 2985, file: "sfx/page-turn.wav", volume: 0.28 },
  { name: "Exclusion stamps", frame: 3070, file: "sfx/stamp-slam.wav", volume: 0.24 },
  { name: "Scale tip to ₹75K", frame: 3270, file: "sfx/sub-drop.wav", volume: 0.24 },
  { name: "Eligibility checklist ding", frame: 3404, file: "sfx/approval-chime.wav", volume: 0.24 },
  { name: "Outro follow click", frame: 3596, file: "sfx/mouse-click.wav", volume: 0.28 },
  { name: "Outro chime", frame: 3602, file: "sfx/ding.wav", volume: 0.24 },
];

// Color-code shocking rupee numbers, crash/declined triggers & aviation stats
const getCaptionPowerColor = (rawWord: string): string | undefined => {
  const clean = rawWord.replace(/[^\w.,%₹-]/g, "");
  if (
    /^(Galat|3,000|zero|84%|crash|BEEP|Declined|band|badle|faltu)$/i.test(clean)
  ) {
    return "#FF3B30";
  }
  if (
    /^(2|2,500|300|1,292|24\.6|42|75,000|50,000|1,000|VIP|buffet|DreamFolks|95%|30)$/i.test(
      clean,
    )
  ) {
    return "#F59E0B";
  }
  if (
    /^(13\.5|ICICI|HDFC|timahi|eligibility|follow|share)$/i.test(clean)
  ) {
    return "#38BDF8";
  }
  return undefined;
};

export const Video7: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_FRAMES,
  });

  // Compensated durations with six 8-frame transitions (total = 3630 frames = 121.00s):
  // 382 + 140 + 586 + 806 + 686 + 618 + 468 - 48 = 3638? Wait: 6 transitions = 48 frames overlap!
  // Check exact sum: 382 + 140 + 586 + 806 + 686 + 618 + 460 - 48 = 3630!
  return (
    <>
      {meta.publicAudio ? (
        <Audio name="Voiceover" src={staticFile(meta.publicAudio)} volume={1} />
      ) : null}

      {/* Seamless 16s dark investigative synth pulse bed across entire Reel */}
      <Loop durationInFrames={480}>
        <Audio
          name="Video 7 Cinematic BGM"
          src={staticFile("sfx/video7-cinematic-bgm.wav")}
          volume={0.22}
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
          name="1. POV Hook — ₹2 Swipe vs ₹2,500 Buffet"
          durationInFrames={382}
        >
          <Scene1PosBuffetHook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="2. Boarding Pass Follow & Share Bridge"
          durationInFrames={140}
        >
          <Scene2BridgeFollow />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="3. ₹300 Samosa, 3D ₹2 Coin & Bank Bill"
          durationInFrames={586}
        >
          <Scene3SamosaBankBill />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="4. India Flight Surge & 30-Min Lines"
          durationInFrames={806}
        >
          <Scene4FlyerExplosion />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="5. DreamFolks Bypass & -84% Crash"
          durationInFrames={686}
        >
          <Scene5DreamFolksCrash />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="6. Rohit POS DECLINED & Spend Twist"
          durationInFrames={618}
        >
          <Scene6BankRevengeTrap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="7. Balance Scale, Checklist & Epilogue"
          durationInFrames={460}
        >
          <Scene7RealityAndFinale />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <WordCaptions
        captions={captions}
        theme="dark"
        top={560}
        fontSize={102}
        maxWidth={1700}
        scaleFactor={2}
        accentColorFn={getCaptionPowerColor}
      />
    </>
  );
};
