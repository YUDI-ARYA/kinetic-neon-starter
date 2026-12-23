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

export type NodeItem = {
  readonly label: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly metric?: string;
  readonly tone?: "accent" | "alert";
};

type Props = {
  readonly heading: string;
  readonly tag?: string;
  readonly nodes: readonly NodeItem[];
  readonly tone?: "accent" | "alert";
  readonly backdropMode?: "overlay" | "full";
};

export const NodeFlowOverlay: React.FC<Props> = ({
  heading,
  tag = "FRAMEWORK",
  nodes,
  tone = "accent",
  backdropMode = "overlay",
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const exit = spring({
    frame: Math.max(0, frame - Math.max(1, durationInFrames - 8)),
    fps,
    config: SPRING_CONFIG,
  });

  const fadeOut = interpolate(exit, [0, 1], [1, 0]);
  const mainColor = tone === "alert" ? COLORS.alert : COLORS.accent;
  const mainGlow =
    tone === "alert" ? "rgba(255, 59, 48, 0.45)" : "rgba(163, 255, 18, 0.38)";

  const titleEnter = spring({
    frame,
    fps,
    config: SPRING_CONFIG,
  });

  // Position nodes cleanly in safe zone (below top UI, above bottom captions)
  const count = Math.min(3, nodes.length);
  const startY = backdropMode === "full" ? 490 : 340;
  const cardGap = backdropMode === "full" ? 270 : 210;

  return (
    <AbsoluteFill
      style={{
        opacity: fadeOut,
        pointerEvents: "none",
      }}
    >
      {backdropMode === "full" ? (
        <CyberGridBackground tone={tone} />
      ) : (
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(11,15,14,0.88) 0%, rgba(11,15,14,0.62) 48%, rgba(11,15,14,0.86) 100%)",
          }}
        />
      )}

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: backdropMode === "full" ? 230 : 148,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          scale: `${interpolate(titleEnter, [0, 1], [0.88, 1])}`,
          translate: `0px ${interpolate(titleEnter, [0, 1], [-24, 0])}px`,
        }}
      >
        <div
          style={{
            padding: "7px 20px",
            borderRadius: 999,
            border: `2px solid ${mainColor}`,
            backgroundColor: "rgba(11,15,14,0.92)",
            color: mainColor,
            fontFamily: FONTS.body,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            boxShadow: `0 0 18px ${mainGlow}`,
            marginBottom: 14,
          }}
        >
          {tag}
        </div>
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 56,
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            textTransform: "uppercase",
            textAlign: "center",
            color: COLORS.text,
            textShadow: "0 8px 28px rgba(0,0,0,0.85)",
          }}
        >
          {heading}
        </div>
      </div>

      {/* SVG Animated Connector Lines */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {nodes.slice(0, count - 1).map((node, i) => {
          const lineStartFrame = 10 + i * 12;
          const draw = spring({
            frame: Math.max(0, frame - lineStartFrame),
            fps,
            config: SPRING_CONFIG,
          });
          const clampedDraw = interpolate(draw, [0, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const cardHeight = backdropMode === "full" ? 174 : 156;
          const y1 = startY + i * cardGap + cardHeight;
          const y2 = startY + (i + 1) * cardGap;
          const pathLength = Math.max(10, y2 - y1);
          const color =
            (node.tone ?? tone) === "alert" ? COLORS.alert : COLORS.accent;
          const dashOffset = pathLength * (1 - clampedDraw);
          const pulseY = interpolate(
            (frame - lineStartFrame) % 36,
            [0, 36],
            [y1, y2],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );

          return (
            <g key={`conn-${i}`}>
              <path
                d={`M 540 ${y1} L 540 ${y2}`}
                stroke={color}
                strokeWidth={5}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={`${pathLength}`}
                strokeDashoffset={dashOffset}
                style={{ filter: `drop-shadow(0 0 10px ${color})` }}
              />
              {clampedDraw > 0.85 ? (
                <circle
                  cx={540}
                  cy={pulseY}
                  r={8}
                  fill="#FFFFFF"
                  style={{ filter: `drop-shadow(0 0 12px ${color})` }}
                />
              ) : null}
            </g>
          );
        })}
      </svg>

      {/* Node Cards */}
      {nodes.slice(0, count).map((node, i) => {
        const delay = 4 + i * 12;
        const enter = spring({
          frame: Math.max(0, frame - delay),
          fps,
          config: SPRING_CONFIG,
        });
        const cardTone = node.tone ?? tone;
        const color = cardTone === "alert" ? COLORS.alert : COLORS.accent;
        const glow =
          cardTone === "alert"
            ? "rgba(255, 59, 48, 0.35)"
            : "rgba(163, 255, 18, 0.32)";
        const isLeftOffset = i % 2 === 0 ? -18 : 18;
        const xIn = interpolate(enter, [0, 1], [isLeftOffset * 4, 0]);
        const yIn = interpolate(enter, [0, 1], [34, 0]);
        const cardScale = interpolate(enter, [0, 1], [0.86, 1]);
        const cardOpacity = interpolate(frame, [delay, delay + 5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={`node-${i}`}
            style={{
              position: "absolute",
              left: 92,
              right: 92,
              top: startY + i * cardGap,
              height: backdropMode === "full" ? 174 : 156,
              padding: "22px 30px",
              borderRadius: 24,
              backgroundColor: "rgba(11, 15, 14, 0.92)",
              border: `2.5px solid ${color}`,
              boxShadow: `0 0 32px ${glow}, inset 0 0 24px rgba(163,255,18,0.05), 0 18px 40px rgba(0,0,0,0.65)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
              opacity: cardOpacity,
              scale: `${cardScale}`,
              translate: `${xIn}px ${yIn}px`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontFamily: FONTS.body,
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color,
                }}
              >
                <span
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    backgroundColor: color,
                    boxShadow: `0 0 12px ${color}`,
                  }}
                />
                {node.label}
              </div>
              <div
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 40,
                  fontWeight: 900,
                  lineHeight: 1.08,
                  color: COLORS.text,
                  letterSpacing: "-0.02em",
                }}
              >
                {node.title}
              </div>
              {node.subtitle ? (
                <div
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 24,
                    fontWeight: 600,
                    color: COLORS.muted,
                  }}
                >
                  {node.subtitle}
                </div>
              ) : null}
            </div>

            {node.metric ? (
              <div
                style={{
                  padding: "12px 20px",
                  borderRadius: 16,
                  backgroundColor:
                    cardTone === "alert"
                      ? "rgba(255, 59, 48, 0.16)"
                      : "rgba(163, 255, 18, 0.14)",
                  border: `1.5px solid ${color}`,
                  fontFamily: FONTS.heading,
                  fontSize: 32,
                  fontWeight: 900,
                  color,
                  whiteSpace: "nowrap",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {node.metric}
              </div>
            ) : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
