import React from "react";
import { Lock, ShieldCheck, Snowflake } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AnimatedCursor,
  LightExplainerScene,
  MicroStatCard,
  NewsClipping,
  SPRING_BOUNCY,
  Zone3Dock,
  useCountUp,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { GoldBarSvg } from "./GoldBullionIcon";

/**
 * Scene 6 (73.40s - 94.86s / frames 2202 - 2846, total 644f):
 *   Beat 1 (0 - 52f): 3 Clear Reasons + Thinking StickFigure
 *   Beat 2 (52 - 190f): $40.7T+ US Debt + Fiscal Desk News Clipping & Shocked Figure
 *   Beat 3 (190 - 252f): Dollar Trust Gauge + Shaken Confidence & Thinking Figure
 *   Beat 4 (252 - 346f): Geopolitical Radar + Risk Strip & Shield Figure
 *   Beat 5 (346 - 480f): Paper Bonds FREEZE Click + Sanctions Alert & Panic Figure
 *   Beat 6 (480 - 644f): Physical Gold Shield + Untouchable Custody & ThumbsUp Figure
 */
export const Scene6Reasons1And2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const debtValue = useCountUp(40.7, 56, 36);

  const beat =
    frame < 52
      ? 1
      : frame < 190
        ? 2
        : frame < 252
          ? 3
          : frame < 346
            ? 4
            : frame < 480
              ? 5
              : 6;

  const needleDeg = interpolate(frame, [194, 244], [35, -62], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const radarAngle = ((frame - 252) * 5.5) % 360;

  const freezeClickFrame = 445;
  const isFrozen = frame >= freezeClickFrame;

  const shieldPop = spring({
    frame: frame - 484,
    fps,
    config: SPRING_BOUNCY,
  });

  const zone3Node =
    beat === 1 ? (
      <Zone3Dock mood="think" companionSide="left" delayFrames={4}>
        <MicroStatCard
          eyebrow="DEEP DIVE"
          pill="3 REASONS"
          pillColor="#111111"
          title="Why China Prefers Gold Over Bonds"
          detail="Debt, sanctions risk & reserve imbalance"
        />
      </Zone3Dock>
    ) : beat === 2 ? (
      <Zone3Dock mood="shocked" companionSide="right" delayFrames={56}>
        <NewsClipping
          compact
          masthead="MACRO FISCAL DESK"
          dateTag="US DEBT"
          badgeLabel="ALERT"
          badgeColor={COLORS.red}
          headlinePrefix="US national debt crosses "
          highlightedPhrase="$40.7 trillion mark"
          delayFrames={56}
          highlightDelayFrames={100}
        />
      </Zone3Dock>
    ) : beat === 3 ? (
      <Zone3Dock mood="think" companionSide="left" delayFrames={192}>
        <MicroStatCard
          eyebrow="DOLLAR OUTLOOK"
          pill="SHAKEN"
          pillColor={COLORS.red}
          title="Confidence Under Pressure"
          detail="Rising US debt weighs on dollar trust"
          sparklinePath="M6 12 L42 20 L78 32 L112 46"
          sparklineColor={COLORS.red}
        />
      </Zone3Dock>
    ) : beat === 4 ? (
      <Zone3Dock mood="shield" companionSide="right" delayFrames={254}>
        <MicroStatCard
          eyebrow="REASON 02 / 03"
          pill="GEO RISK"
          pillColor={COLORS.red}
          title="Sanctions & Freeze Exposure"
          detail="Cross-border assets carry political risk"
        />
      </Zone3Dock>
    ) : beat === 5 ? (
      <Zone3Dock mood="panic" companionSide="left" delayFrames={348}>
        <MicroStatCard
          eyebrow="DIGITAL / PAPER ASSETS"
          pill={isFrozen ? "FROZEN" : "AT RISK"}
          pillColor={isFrozen ? COLORS.blue : COLORS.red}
          title={isFrozen ? "Blocked With One Click" : "Remote Freeze Vulnerability"}
          detail="Foreign bonds can be locked anytime"
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock mood="thumbsUp" companionSide="right" delayFrames={484}>
        <MicroStatCard
          eyebrow="SOVEREIGN CUSTODY"
          pill="SAFE"
          pillColor={COLORS.green}
          title="Zero Counterparty Risk"
          detail="Gold inside your borders can't be touched"
        />
      </Zone3Dock>
    );

  return (
    <LightExplainerScene zone3={zone3Node}>
      {/* BEAT 1 */}
      {beat === 1 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 60,
              fontWeight: 800,
              color: COLORS.lightTextPrimary,
              letterSpacing: "-0.03em",
            }}
          >
            3 Clear Reasons
          </div>
          <div style={{ display: "flex", gap: 22 }}>
            {[
              { num: "01", label: "US DEBT" },
              { num: "02", label: "GEO RISK" },
              { num: "03", label: "RESERVES" },
            ].map((item, idx) => {
              const pop = spring({
                frame: frame - idx * 8,
                fps,
                config: SPRING_BOUNCY,
              });
              return (
                <div
                  key={item.num}
                  style={{
                    width: 240,
                    height: 220,
                    borderRadius: 34,
                    backgroundColor: idx === 0 ? "#111111" : "#FFFFFF",
                    border: "3px solid #111111",
                    color: idx === 0 ? COLORS.gold : "#111111",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    scale: String(pop),
                  }}
                >
                  <span
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 78,
                      fontWeight: 800,
                      lineHeight: 1,
                    }}
                  >
                    {item.num}
                  </span>
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 19,
                      fontWeight: 800,
                      color: idx === 0 ? "#EAE6DA" : COLORS.lightTextSecondary,
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* BEAT 2: $40.7T+ Debt */}
      {beat === 2 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: "#111111",
              color: "#FFFFFF",
              fontFamily: MONO_FONT,
              fontSize: 21,
              fontWeight: 800,
            }}
          >
            REASON 01 / 03 • US DEBT
          </div>

          <div
            style={{
              fontFamily: JAKARTA_FONT,
              fontSize: 152,
              fontWeight: 800,
              color: COLORS.red,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
            }}
          >
            ${debtValue.toFixed(1)}T+
          </div>

          <div
            style={{
              width: "100%",
              height: 30,
              borderRadius: 999,
              backgroundColor: "#E4DFD3",
              overflow: "hidden",
              padding: 4,
            }}
          >
            <div
              style={{
                width: "92%",
                height: "100%",
                borderRadius: 999,
                background: "linear-gradient(90deg, #F59E0B 0%, #D92D20 100%)",
              }}
            />
          </div>

          <div
            style={{
              fontFamily: MONO_FONT,
              fontSize: 22,
              fontWeight: 800,
              color: COLORS.lightTextSecondary,
            }}
          >
            TOTAL US NATIONAL DEBT
          </div>
        </div>
      ) : null}

      {/* BEAT 3: Dollar Confidence Gauge */}
      {beat === 3 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          <div
            style={{
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: "#111111",
              color: "#FFFFFF",
              fontFamily: MONO_FONT,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            TRUST IN US DOLLAR
          </div>

          <svg width="600" height="340" viewBox="0 0 600 340" fill="none">
            <path
              d="M68 285 A232 232 0 0 1 185 88"
              stroke={COLORS.red}
              strokeWidth="38"
              strokeLinecap="round"
            />
            <path
              d="M204 78 A232 232 0 0 1 396 78"
              stroke={COLORS.gold}
              strokeWidth="38"
              strokeLinecap="round"
            />
            <path
              d="M415 88 A232 232 0 0 1 532 285"
              stroke={COLORS.green}
              strokeWidth="38"
              strokeLinecap="round"
            />
            <g transform={`translate(300, 285) rotate(${needleDeg})`}>
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-185"
                stroke="#111111"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <circle cx="0" cy="0" r="22" fill="#111111" />
            </g>
            <text
              x="68"
              y="330"
              fill={COLORS.red}
              fontFamily={MONO_FONT}
              fontSize="22"
              fontWeight="800"
              textAnchor="middle"
            >
              SHAKEN
            </text>
            <text
              x="532"
              y="330"
              fill={COLORS.green}
              fontFamily={MONO_FONT}
              fontSize="22"
              fontWeight="800"
              textAnchor="middle"
            >
              STRONG
            </text>
          </svg>
        </div>
      ) : null}

      {/* BEAT 4: Geopolitical Radar */}
      {beat === 4 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: COLORS.red,
              color: "#FFFFFF",
              fontFamily: MONO_FONT,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            REASON 02 / 03 • GEOPOLITICAL RISK
          </div>

          <svg width="390" height="390" viewBox="0 0 390 390" fill="none">
            <circle cx="195" cy="195" r="176" fill="#FFFFFF" stroke="#D8D2C5" strokeWidth="3" />
            <circle cx="195" cy="195" r="120" stroke="#D8D2C5" strokeWidth="2.5" />
            <circle cx="195" cy="195" r="65" stroke="#D8D2C5" strokeWidth="2.5" />
            <line x1="19" y1="195" x2="371" y2="195" stroke="#E2DDD2" strokeWidth="2.5" />
            <line x1="195" y1="19" x2="195" y2="371" stroke="#E2DDD2" strokeWidth="2.5" />
            <g transform={`translate(195,195) rotate(${radarAngle})`}>
              <path
                d="M0 0 L0 -170 A170 170 0 0 1 115 -125 Z"
                fill="rgba(217, 45, 32, 0.24)"
              />
              <line x1="0" y1="0" x2="0" y2="-170" stroke={COLORS.red} strokeWidth="5" />
            </g>
            <circle cx="264" cy="126" r="12" fill={COLORS.red} />
            <circle cx="126" cy="245" r="10" fill={COLORS.amber} />
          </svg>
        </div>
      ) : null}

      {/* BEAT 5: FREEZE Button */}
      {beat === 5 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            position: "relative",
          }}
        >
          <div
            style={{
              width: "100%",
              padding: "22px 28px",
              borderRadius: 22,
              backgroundColor: isFrozen ? "#EAF3FF" : "#FFFFFF",
              border: `2px solid ${isFrozen ? COLORS.blue : COLORS.lightBorder}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 18,
                  fontWeight: 800,
                  color: isFrozen ? COLORS.blue : COLORS.lightTextSecondary,
                }}
              >
                PAPER DOLLAR &amp; FOREIGN BONDS
              </div>
              <div
                style={{
                  fontFamily: JAKARTA_FONT,
                  fontSize: 36,
                  fontWeight: 800,
                  color: COLORS.lightTextPrimary,
                  marginTop: 4,
                }}
              >
                {isFrozen ? "Remote Assets Locked" : "Held Offshore"}
              </div>
            </div>
            <span
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 54,
                fontWeight: 800,
                color: isFrozen ? COLORS.blue : COLORS.green,
              }}
            >
              $
            </span>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 18,
              padding: "32px 72px",
              borderRadius: 32,
              backgroundColor: isFrozen ? COLORS.blue : COLORS.red,
              color: "#FFFFFF",
              fontFamily: JAKARTA_FONT,
              fontSize: 56,
              fontWeight: 800,
              boxShadow: isFrozen
                ? "0 22px 54px rgba(0, 122, 255, 0.35)"
                : "0 22px 54px rgba(217, 45, 32, 0.35)",
            }}
          >
            {isFrozen ? <Snowflake size={54} /> : <Lock size={54} />}
            {isFrozen ? "FROZEN!" : "FREEZE"}
          </div>

          <AnimatedCursor
            fromX={220}
            fromY={360}
            toX={520}
            toY={220}
            moveStartFrame={408}
            moveDurationFrames={30}
            clickFrame={freezeClickFrame}
          />
        </div>
      ) : null}

      {/* BEAT 6: Physical Gold Shield */}
      {beat === 6 ? (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
            scale: String(interpolate(shieldPop, [0, 1], [0.85, 1])),
          }}
        >
          <div style={{ position: "relative", width: 340, height: 340 }}>
            <svg width="340" height="340" viewBox="0 0 380 380" fill="none">
              <path
                d="M190 22 L338 82 V190 C338 280 274 334 190 364 C106 334 42 280 42 190 V82 L190 22 Z"
                fill="rgba(34, 169, 71, 0.14)"
                stroke={COLORS.green}
                strokeWidth="10"
                strokeLinejoin="round"
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <GoldBarSvg width={190} height={100} />
            </div>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              fontFamily: JAKARTA_FONT,
              fontSize: 48,
              fontWeight: 800,
              color: COLORS.lightTextPrimary,
            }}
          >
            <ShieldCheck size={44} color={COLORS.green} />
            Physical Gold at Home
          </div>
        </div>
      ) : null}
    </LightExplainerScene>
  );
};
