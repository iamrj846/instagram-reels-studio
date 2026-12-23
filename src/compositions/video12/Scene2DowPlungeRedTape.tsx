import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SPRING_BOUNCY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import { TacticalAtmosphere, useCameraShake } from "../video9/Video9Visuals";
import {
  AnimatedCandlestickCrash,
  DynamicBackdropStage,
  FramedClipCard,
  V12_RED,
} from "./Video12Visuals";

export const Scene2DowPlungeRedTape: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Micro-beat A (0..138f): Full NYSE Trading Floor photo + Live Candlestick Plunge + DOW -1,587 PTS
  // Micro-beat B (138..340f): Manhattan Skyline clip + Nasdaq Times Square photo + S&P 500 (-3%) & NASDAQ (-3%) square cards
  const isIndices = frame >= 136;
  const shake = useCameraShake(16, 6, 18);
  const idxShake = useCameraShake(144, 6, 16);

  const dowNum = Math.round(
    interpolate(frame, [10, 62], [0, 1587], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const cardPop = spring({ frame: Math.max(0, frame - 140), fps, config: SPRING_BOUNCY });

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${shake.x + idxShake.x}px, ${shake.y + idxShake.y}px, 0) rotate(${shake.rot + idxShake.rot}deg)`,
      }}
    >
      <DynamicBackdropStage
        src={
          isIndices
            ? "images/video12/plates/nasdaq_times_square.jpg"
            : "images/video12/plates/nyse_floor.jpg"
        }
        opacity={0.46}
        redWash={0.34}
      />

      {!isIndices ? (
        <div
          style={{
            position: "absolute",
            left: 130,
            right: 130,
            top: 900,
            bottom: 880,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Large square/tall NYSE trading floor photo highlight */}
          <div
            style={{
              width: 1840,
              height: 1120,
              borderRadius: 30,
              overflow: "hidden",
              border: "4px solid rgba(255,255,255,0.88)",
              position: "relative",
              boxShadow: "0 36px 95px rgba(0,0,0,0.88)",
            }}
          >
            <Img
              src={staticFile("images/video12/plates/nyse_floor.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${interpolate(frame, [0, 136], [1.0, 1.09])})`,
                filter: "contrast(1.16) saturate(0.85)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(7,7,9,0.92) 100%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 44,
                bottom: 34,
                right: 44,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#FECDD3",
                    letterSpacing: 2.5,
                  }}
                >
                  DOW JONES INDUSTRIALS
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 168,
                    fontWeight: 900,
                    lineHeight: 0.9,
                    color: "#FFFFFF",
                  }}
                >
                  -{dowNum.toLocaleString()} <span style={{ fontSize: 78, color: V12_RED }}>PTS</span>
                </div>
              </div>
              <div
                style={{
                  padding: "18px 38px",
                  background: V12_RED,
                  border: "4px solid #FFFFFF",
                  borderRadius: 16,
                  fontFamily: MONO_FONT,
                  fontSize: 44,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                NYSE FLOOR
              </div>
            </div>
          </div>

          <AnimatedCandlestickCrash
            width={1840}
            height={820}
            headline="WIDE-SCALE PLUNGE"
            subtext="INTRADAY RED TAPE WATERFALL"
          />
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            left: 130,
            right: 130,
            top: 900,
            bottom: 880,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Real Manhattan skyscraper clip */}
          <FramedClipCard
            src="videos/video-12/clips/nyc_manhattan.mp4"
            tag="NEW YORK MARKETS"
            caption="EVERY MAJOR STOCK DRAGGED INTO THE RED"
            width={1840}
            height={980}
          />

          {/* Large crisp square index cards S&P 500 (-3%) and NASDAQ (-3%) */}
          <div
            style={{
              width: 1840,
              height: 980,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 40,
              opacity: cardPop,
              transform: `scale(${interpolate(cardPop, [0, 1], [0.92, 1])})`,
            }}
          >
            <div
              style={{
                padding: "58px 48px",
                background: V12_RED,
                border: "5px solid #FFFFFF",
                borderRadius: 32,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 34px 90px rgba(220,20,36,0.5)",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 46,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: 3,
                }}
              >
                US BENCHMARK
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 102,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                S&P 500
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 220,
                  fontWeight: 900,
                  lineHeight: 0.88,
                  color: "#FFFFFF",
                }}
              >
                -3%
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#FFE4E6",
                }}
              >
                TUMBLED ON CLOSE
              </div>
            </div>

            <div
              style={{
                padding: "58px 48px",
                background: "rgba(9, 9, 13, 0.95)",
                border: `5px solid ${V12_RED}`,
                borderRadius: 32,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 34px 90px rgba(0,0,0,0.88)",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 46,
                  fontWeight: 900,
                  color: "#FECDD3",
                  letterSpacing: 3,
                }}
              >
                TECH COMPOSITE
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 102,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                NASDAQ
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 220,
                  fontWeight: 900,
                  lineHeight: 0.88,
                  color: V12_RED,
                }}
              >
                -3%
              </div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "rgba(255,255,255,0.78)",
                }}
              >
                BROAD SEA OF RED
              </div>
            </div>
          </div>
        </div>
      )}

      <TacticalAtmosphere alarmPulse={0.32} />
    </AbsoluteFill>
  );
};
