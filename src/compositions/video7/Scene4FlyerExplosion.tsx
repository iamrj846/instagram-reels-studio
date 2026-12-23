import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ArticleScreenshot } from "../../components/ArticleScreenshot";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { SPRING_BOUNCY } from "../../components/Motion";
import {
  IndiaFlightArcMap,
  Video7AmbientParticles,
  Video7PhotoBackdrop,
} from "./Video7Visuals";

const StackedCubeColumn: React.FC<{
  readonly cubeCount: number;
  readonly visibleCubes: number;
  readonly colorTop: string;
  readonly colorFront: string;
  readonly colorSide: string;
  readonly yearLabel: string;
  readonly statLabel: string;
  readonly statColor: string;
  readonly badge?: string;
}> = ({
  cubeCount,
  visibleCubes,
  colorTop,
  colorFront,
  colorSide,
  yearLabel,
  statLabel,
  statColor,
  badge,
}) => {
  const cubes = Array.from({ length: cubeCount }, (_, idx) => idx);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 14,
      }}
    >
      {badge ? (
        <div
          style={{
            padding: "12px 34px",
            borderRadius: 999,
            backgroundColor: "rgba(245, 158, 11, 0.24)",
            border: "3px solid #F59E0B",
            fontFamily: MONO_FONT,
            fontSize: 48,
            fontWeight: 800,
            color: "#FBBF24",
          }}
        >
          {badge}
        </div>
      ) : null}

      <span
        style={{
          fontFamily: JAKARTA_FONT,
          fontSize: 108,
          fontWeight: 800,
          color: statColor,
          lineHeight: 1.0,
          textShadow: "0 12px 34px rgba(0,0,0,0.95)",
        }}
      >
        {statLabel}
      </span>

      <div
        style={{
          display: "flex",
          flexDirection: "column-reverse",
          gap: 10,
          paddingTop: 10,
        }}
      >
        {cubes.map((idx) => {
          const shown = idx < visibleCubes;
          return (
            <div
              key={idx}
              style={{
                width: 280,
                height: 62,
                borderRadius: 16,
                background: `linear-gradient(135deg, ${colorTop} 0%, ${colorFront} 55%, ${colorSide} 100%)`,
                border: "2px solid rgba(255,255,255,0.32)",
                boxShadow: shown ? `0 10px 26px ${colorFront}44` : "none",
                opacity: shown ? 1 : 0,
                transform: `scale(${shown ? 1 : 0.7})`,
              }}
            />
          );
        })}
      </div>

      <span
        style={{
          fontFamily: MONO_FONT,
          fontSize: 48,
          fontWeight: 800,
          color: "#FFFFFF",
          marginTop: 6,
        }}
      >
        {yearLabel}
      </span>
    </div>
  );
};

/**
 * Scene 4 (1084 -> 1890f): Large Center-Zone India Map (NO toy plane) + Fast-Pop Bars + Editorial Clipping.
 * - Phase 1 (0..176f): Giant Center-Zone `IndiaFlightArcMap` (`1660x1480`) with live moving route packets
 * - Phase 2 (176..595f): `ArticleScreenshot` (AAI/DGCA surge) + Centered `13.5 Cr` vs `24.6 Cr` Cubes & `42 CRORE`
 * - Phase 3 (595..806f): Crowded Lounge photo + Center-Zone `SHOPPING ₹0 | BUFFET FULL` & `30+ MIN LINE` dial
 */
