import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TREK_GEO_DATA } from "../data/trekGeoData";

interface Props {
  slug: string;
}

function FullProfileTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ value: number; payload: { distance: number } }>;
}) {
  if (!active || !payload || !payload.length) return null;
  const value = payload[0].value;
  const dist = payload[0].payload.distance;
  return (
    <div
      style={{
        background: "#1A2A4A",
        padding: "8px 12px",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11,
        color: "#FFFFFF",
      }}
    >
      ALT: {value}m | DIST: {dist}km
    </div>
  );
}

function DayBreakdownTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ dataKey: string; value: number; name: string }>;
  label?: number;
}) {
  if (!active || !payload || !payload.length || label == null) return null;
  const geo = Object.values(TREK_GEO_DATA).find((g) =>
    g.dayElevation.some((d) => d.day === label),
  );
  const day = geo?.dayElevation.find((d) => d.day === label);
  if (!day) return null;
  const net = day.endAlt - day.startAlt;
  return (
    <div
      style={{
        background: "#1A2A4A",
        padding: "8px 12px",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11,
        color: "#FFFFFF",
      }}
    >
      <div
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 13,
          marginBottom: 4,
        }}
      >
        {day.name}
      </div>
      <div>Start: {day.startAlt}m</div>
      <div>End: {day.endAlt}m</div>
      <div style={{ color: net >= 0 ? "#E8541A" : "#87CEEB" }}>
        Net: {net >= 0 ? "+" : ""}
        {net}m
      </div>
    </div>
  );
}

export default function ElevationChart({ slug }: Props) {
  const [mode, setMode] = useState<"full" | "day">("full");
  const geo = TREK_GEO_DATA[slug];

  if (!geo) {
    return (
      <div
        style={{
          background: "#FFFFFF",
          border: "1px solid #E0E6F0",
          padding: 24,
          textAlign: "center",
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          color: "#6A7A9A",
        }}
        data-ocid="trek.elevation_chart.empty_state"
      >
        No elevation data
      </div>
    );
  }

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const tabButtonStyle = (active: boolean): React.CSSProperties => ({
    fontSize: 13,
    fontFamily: "'Bebas Neue', sans-serif",
    letterSpacing: 2,
    padding: "6px 16px",
    borderRadius: 0,
    border: "none",
    cursor: "pointer",
    backgroundColor: active ? "#E8541A" : "transparent",
    color: active ? "#FFFFFF" : "#E8541A",
    outline: active ? "1px solid #E8541A" : "1px solid #E8541A",
  });

  const stats = [
    { value: `${geo.totalDistance}km`, label: "DISTANCE" },
    { value: `${geo.maxAltitude}m`, label: "MAX ALT" },
    { value: `${geo.totalAscent}m`, label: "TOTAL ASCENT" },
    { value: `${geo.totalDescent}m`, label: "TOTAL DESCENT" },
  ];

  return (
    <div
      style={{
        background: "#FFFFFF",
        border: "1px solid #E0E6F0",
        padding: 24,
      }}
      data-ocid="trek.elevation_chart"
    >
      {/* Tab switcher — hidden on mobile */}
      {!isMobile && (
        <div style={{ display: "flex", gap: 0, marginBottom: 20 }}>
          <button
            type="button"
            onClick={() => setMode("full")}
            style={tabButtonStyle(mode === "full")}
            data-ocid="trek.elevation_chart.tab.full_profile"
          >
            FULL PROFILE
          </button>
          <button
            type="button"
            onClick={() => setMode("day")}
            style={tabButtonStyle(mode === "day")}
            data-ocid="trek.elevation_chart.tab.day_breakdown"
          >
            DAY BREAKDOWN
          </button>
        </div>
      )}

      {/* Chart */}
      <div style={{ width: "100%", height: 280 }}>
        <ResponsiveContainer width="100%" height={280}>
          {mode === "full" || isMobile ? (
            <AreaChart
              data={geo.elevationProfile}
              margin={{ top: 8, right: 16, bottom: 8, left: 0 }}
            >
              <defs>
                <linearGradient id="elevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E8541A" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#E8541A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E6F0" />
              <XAxis
                dataKey="distance"
                tick={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  fill: "#6A7A9A",
                }}
                unit="km"
              />
              <YAxis
                tick={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  fill: "#6A7A9A",
                }}
                unit="m"
              />
              <Tooltip content={<FullProfileTooltip />} />
              <ReferenceLine
                y={geo.maxAltitude}
                stroke="#E8541A"
                strokeDasharray="4 4"
                label={{
                  value: "SUMMIT",
                  fill: "#E8541A",
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 11,
                }}
              />
              <ReferenceLine
                y={geo.baseAltitude}
                stroke="#1A2A4A"
                strokeDasharray="4 4"
                label={{
                  value: "BASE",
                  fill: "#1A2A4A",
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 11,
                }}
              />
              <Area
                type="monotone"
                dataKey="altitude"
                fill="url(#elevGrad)"
                stroke="#E8541A"
                strokeWidth={2.5}
                isAnimationActive
              />
            </AreaChart>
          ) : (
            <ComposedChart
              data={geo.dayElevation}
              margin={{ top: 8, right: 16, bottom: 8, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E6F0" />
              <XAxis
                dataKey="day"
                tickFormatter={(d: number) => `D${d}`}
                tick={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  fill: "#6A7A9A",
                }}
              />
              <YAxis
                tick={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  fill: "#6A7A9A",
                }}
              />
              <Tooltip content={<DayBreakdownTooltip />} />
              <Bar dataKey="gain" fill="#E8541A" name="Ascent" />
              <Bar dataKey="loss" fill="#1A2A4A" name="Descent" />
              <Line
                dataKey="endAlt"
                stroke="#D4A843"
                strokeWidth={2}
                dot={false}
                name="Altitude"
              />
            </ComposedChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Stats row */}
      <div
        style={{
          display: "flex",
          flexWrap: isMobile ? "wrap" : "nowrap",
          border: "1px solid #E0E6F0",
          marginTop: 20,
        }}
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            style={{
              flex: isMobile ? "1 1 50%" : 1,
              padding: "12px 16px",
              borderRight:
                !isMobile && i < stats.length - 1
                  ? "1px solid #E0E6F0"
                  : undefined,
              borderBottom:
                isMobile && i < stats.length - 2
                  ? "1px solid #E0E6F0"
                  : undefined,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 20,
                color: "#E8541A",
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 10,
                color: "#6A7A9A",
                letterSpacing: 2,
                textTransform: "uppercase",
                marginTop: 4,
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
