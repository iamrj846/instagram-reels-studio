import React, { useMemo } from "react";
import { geoAlbersUsa, geoPath } from "d3-geo";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import usAtlas from "us-atlas/states-10m.json";
import { SPRING_SNAPPY } from "../../components";
import { COLORS, INTER_FONT, MONO_FONT } from "../../theme";

export const SCALE_4K = 2;

type DarkPillProps = {
  readonly label: string;
  readonly bg?: string;
  readonly color?: string;
  readonly border?: string;
  readonly icon?: React.ReactNode;
};

/**
 * 4K-calibrated pill badge on pure-black surfaces.
 */
export const DarkPill: React.FC<DarkPillProps> = ({
  label,
  bg = "#121218",
  color = "#FFFFFF",
  border = "#2B2B36",
  icon,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 16,
      padding: "18px 36px",
      borderRadius: 999,
      backgroundColor: bg,
      border: `2.5px solid ${border}`,
      color,
      fontFamily: MONO_FONT,
      fontSize: 38,
      fontWeight: 800,
      letterSpacing: "0.05em",
      textTransform: "uppercase",
    }}
  >
    {icon}
    <span>{label}</span>
  </div>
);

type DarkCardProps = {
  readonly children: React.ReactNode;
  readonly borderColor?: string;
  readonly bg?: string;
  readonly padding?: number | string;
  readonly style?: React.CSSProperties;
};

/**
 * Straight (0deg) pure-dark elevated container card for 4K layouts.
 */
export const DarkCard: React.FC<DarkCardProps> = ({
  children,
  borderColor = COLORS.pureBlackBorder,
  bg = "#0C0C10",
  padding = 48,
  style,
}) => (
  <div
    style={{
      width: "100%",
      borderRadius: 42,
      backgroundColor: bg,
      border: `3px solid ${borderColor}`,
      boxShadow: "0 28px 80px rgba(0, 0, 0, 0.85)",
      padding,
      fontFamily: INTER_FONT,
      ...style,
    }}
  >
    {children}
  </div>
);

export type MapPin = {
  readonly id: string;
  readonly lon: number;
  readonly lat: number;
  readonly label?: string;
  readonly sublabel?: string;
  readonly color: string;
  readonly enterFrame: number;
  readonly radius?: number;
};

export type MapArc = {
  readonly id: string;
  readonly fromLonLat: readonly [number, number];
  readonly toLonLat: readonly [number, number];
  readonly color: string;
  readonly startFrame: number;
  readonly durationFrames?: number;
};

type USMap4KProps = {
  readonly width?: number;
  readonly height?: number;
  readonly pins: readonly MapPin[];
  readonly arcs?: readonly MapArc[];
  readonly highlightedStateIds?: readonly string[];
  readonly highlightColor?: string;
};

type StateProps = { readonly name?: string };

/**
 * Crisp 4K vector US Map (Albers USA projection) built with d3-geo + us-atlas.
 */
export const USMap4K: React.FC<USMap4KProps> = ({
  width = 1860,
  height = 1080,
  pins,
  arcs = [],
  highlightedStateIds = [],
  highlightColor = "rgba(217, 45, 32, 0.28)",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { statePaths, projection } = useMemo(() => {
    const topo = usAtlas as unknown as Topology<{
      states: GeometryCollection<StateProps>;
    }>;
    const fc = feature(topo, topo.objects.states);
    const proj = geoAlbersUsa()
      .scale(width * 1.15)
      .translate([width * 0.5, height * 0.5]);
    const pathGen = geoPath(proj);
    return {
      projection: proj,
      statePaths: fc.features.map((feat) => ({
        id: String(feat.id ?? ""),
        d: pathGen(feat) ?? "",
      })),
    };
  }, [width, height]);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
    >
      {/* Subtle dark state polygons */}
      {statePaths.map((st) => {
        const isLit = highlightedStateIds.includes(st.id);
        return (
          <path
            key={st.id}
            d={st.d}
            fill={isLit ? highlightColor : "#101016"}
            stroke={isLit ? "rgba(255, 92, 80, 0.72)" : "#262633"}
            strokeWidth={isLit ? 3 : 2}
          />
        );
      })}

      {/* Animated connection arcs */}
      {arcs.map((arc) => {
        const p1 = projection([arc.fromLonLat[0], arc.fromLonLat[1]]);
        const p2 = projection([arc.toLonLat[0], arc.toLonLat[1]]);
        if (!p1 || !p2) return null;

        const cx = (p1[0] + p2[0]) / 2;
        const cy = Math.min(p1[1], p2[1]) - 180;
        const d = `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
        const dur = arc.durationFrames ?? 22;
        const t = interpolate(frame, [arc.startFrame, arc.startFrame + dur], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        if (t <= 0.01) return null;

        return (
          <path
            key={arc.id}
            d={d}
            stroke={arc.color}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={1800}
            strokeDashoffset={1800 * (1 - t)}
          />
        );
      })}

      {/* Pulsing geographic markers */}
      {pins.map((pin) => {
        const coords = projection([pin.lon, pin.lat]);
        if (!coords) return null;
        const pop = spring({
          frame: frame - pin.enterFrame,
          fps,
          config: SPRING_SNAPPY,
        });
        if (pop <= 0.02) return null;

        const pulsePhase = ((Math.max(0, frame - pin.enterFrame) % 36) / 36);
        const pulseR = (pin.radius ?? 22) + pulsePhase * 42;
        const pulseOpacity = (1 - pulsePhase) * 0.55;

        return (
          <g key={pin.id} opacity={Math.min(1, pop * 1.4)}>
            <circle
              cx={coords[0]}
              cy={coords[1]}
              r={pulseR}
              fill="none"
              stroke={pin.color}
              strokeWidth={3.5}
              opacity={pulseOpacity}
            />
            <circle
              cx={coords[0]}
              cy={coords[1]}
              r={(pin.radius ?? 22) * pop}
              fill={pin.color}
              stroke="#000000"
              strokeWidth={4}
            />
            {pin.label
              ? (() => {
                  const boxW = Math.max(330, pin.label.length * 19 + 52);
                  const boxX = Math.max(
                    16,
                    Math.min(width - boxW - 16, coords[0] - boxW / 2),
                  );
                  return (
                    <g>
                      <rect
                        x={boxX}
                        y={coords[1] - 96}
                        width={boxW}
                        height={64}
                        rx={16}
                        fill="#0A0A0F"
                        stroke={pin.color}
                        strokeWidth={2.5}
                      />
                      <text
                        x={boxX + boxW / 2}
                        y={coords[1] - 55}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontFamily={MONO_FONT}
                        fontSize="26"
                        fontWeight="800"
                      >
                        {pin.label}
                      </text>
                    </g>
                  );
                })()
              : null}
          </g>
        );
      })}
    </svg>
  );
};
