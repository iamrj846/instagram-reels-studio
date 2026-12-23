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
import { Shield, User } from "lucide-react";
import { SPRING_BOUNCY, SPRING_SNAPPY } from "../../components/Motion";
import { JAKARTA_FONT, MONO_FONT } from "../../theme";
import {
  EditorialStampBanner,
  EuropeTacticalMap,
  TacticalAtmosphere,
  V9_BLACK,
  V9_RED,
  V9_RED_BRIGHT,
  useCameraShake,
} from "./Video9Visuals";

/**
 * Scene 4 (1080 -> 1558f):
 * - Dual-layer AI NATO Midnight Airbase Tarmac (`nato_airbase_night.jpg`) + 2.5D Europe Withdrawal Map & Jets
 * - Escalates from EUCOM Order -> Giant ~80,000 Odometer + 40-Unit Evacuation Grid + Ramstein/Vicenza -> NEARLY ALL OUT OF NATO
 */
export const Scene4TroopWithdrawal80K: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const withdrawStart = 20;
  const counterStart = 148;
  const nearlyAllStart = 365;

  const withdrawProg = interpolate(
    frame,
    [withdrawStart, withdrawStart + 140],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const troopsCount = Math.round(
    interpolate(frame, [counterStart, counterStart + 50], [52000, 80000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // 40 human icons (each = 2,000 troops) draining across Europe during 160..360
  const evacuatedIcons = Math.floor(
    interpolate(frame, [168, 355], [0, 38], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const showCounter = frame >= counterStart && frame < nearlyAllStart;
  const showNearlyAll = frame >= nearlyAllStart;

  const bannerSpring = spring({
    frame: frame - nearlyAllStart,
    fps,
    config: SPRING_BOUNCY,
  });
  const counterPop = spring({
    frame: frame - counterStart,
    fps,
    config: SPRING_SNAPPY,
  });
  const shakeAll = useCameraShake(nearlyAllStart, 7, 20);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: V9_BLACK,
        overflow: "hidden",
        transform: `translate(${shakeAll.x}px, ${shakeAll.y}px)`,
      }}
    >
      {/* Dramatic Rain-Slicked NATO Cargo Jets Backdrop */}
      <Img
        src={staticFile("images/video9/nato_airbase_night.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.44,
          transform: `scale(${interpolate(frame, [0, 478], [1.02, 1.14])})`,
        }}
      />

      {/* 2.5D Europe Withdrawal Map + Flying Jet Icons */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 560,
          transform: `scale(${interpolate(frame, [0, 478], [1.0, 1.08])})`,
          opacity: showNearlyAll ? 0.65 : 0.92,
        }}
      >
        <EuropeTacticalMap
          mode="withdrawal"
          showBasePins
          showWithdrawArcs={withdrawProg}
          tiltXDeg={18}
        />
      </div>

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.0) 26%, rgba(7,7,9,0.0) 56%, rgba(7,7,9,0.95) 84%)",
          pointerEvents: "none",
        }}
      />

      {/* Lower Center Readout Zone */}
      <div
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          bottom: 920,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
        }}
      >
        {!showCounter && !showNearlyAll && (
          <div
            style={{
              width: "100%",
              padding: "36px 54px",
              background: "rgba(9, 9, 11, 0.92)",
              border: `4px solid ${V9_RED}`,
              borderRadius: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 24px 80px rgba(0,0,0,0.9)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <Shield size={68} color={V9_RED_BRIGHT} strokeWidth={2.5} />
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 38,
                    fontWeight: 900,
                    color: V9_RED_BRIGHT,
                    letterSpacing: 3,
                  }}
                >
                  STEP 02 • EVACUATION ORDER
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 66,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  U.S. EUROPEAN COMMAND
                </div>
              </div>
            </div>
          </div>
        )}

        {showCounter && (
          <div
            style={{
              width: "100%",
              padding: "42px 54px",
              background: "rgba(9, 9, 11, 0.92)",
              border: `4px solid ${V9_RED}`,
              borderRadius: 28,
              boxShadow: "0 28px 90px rgba(0,0,0,0.92)",
              transform: `scale(${interpolate(counterPop, [0, 1], [0.92, 1])})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                fontFamily: JAKARTA_FONT,
                fontSize: 204,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 0.9,
                fontVariantNumeric: "tabular-nums",
                letterSpacing: -5,
                textShadow: `0 12px 48px rgba(220, 20, 36, 0.5)`,
              }}
            >
              ~{troopsCount.toLocaleString("en-US")}
            </div>

            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 44,
                fontWeight: 900,
                color: V9_RED_BRIGHT,
                letterSpacing: 4,
              }}
            >
              U.S. TROOPS ACROSS EUROPE
            </div>

            {/* 10x4 Troop Unit Evacuation Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(10, 1fr)",
                gap: 14,
                width: "100%",
                paddingTop: 12,
              }}
            >
              {Array.from({ length: 40 }, (_, idx) => {
                const pulled = idx < evacuatedIcons;
                return (
                  <div
                    key={idx}
                    style={{
                      height: 64,
                      borderRadius: 10,
                      background: pulled ? "rgba(255,255,255,0.08)" : V9_RED,
                      border: `2px solid ${pulled ? "rgba(255,255,255,0.22)" : "#FFFFFF"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <User
                      size={36}
                      color={pulled ? "rgba(255,255,255,0.25)" : "#FFFFFF"}
                      strokeWidth={2.5}
                    />
                  </div>
                );
              })}
            </div>

            {/* Base Pills */}
            <div
              style={{
                display: "flex",
                gap: 22,
                width: "100%",
                justifyContent: "center",
                marginTop: 8,
              }}
            >
              {[
                { name: "RAMSTEIN • GERMANY", show: frame >= 210 },
                { name: "VICENZA • ITALY", show: frame >= 250 },
              ].map(
                (b) =>
                  b.show && (
                    <div
                      key={b.name}
                      style={{
                        padding: "14px 32px",
                        background: "#18181B",
                        border: "3px solid #FFFFFF",
                        borderRadius: 12,
                        fontFamily: MONO_FONT,
                        fontSize: 38,
                        fontWeight: 900,
                        color: "#FFFFFF",
                        letterSpacing: 2,
                      }}
                    >
                      {b.name}
                    </div>
                  ),
              )}
            </div>
          </div>
        )}

        {showNearlyAll && (
          <EditorialStampBanner
            text="NEARLY EVERY TROOP?"
            subtext="OUT OF NATO • SOURCE: THE HILL"
            variant="crimson"
            tiltDeg={-2.5}
            fontSize={96}
            scale={interpolate(bannerSpring, [0, 1], [1.2, 1])}
          />
        )}
      </div>

      <TacticalAtmosphere alarmPulse={showNearlyAll ? 0.72 : 0} />
    </AbsoluteFill>
  );
};
