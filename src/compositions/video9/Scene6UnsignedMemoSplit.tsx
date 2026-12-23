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
import { AlertTriangle, PenTool, Scale } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  EditorialStampBanner,
  TacticalAtmosphere,
  V9_BLACK,
  V9_PAPER,
  V9_RED,
  V9_RED_BRIGHT,
  V9_RED_DARK,
  useCameraShake,
} from "./Video9Visuals";

/**
 * Scene 6 (1950 -> 2308f):
 * - 0..118f: Dossier Texture + Oversized Signature Box with hovering Pen + "NOT SIGNED" & "DRAFT" Slams
 * - 118..358f: "Two readings." Contrast Duel Cards ("SIGN IMMEDIATELY" vs "POLITICAL LEVERAGE")
 */
export const Scene6UnsignedMemoSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bSplit = 118;
  const phase = frame < bSplit ? 0 : 1;

  const notSignedSpring = spring({
    frame: frame - 18,
    fps,
    config: SPRING_BOUNCY,
  });
  const draftSpring = spring({
    frame: frame - 42,
    fps,
    config: SPRING_BOUNCY,
  });

  const card1Spring = spring({
    frame: frame - bSplit,
    fps,
    config: SPRING_SNAPPY,
  });
  const card2Spring = spring({
    frame: frame - (bSplit + 112),
    fps,
    config: SPRING_SNAPPY,
  });

  const penHoverY = Math.sin(frame * 0.25) * 14;
  const shakeSign = useCameraShake(18, 6, 18);
  const shakeDraft = useCameraShake(42, 5, 14);
  const sx = shakeSign.x + shakeDraft.x;
  const sy = shakeSign.y + shakeDraft.y;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${V9_RED} 0%, ${V9_RED_DARK} 100%)`,
        overflow: "hidden",
        transform: `translate(${sx}px, ${sy}px)`,
      }}
    >
      <Img
        src={staticFile("images/video9/pentagon_dossier.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.16,
          mixBlendMode: "multiply",
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.58) 0%, rgba(7,7,9,0.0) 28%, rgba(7,7,9,0.34) 100%)",
          pointerEvents: "none",
        }}
      />

      {phase === 0 && (
        <AbsoluteFill
          style={{
            paddingTop: 1000,
            paddingBottom: 920,
            paddingLeft: 140,
            paddingRight: 140,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 56,
          }}
        >
          {/* Enlarged Blank Signature Sheet */}
          <div
            style={{
              width: "100%",
              padding: "84px 72px",
              borderRadius: 28,
              background: V9_PAPER,
              border: "6px solid #09090B",
              position: "relative",
              boxShadow: "0 36px 110px rgba(0,0,0,0.65)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 96,
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 44,
                  fontWeight: 900,
                  color: "#71717A",
                  letterSpacing: 3,
                }}
              >
                AUTHORIZATION LINE
              </span>
              <div
                style={{
                  transform: `translateY(${penHoverY}px) rotate(-18deg)`,
                  color: "#09090B",
                }}
              >
                <PenTool size={72} color="#09090B" strokeWidth={2.5} />
              </div>
            </div>

            <div style={{ height: 6, background: "#09090B", width: "100%" }} />
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 42,
                fontWeight: 900,
                color: "#3F3F46",
                letterSpacing: 3,
                marginTop: 22,
              }}
            >
              SECRETARY OF DEFENSE • PENDING
            </div>

            {frame >= 18 && (
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "52%",
                  transform: "translate(-50%, -50%)",
                }}
              >
                <EditorialStampBanner
                  text="NOT SIGNED"
                  variant="white"
                  tiltDeg={-3.5}
                  fontSize={106}
                  scale={interpolate(notSignedSpring, [0, 1], [1.24, 1])}
                />
              </div>
            )}
          </div>

          {frame >= 42 && (
            <EditorialStampBanner
              text="UNSIGNED DRAFT"
              variant="white"
              tiltDeg={-2.0}
              fontSize={92}
              scale={interpolate(draftSpring, [0, 1], [1.2, 1])}
            />
          )}
        </AbsoluteFill>
      )}

      {phase === 1 && (
        <AbsoluteFill
          style={{
            paddingTop: 980,
            paddingBottom: 920,
            paddingLeft: 140,
            paddingRight: 140,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "stretch",
            gap: 44,
          }}
        >
          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 118,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: -3,
              lineHeight: 0.98,
              textAlign: "left",
              textShadow: "0 14px 40px rgba(0,0,0,0.5)",
            }}
          >
            WASHINGTON SPLIT.
          </div>

          {/* Card 1: Sign Right Away */}
          <div
            style={{
              padding: "50px 58px",
              borderRadius: 28,
              background: V9_BLACK,
              border: "4px solid #FFFFFF",
              boxShadow: "0 28px 90px rgba(0,0,0,0.75)",
              transform: `translateY(${interpolate(card1Spring, [0, 1], [90, 0])}px)`,
              opacity: interpolate(card1Spring, [0, 0.3], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                fontFamily: MONO_FONT,
                fontSize: 42,
                fontWeight: 900,
                color: V9_RED_BRIGHT,
                letterSpacing: 3,
                marginBottom: 18,
              }}
            >
              <AlertTriangle size={46} color={V9_RED_BRIGHT} strokeWidth={2.8} />
              PENTAGON OFFICIAL WARNS
            </div>
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 74,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 1.14,
              }}
            >
              Hegseth will sign it the moment funding lapses
            </div>
          </div>

          {/* Card 2: Political Leverage */}
          {frame >= bSplit + 112 && (
            <div
              style={{
                padding: "50px 58px",
                borderRadius: 28,
                background: "#121216",
                border: "4px solid rgba(255,255,255,0.45)",
                boxShadow: "0 28px 90px rgba(0,0,0,0.75)",
                transform: `translateY(${interpolate(card2Spring, [0, 1], [90, 0])}px)`,
                opacity: interpolate(card2Spring, [0, 0.3], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  fontFamily: MONO_FONT,
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#E2E8F0",
                  letterSpacing: 3,
                  marginBottom: 18,
                }}
              >
                <Scale size={46} color="#E2E8F0" strokeWidth={2.5} />
                COUNTER VIEW • LEVERAGE
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 74,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.14,
                }}
              >
                Similar drafts used as political leverage before
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      <TacticalAtmosphere />
    </AbsoluteFill>
  );
};