export const Scene4FlyerExplosion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cubes2015Start = 176;
  const cubes2026Start = 299;
  const footfallStart = 468;
  const queueCutStart = 595;

  const isMapOnly = frame < cubes2015Start;
  const isBars = frame >= cubes2015Start && frame < queueCutStart;
  const isQueue = frame >= queueCutStart;

  const mapProgress = interpolate(frame, [0, 75], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mapOverload = interpolate(frame, [110, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fast snappy cube entrances (<= 16 frames!)
  const cubes2015Count = Math.round(
    interpolate(frame, [cubes2015Start, cubes2015Start + 18], [1, 4], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const cubes2026Count = Math.round(
    interpolate(frame, [cubes2026Start, cubes2026Start + 22], [1, 8], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const footfallEnter = spring({
    frame: frame - footfallStart,
    fps,
    config: SPRING_BOUNCY,
  });

  const clockHandDeg = interpolate(
    frame,
    [queueCutStart + 40, queueCutStart + 145],
    [0, 180],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const displayMins = Math.round(
    interpolate(
      frame,
      [queueCutStart + 40, queueCutStart + 145],
      [5, 30],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    ),
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.pureBlack, overflow: "hidden" }}>
      {/* PHASE 1 (0..176f): Giant Center-Zone Interactive India Flight Map (ZERO toy plane!) */}
      {isMapOnly ? (
        <AbsoluteFill>
          <Video7PhotoBackdrop
            assetPath="images/video7/s3-01-airport-runway-night.jpg"
            opacity={0.44}
            startScale={1.0}
            endScale={1.06}
            durationFrames={190}
          />
          <Video7AmbientParticles color="#38BDF8" count={20} />

          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingTop: 940,
              paddingBottom: 1080,
              paddingLeft: 220,
              paddingRight: 220,
            }}
          >
            <IndiaFlightArcMap
              width={1660}
              height={1480}
              progress={mapProgress}
              overload={mapOverload}
            />
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}

      {/* PHASE 2 (176..595f): News Clipping + Center-Zone 3D Cubes (`13.5 Cr -> 24.6 Cr -> 42 Cr`) */}
      {isBars ? (
        <AbsoluteFill>
          <Video7PhotoBackdrop
            assetPath="images/video7/s3-01-airport-runway-night.jpg"
            opacity={0.44}
            startScale={1.03}
            endScale={1.08}
            durationFrames={430}
          />
          <Video7AmbientParticles color="#F59E0B" count={18} />

          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingTop: 960,
              paddingBottom: 1080,
              paddingLeft: 220,
              paddingRight: 220,
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 44,
              }}
            >
              {/* Large Mobile News Clipping (`focusMode`) */}
              <ArticleScreenshot
                outletName="ECONOMIC TIMES · AVIATION"
                outletInitials="ET"
                outletColor="#06B6D4"
                dateLabel="AAI / DGCA FY26"
                headlinePrefix="Domestic air flyers surge "
                highlightedPhrase="2X to 24.6 Cr;"
                headlineSuffix=" 42 Cr airport footfall"
                leadSnippet="Overcrowding hits major VIP lounges nationwide."
                highlightColor="rgba(6, 182, 212, 0.34)"
                focusMode
                instant
                scaleFactor={2}
              />

              {/* Centered Histogram Bars right inside Center Zone */}
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-evenly",
                }}
              >
                <StackedCubeColumn
                  cubeCount={4}
                  visibleCubes={cubes2015Count}
                  colorTop="#38BDF8"
                  colorFront="#06B6D4"
                  colorSide="#0E7490"
                  yearLabel="2015 FLYERS"
                  statLabel="13.5 Cr"
                  statColor="#38BDF8"
                />

                <StackedCubeColumn
                  cubeCount={8}
                  visibleCubes={cubes2026Count}
                  colorTop="#FDE68A"
                  colorFront="#F59E0B"
                  colorSide="#B45309"
                  yearLabel="2026 FLYERS"
                  statLabel="24.6 Cr"
                  statColor="#FBBF24"
                  badge={cubes2026Count >= 5 ? "NEARLY 2X ↑" : undefined}
                />
              </div>

              {frame >= footfallStart - 6 ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 32,
                    transform: `scale(${interpolate(footfallEnter, [0, 1], [0.85, 1])})`,
                    opacity: footfallEnter,
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 48,
                      fontWeight: 800,
                      color: "#FBBF24",
                    }}
                  >
                    TOTAL FOOTFALL
                  </span>
                  <span
                    style={{
                      fontFamily: JAKARTA_FONT,
                      fontSize: 120,
                      fontWeight: 800,
                      color: "#FFFFFF",
                      textShadow: "0 12px 34px rgba(0,0,0,0.95)",
                    }}
                  >
                    42 CRORE
                  </span>
                </div>
              ) : null}
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}

      {/* PHASE 3 (595..806f): Crowded Lounge Queue in CENTER ZONE */}
      {isQueue ? (
        <AbsoluteFill>
          <Video7PhotoBackdrop
            assetPath="images/video7/s3-02-crowded-lounge-queue.jpg"
            opacity={0.74}
            startScale={1.0}
            endScale={1.09}
            durationFrames={220}
            tintOverlay="rgba(255, 59, 48, 0.12)"
          />
          <Video7AmbientParticles color="#FF3B30" count={18} />

          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingTop: 940,
              paddingBottom: 1080,
              paddingLeft: 220,
              paddingRight: 220,
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 54,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 32,
                  width: "100%",
                }}
              >
                <div
                  style={{
                    flex: 1,
                    padding: "36px 28px",
                    borderRadius: 38,
                    backgroundColor: "rgba(9, 11, 16, 0.9)",
                    border: "3px solid rgba(255, 255, 255, 0.24)",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: MONO_FONT, fontSize: 48, fontWeight: 800, color: "#D1D5DB" }}>
                    SHOPPING
                  </div>
                  <div style={{ fontFamily: JAKARTA_FONT, fontSize: 124, fontWeight: 800, color: "#FFFFFF" }}>
                    ₹0
                  </div>
                </div>

                <div
                  style={{
                    flex: 1,
                    padding: "36px 28px",
                    borderRadius: 38,
                    backgroundColor: "rgba(22, 16, 6, 0.9)",
                    border: "3px solid #F59E0B",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: MONO_FONT, fontSize: 48, fontWeight: 800, color: "#FBBF24" }}>
                    BUFFET
                  </div>
                  <div style={{ fontFamily: JAKARTA_FONT, fontSize: 112, fontWeight: 800, color: "#F59E0B" }}>
                    100% FULL
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 20,
                  padding: "40px 80px",
                  borderRadius: 48,
                  backgroundColor: "rgba(18, 6, 8, 0.92)",
                  border: "5px solid #FF3B30",
                  boxShadow: "0 0 100px rgba(255, 59, 48, 0.5)",
                }}
              >
                <svg width={210} height={210} viewBox="0 0 120 120">
                  <circle
                    cx={60}
                    cy={60}
                    r={50}
                    fill="rgba(255,59,48,0.12)"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth={6}
                  />
                  <path
                    d="M 60 10 A 50 50 0 0 1 60 110"
                    fill="none"
                    stroke="#FF3B30"
                    strokeWidth={8}
                    strokeLinecap="round"
                  />
                  <line
                    x1={60}
                    y1={60}
                    x2={60 + 36 * Math.sin((clockHandDeg * Math.PI) / 180)}
                    y2={60 - 36 * Math.cos((clockHandDeg * Math.PI) / 180)}
                    stroke="#FFFFFF"
                    strokeWidth={5}
                    strokeLinecap="round"
                  />
                  <circle cx={60} cy={60} r={6} fill="#FF3B30" />
                </svg>

                <span
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 118,
                    fontWeight: 800,
                    color: "#FF3B30",
                    lineHeight: 1.0,
                  }}
                >
                  {displayMins}+ MIN LINE
                </span>
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
