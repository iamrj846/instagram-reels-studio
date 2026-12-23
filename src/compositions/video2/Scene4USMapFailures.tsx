import React from "react";
import { MapPin as MapPinIcon, TrendingUp } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlackExplainerScene,
  MicroStatCard,
  NewsClipping,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  Zone3Dock,
} from "../../components";
import { COLORS, JAKARTA_FONT, MONO_FONT } from "../../theme";
import { DarkCard, DarkPill, SCALE_4K, USMap4K, type MapPin } from "./Video2Shared";

/**
 * Scene 4 (59.97s - 85.77s / local frames 0 - 784):
 *   True GeoAlbersUsa Vector Map + Proportional Multi-Year Failure Bars (2023 -> 2026)
 */
export const Scene4USMapFailures: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase =
    frame < 270
      ? 2023
      : frame < 385
        ? 2024
        : frame < 448
          ? 2025
          : 2026;

  const yearRows = [
    { year: "2023", count: 5, enter: 220, color: COLORS.amber, note: "SVB" },
    { year: "2024", count: 2, enter: 280, color: COLORS.amber, note: "REP. FIRST" },
    { year: "2025", count: 2, enter: 390, color: COLORS.amber, note: "FAILURES" },
    { year: "2026", count: 7, enter: 465, color: COLORS.red, note: "9-YR HIGH" },
  ] as const;

  const pins: MapPin[] = [
    {
      id: "svb-ca",
      lon: -121.95,
      lat: 37.38,
      label: "Silicon Valley Bank (5)",
      color: COLORS.amber,
      enterFrame: 40,
      radius: 28,
    },
    {
      id: "rf-pa",
      lon: -75.16,
      lat: 39.95,
      label: "Republic First (2)",
      color: COLORS.amber,
      enterFrame: 325,
      radius: 28,
    },
    { id: "y25-1", lon: -87.63, lat: 41.88, color: COLORS.amber, enterFrame: 392, radius: 20 },
    { id: "y25-2", lon: -96.8, lat: 32.78, color: COLORS.amber, enterFrame: 404, radius: 20 },
    { id: "y26-1", lon: -82.99, lat: 39.96, color: COLORS.red, enterFrame: 472, radius: 24 },
    { id: "y26-2", lon: -84.39, lat: 33.75, color: COLORS.red, enterFrame: 484, radius: 24 },
    { id: "y26-3", lon: -90.07, lat: 29.95, color: COLORS.red, enterFrame: 496, radius: 24 },
    { id: "y26-4", lon: -104.99, lat: 39.74, color: COLORS.red, enterFrame: 508, radius: 24 },
    { id: "y26-5", lon: -112.07, lat: 33.45, color: COLORS.red, enterFrame: 520, radius: 24 },
    { id: "y26-6", lon: -93.26, lat: 44.98, color: COLORS.red, enterFrame: 532, radius: 24 },
    { id: "y26-7", lon: -74.0, lat: 40.71, color: COLORS.red, enterFrame: 544, radius: 24 },
  ];

  const litStates: string[] = [];
  if (frame >= 40) litStates.push("06");
  if (frame >= 325) litStates.push("42");
  if (frame >= 472) litStates.push("39", "13", "36", "48", "17");

  const totalCount =
    frame < 220
      ? frame >= 44
        ? 5
        : 1
      : frame < 280
        ? 5
        : frame < 390
          ? 7
          : frame < 465
            ? 9
            : Math.min(16, Math.round(interpolate(frame, [465, 580], [9, 16], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));

  const hero16Pop = spring({ frame: frame - 710, fps, config: SPRING_BOUNCY });

  const zone3Node =
    frame < 448 ? (
      <Zone3Dock
        mood="pointDown"
        companionSide="left"
        dark
        accentColor={COLORS.amber}
        delayFrames={10}
        scaleFactor={SCALE_4K}
      >
        <MicroStatCard
          eyebrow={`US BANKING WAVE • ${phase}`}
          pill={`${totalCount} FAILED`}
          pillColor={phase >= 2026 ? COLORS.red : COLORS.amber}
          title={
            phase === 2023
              ? "2023: Silicon Valley Bank Single-Sector Bet"
              : phase === 2024
                ? "2024: Republic First Joins Failure List"
                : "2025: 2 More US Lenders Collapse"
          }
          detail="Same concentration mistake repeating year after year"
          pureBlack
          scaleFactor={SCALE_4K}
        />
      </Zone3Dock>
    ) : (
      <Zone3Dock
        mood="shocked"
        companionSide="right"
        dark
        accentColor={COLORS.red}
        delayFrames={452}
        scaleFactor={SCALE_4K}
      >
        <NewsClipping
          masthead="FDIC FAILURE TRACKER"
          dateTag="9-YEAR HIGH"
          badgeLabel="16 BANKS"
          badgeColor={COLORS.red}
          headlinePrefix="2026 hits 9-year peak with "
          highlightedPhrase="7 closures — 16 failed"
          headlineSuffix=" since 2023"
          dark
          compact
          scaleFactor={SCALE_4K}
          delayFrames={454}
          highlightDelayFrames={510}
        />
      </Zone3Dock>
    );

  return (
    <BlackExplainerScene
      zone3={zone3Node}
      accentGlow="radial-gradient(circle at 50% 64%, rgba(217, 45, 32, 0.18) 0%, rgba(0, 0, 0, 0) 64%)"
    >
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
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <DarkPill
            label="US BANK CLOSURES (2023–2026)"
            bg="#121218"
            border="#2F2F3C"
            color="#FFFFFF"
            icon={<MapPinIcon size={36} color={COLORS.red} />}
          />
          <DarkPill
            label={`TOTAL: ${totalCount} / 16`}
            bg={frame >= 465 ? COLORS.red : "rgba(217, 155, 30, 0.18)"}
            border={frame >= 465 ? COLORS.red : COLORS.amber}
            color="#FFFFFF"
            icon={<TrendingUp size={36} />}
          />
        </div>

        {/* Enlarged 4K True GeoAlbersUsa Map */}
        <USMap4K
          width={1960}
          height={1060}
          pins={pins}
          highlightedStateIds={litStates}
        />

        {/* Proportional Animated Bar Tally Cards */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
            alignItems: "end",
          }}
        >
          {yearRows.map((item) => {
            const p = spring({
              frame: frame - item.enter,
              fps,
              config: SPRING_SNAPPY,
            });
            const visible = frame >= item.enter;
            const fillPct = (item.count / 7) * 100 * (visible ? p : 0);
            return (
              <DarkCard
                key={item.year}
                padding="28px 26px"
                borderColor={visible ? item.color : "#22222C"}
                bg={
                  item.year === "2026" && visible
                    ? "rgba(217, 45, 32, 0.14)"
                    : "#0C0C11"
                }
                style={{
                  opacity: visible ? Math.max(0.28, p) : 0.28,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 32,
                    fontWeight: 800,
                    color: visible ? item.color : COLORS.pureBlackTextMuted,
                  }}
                >
                  {item.year}
                </div>
                <div
                  style={{
                    fontFamily: JAKARTA_FONT,
                    fontSize: 92,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    lineHeight: 0.95,
                  }}
                >
                  {item.count}
                </div>
                {/* Proportional intensity bar */}
                <div
                  style={{
                    width: "100%",
                    height: 18,
                    borderRadius: 999,
                    backgroundColor: "#171722",
                    overflow: "hidden",
                    marginTop: 6,
                  }}
                >
                  <div
                    style={{
                      width: `${fillPct.toFixed(1)}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 26,
                    fontWeight: 800,
                    color: COLORS.pureBlackTextSecondary,
                  }}
                >
                  {item.note}
                </div>
              </DarkCard>
            );
          })}
        </div>

        {frame >= 710 ? (
          <DarkPill
            label="16 US BANKS COLLAPSED SINCE 2023"
            bg={COLORS.red}
            border={COLORS.red}
            color="#FFFFFF"
            icon={
              <span
                style={{
                  scale: String(interpolate(hero16Pop, [0, 1], [0.8, 1])),
                }}
              >
                ★
              </span>
            }
          />
        ) : null}
      </div>
    </BlackExplainerScene>
  );
};
