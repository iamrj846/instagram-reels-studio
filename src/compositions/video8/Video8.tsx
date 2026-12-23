import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { Loop, staticFile } from "remotion";
import { WordCaptions } from "../../components";
import rawCaptions from "../../../videos/video-8/captions.json";
import meta from "../../../videos/video-8/meta.json";
import { RunningGoldPriceChart } from "./Video8Visuals";
import { Scene1MidnightShock } from "./Scene1MidnightShock";
import { Scene2FollowBridge } from "./Scene2FollowBridge";
import { Scene3ThreeMonthAttack } from "./Scene3ThreeMonthAttack";
import { Scene4LastNightThriller } from "./Scene4LastNightThriller";
import { Scene5CentralBankFloorOutro } from "./Scene5CentralBankFloorOutro";

const captions: Caption[] = rawCaptions as Caption[];

const TRANSITION_FRAMES = 8;

type SfxCue = {
  readonly name: string;
  readonly frame: number;
  readonly file: string;
  readonly volume: number;
};

// Frame-accurate SFX synced 1:1 to videos/video-8/audio/speech.mp3 (95.592s / 2883 frames @ 30fps)
const SFX_CUES: readonly SfxCue[] = [
  { name: "Midnight 12:30 clock tick 1", frame: 16, file: "sfx/clock-tick-midnight.wav", volume: 0.34 },
  { name: "Midnight 12:30 clock tick 2", frame: 34, file: "sfx/clock-tick-midnight.wav", volume: 0.3 },
  { name: "Fed hike urgent impact", frame: 76, file: "sfx/stamp-slam.wav", volume: 0.34 },
  { name: "Rule crash sweep", frame: 190, file: "sfx/whoosh.wav", volume: 0.24 },
  { name: "GALAT impact boom", frame: 284, file: "sfx/sub-drop.wav", volume: 0.4 },
  { name: "2% V-reversal rocket up", frame: 342, file: "sfx/rocket-whoosh.wav", volume: 0.36 },
  { name: "Timeline dock whip", frame: 462, file: "sfx/whip.wav", volume: 0.26 },
  { name: "Bridge follow click", frame: 525, file: "sfx/mouse-click.wav", volume: 0.32 },
  { name: "Bridge share ding", frame: 595, file: "sfx/approval-chime.wav", volume: 0.26 },
  { name: "3 shocks orbital fan", frame: 632, file: "sfx/whoosh.wav", volume: 0.24 },
  { name: "Sept Kevin Warsh node", frame: 714, file: "sfx/sonar-ping.wav", volume: 0.28 },
  { name: "Oct Bond Yield & USD pan", frame: 912, file: "sfx/whip.wav", volume: 0.24 },
  { name: "Nov AI crash plunge", frame: 1090, file: "sfx/riser-impact.wav", volume: 0.34 },
  { name: "38% crash impact", frame: 1282, file: "sfx/sub-drop.wav", volume: 0.38 },
  { name: "1.28L reset stamp", frame: 1440, file: "sfx/stamp-slam.wav", volume: 0.28 },
  { name: "Last night 12:30 tick", frame: 1546, file: "sfx/clock-tick-midnight.wav", volume: 0.32 },
  { name: "FOMC 2 hikes urgent", frame: 1625, file: "sfx/keyboard-ticks.wav", volume: 0.28 },
  { name: "1:00 AM twist ping", frame: 1768, file: "sfx/sonar-ping.wav", volume: 0.3 },
  { name: "Inflation under control highlight", frame: 1864, file: "sfx/marker-swipe.wav", volume: 0.34 },
  { name: "2:45 AM 2% ROCKET!", frame: 1998, file: "sfx/rocket-whoosh.wav", volume: 0.4 },
  { name: "9:00 AM MCX stabilize", frame: 2078, file: "sfx/cash-ding.wav", volume: 0.3 },
  { name: "1.30L chime", frame: 2210, file: "sfx/approval-chime.wav", volume: 0.26 },
  { name: "Why no crash question", frame: 2260, file: "sfx/whoosh.wav", volume: 0.24 },
  { name: "China 25 months vault", frame: 2374, file: "sfx/padlock-clank.wav", volume: 0.32 },
  { name: "India wedding demand shimmer", frame: 2500, file: "sfx/chime-rising.wav", volume: 0.28 },
  { name: "Retailers trapped vs whales", frame: 2618, file: "sfx/switch.wav", volume: 0.26 },
  { name: "Outro follow click", frame: 2835, file: "sfx/mouse-click.wav", volume: 0.3 },
  { name: "Outro final chime", frame: 2841, file: "sfx/ding.wav", volume: 0.26 },
];

// Color-code power Hinglish words (Gold/Numbers vs Crash/Triggers vs Institutions/Actions)
const getCaptionPowerColor = (rawWord: string): string | undefined => {
  const clean = rawWord.replace(/[^\w.,%₹-]/g, "");
  if (
    /^(crash|dhadam|Galat|toot|gira|chetavani|phans|giravat|girega|becha)$/i.test(
      clean,
    )
  ) {
    return "#FF3B30";
  }
  if (
    /^(2%|38%|80|28|30|sona|gold|rocket|uchhal|25vein|shaadi|12|1|3|9|peak)$/i.test(
      clean,
    )
  ) {
    return "#F59E0B";
  }
  if (
    /^(Fed|Kevin|Warsh|yield|dollar|AI|Cheen|follow|share|timeline|twist|kaabu)$/i.test(
      clean,
    )
  ) {
    return "#38BDF8";
  }
  return undefined;
};

export const Video8: React.FC = () => {
  const transitionTiming = linearTiming({
    durationInFrames: TRANSITION_FRAMES,
  });

  // Exact compensation for 4 transitions of 8 frames (32 overlap frames):
  // 476 + 164 + 884 + 763 + 628 - 32 = 2883 frames (95.592s -> 96.10s @ 30fps)
  return (
    <>
      {meta.publicAudio ? (
        <Audio name="Voiceover" src={staticFile(meta.publicAudio)} volume={1} />
      ) : null}

      {/* Moody investigative piano + sub-drone bed across entire timeline reel */}
      <Loop durationInFrames={480}>
        <Audio
          name="Video 8 Timeline Piano BGM"
          src={staticFile("sfx/video8-timeline-piano-bgm.wav")}
          volume={0.2}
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
          name="1. Midnight 12:30 AM Shock & V-Reversal"
          durationInFrames={476}
        >
          <Scene1MidnightShock />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="2. Follow & Gold Trackers Bridge"
          durationInFrames={164}
        >
          <Scene2FollowBridge />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="3. 3-Month Attack Timeline (Sept-Nov)"
          durationInFrames={884}
        >
          <Scene3ThreeMonthAttack />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="4. Last Night Thriller (12:30 -> 1:00 -> 2:45 -> 9:00)"
          durationInFrames={763}
        >
          <Scene4LastNightThriller />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={transitionTiming}
        />

        <TransitionSeries.Sequence
          name="5. China + Wedding Floor & Outro Poll"
          durationInFrames={613}
        >
          <Scene5CentralBankFloorOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Persistent Dedicated Gold Price Timeline Graph Zone (y: 2020..2710px) */}
      <RunningGoldPriceChart />

      {/* Top-Zone Only Word Captions (y: 480..820px) */}
      <WordCaptions
        captions={captions}
        theme="dark"
        top={480}
        fontSize={100}
        maxWidth={1720}
        scaleFactor={2}
        accentColorFn={getCaptionPowerColor}
      />
    </>
  );
};
