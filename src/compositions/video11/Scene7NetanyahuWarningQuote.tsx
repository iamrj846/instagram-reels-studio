import React from "react";
import { AbsoluteFill } from "remotion";
import { TacticalAtmosphere, useCameraShake } from "../video9/Video9Visuals";
import {
  EditorialCrimsonBackdrop,
  EditorialPaperQuoteCard,
  FramedPoliticianVideo,
} from "./Video11Visuals";

export const Scene7NetanyahuWarningQuote: React.FC = () => {
  const shake = useCameraShake(14, 5, 12);

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.rot}deg)`,
      }}
    >
      {/* Signature Video-40191 blurred Knesset hall + Cream Editorial Paper Quote Card */}
      <EditorialCrimsonBackdrop
        src="images/video11/plates/parliament_noir.jpg"
        opacity={0.48}
        redWash={0.32}
      />

      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 980,
          bottom: 1200,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Framed live Netanyahu speech feed above quote card */}
        <FramedPoliticianVideo
          src="videos/video-11/clips/netanyahu_podium.mp4"
          tag="KNESSET PODIUM • BEFORE VOTE"
          title="BENJAMIN NETANYAHU"
          subtitle="FINAL FLOOR WARNING"
          width={1760}
          height={740}
          startFrom={20}
        />

        {/* Iconic cream paper news quote card with crimson sweep */}
        <EditorialPaperQuoteCard
          source="BENJAMIN NETANYAHU • KNESSET"
          dateLabel="BEFORE THE VOTE"
          quotePrefix="This new government wouldn't "
          quoteHighlight="survive a week"
          quoteSuffix=" relying on Arab parties."
        />
      </div>

      <TacticalAtmosphere alarmPulse={0.28} />
    </AbsoluteFill>
  );
};
