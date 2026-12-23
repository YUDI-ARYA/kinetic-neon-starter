import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS, SPRING_CONFIG } from "../styles/theme";
import { CyberGridBackground } from "./CyberGridBackground";

export type ChartBar = {
  readonly label: string;
  readonly value: number;
  readonly displayValue: string;
  readonly tone?: "accent" | "alert" | "muted";
};

type Props = {
  readonly tag: string;
  readonly title: string;
  readonly heroPrefix?: string;
  readonly heroFrom: number;
  readonly heroTo: number;
  readonly heroSuffix?: string;
  readonly heroCaption: string;
  readonly bars: readonly ChartBar[];
  readonly tone?: "accent" | "alert";
  readonly decimals?: number;
};

export const DataChartCutaway: React.FC<Props> = ({
  tag,
  title,
  heroPrefix = "",
  heroFrom,
  heroTo,
  heroSuffix = "",
  heroCaption,
  bars,
  tone = "accent",
  decimals = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRING_CONFIG });
  const exit = spring({
    frame: Math.max(0, frame - Math.max(1, durationInFrames - 7)),
    fps,
    config: SPRING_CONFIG,
  });

  const activeColor = tone === "alert" ? COLORS.alert : COLORS.accent;
  const activeGlow =
    tone === "alert" ? "rgba(255, 59, 48, 0.55)" : "rgba(163, 255, 18, 0.5)";

  const counterDuration = Math.min(34, Math.max(16, durationInFrames - 18));
  const rawCount = interpolate(frame, [4, counterDuration], [heroFrom, heroTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const formattedCount =
    decimals > 0
      ? rawCount.toFixed(decimals)
      : Math.round(rawCount).toLocaleString("id-ID");

  const maxVal = Math.max(...bars.map((b) => b.value), 1);

  return (
    <AbsoluteFill
      style={{
        opacity:
          interpolate(frame, [0, 4], [0, 1], { extrapolateRight: "clamp" }) *
          interpolate(exit, [0, 1], [1, 0]),
      }}
    >
      <CyberGridBackground tone={tone} />

      <div
        style={{
          position: "absolute",
          inset: "152px 68px 410px 68px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          scale: `${interpolate(enter, [0, 1], [0.92, 1])}`,
        }}
      >
        {/* Top Tag + Title */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <div
            style={{
              padding: "9px 24px",
              borderRadius: 999,
              border: `2px solid ${activeColor}`,
              backgroundColor:
                tone === "alert" ? COLORS.alertSoft : COLORS.accentSoft,
              color: activeColor,
              fontFamily: FONTS.body,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              boxShadow: `0 0 22px ${activeGlow}`,
            }}
          >
            {tag}
          </div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 54,
              fontWeight: 900,
              lineHeight: 1.08,
              textAlign: "center",
              textTransform: "uppercase",
              letterSpacing: "-0.03em",
              color: COLORS.text,
            }}
          >
            {title}
          </div>
        </div>

        {/* Hero Counter */}
        <div
          style={{
            width: "100%",
            padding: "36px 28px",
            borderRadius: 28,
            backgroundColor: "rgba(11, 15, 14, 0.9)",
            border: `2.5px solid ${activeColor}`,
            boxShadow: `0 0 42px ${activeGlow}, inset 0 0 32px rgba(255,255,255,0.03)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 122,
              fontWeight: 900,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
              color: activeColor,
              fontVariantNumeric: "tabular-nums",
              textShadow: `0 0 38px ${activeGlow}`,
            }}
          >
            {heroPrefix}
            {formattedCount}
            {heroSuffix}
          </div>
          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: 28,
              fontWeight: 700,
              color: COLORS.text,
              textAlign: "center",
              letterSpacing: "0.02em",
            }}
          >
            {heroCaption}
          </div>
        </div>

        {/* Animated Bar Chart */}
        <div
          style={{
            width: "100%",
            padding: "32px 32px 26px 32px",
            borderRadius: 26,
            backgroundColor: "rgba(11, 15, 14, 0.86)",
            border: `1.5px solid ${tone === "alert" ? "rgba(255, 59, 48, 0.28)" : "rgba(163, 255, 18, 0.24)"}`,
            boxShadow: `0 12px 36px rgba(0, 0, 0, 0.55)`,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-around",
            gap: 24,
            height: 440,
          }}
        >
          {bars.map((bar, i) => {
            const grow = spring({
              frame: Math.max(0, frame - (6 + i * 5)),
              fps,
              config: SPRING_CONFIG,
            });
            const pct = Math.max(0.08, (bar.value / maxVal) * grow);
            const barColor =
              bar.tone === "alert"
                ? COLORS.alert
                : bar.tone === "muted"
                  ? "#3A4E47"
                  : COLORS.accent;
            const barGlow =
              bar.tone === "alert"
                ? "rgba(255, 59, 48, 0.45)"
                : bar.tone === "muted"
                  ? "rgba(58, 78, 71, 0.25)"
                  : "rgba(163, 255, 18, 0.45)";

            return (
              <div
                key={`bar-${i}`}
                style={{
                  flex: 1,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 30,
                    fontWeight: 900,
                    color: bar.tone === "muted" ? COLORS.muted : barColor,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {bar.displayValue}
                </div>
                <div
                  style={{
                    width: "100%",
                    maxWidth: 150,
                    height: `${Math.round(pct * 270)}px`,
                    borderRadius: "16px 16px 6px 6px",
                    background: `linear-gradient(180deg, ${barColor} 0%, ${bar.tone === "muted" ? "#1E2B27" : "rgba(11,15,14,0.6)"} 100%)`,
                    borderTop: `4px solid ${bar.tone === "muted" ? "#6D857C" : "#FFFFFF"}`,
                    boxShadow: `0 0 28px ${barGlow}`,
                  }}
                />
                <div
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 23,
                    fontWeight: 700,
                    color: COLORS.text,
                    textAlign: "center",
                    lineHeight: 1.15,
                  }}
                >
                  {bar.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
