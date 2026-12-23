import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SPRING_CONFIG } from "../styles/theme";

export type KineticPosition = "top" | "upper-mid" | "bottom-above-caption";

type Props = {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly highlight?: string;
  readonly tone?: "accent" | "alert";
  readonly position?: KineticPosition;
  readonly size?: "md" | "lg" | "xl";
};

export const KineticBadge: React.FC<Props> = ({
  eyebrow,
  headline,
  highlight,
  tone = "accent",
  position = "top",
  size = "lg",
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: SPRING_CONFIG,
  });

  const exit = spring({
    frame: Math.max(0, frame - Math.max(1, durationInFrames - 8)),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const activeColor = tone === "alert" ? COLORS.alert : COLORS.accent;
  const glowColor =
    tone === "alert" ? "rgba(255, 59, 48, 0.55)" : "rgba(163, 255, 18, 0.48)";
  const softBg = tone === "alert" ? COLORS.alertSoft : COLORS.accentSoft;

  const yIn = interpolate(enter, [0, 1], [-48, 0]);
  const yOut = interpolate(exit, [0, 1], [0, -28]);
  const scale =
    interpolate(enter, [0, 1], [0.84, 1]) * interpolate(exit, [0, 1], [1, 0.92]);
  const opacity =
    interpolate(frame, [0, 5], [0, 1], { extrapolateRight: "clamp" }) *
    interpolate(exit, [0, 1], [1, 0]);

  const topPos =
    position === "top" ? 132 : position === "upper-mid" ? 210 : undefined;
  const bottomPos = position === "bottom-above-caption" ? 450 : undefined;

  const fontSize = size === "xl" ? 76 : size === "lg" ? 64 : 52;

  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        right: 48,
        top: topPos,
        bottom: bottomPos,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
        opacity,
        scale: `${scale}`,
        translate: `0px ${yIn + yOut}px`,
      }}
    >
      {eyebrow ? (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 20px",
            marginBottom: 14,
            borderRadius: 999,
            backgroundColor: "rgba(11, 15, 14, 0.86)",
            border: `2px solid ${activeColor}`,
            boxShadow: `0 0 18px ${glowColor}`,
            fontFamily: FONTS.body,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: activeColor,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: activeColor,
              boxShadow: `0 0 10px ${activeColor}`,
            }}
          />
          {eyebrow}
        </div>
      ) : null}

      <div
        style={{
          fontFamily: FONTS.heading,
          fontSize,
          fontWeight: 900,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          textAlign: "center",
          textTransform: "uppercase",
          color: COLORS.text,
          textShadow:
            "0 8px 28px rgba(0, 0, 0, 0.92), 0 2px 6px rgba(0, 0, 0, 0.95)",
        }}
      >
        {headline}
      </div>

      {highlight ? (
        <div
          style={{
            marginTop: 12,
            padding: "10px 28px",
            borderRadius: 16,
            backgroundColor: tone === "alert" ? COLORS.alert : COLORS.accent,
            color: tone === "alert" ? "#FFFFFF" : "#0B0F0E",
            fontFamily: FONTS.heading,
            fontSize: Math.round(fontSize * 0.88),
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            boxShadow: `0 0 36px ${glowColor}, 0 10px 30px rgba(0, 0, 0, 0.55)`,
            border: `2px solid ${softBg}`,
          }}
        >
          {highlight}
        </div>
      ) : null}
    </div>
  );
};
