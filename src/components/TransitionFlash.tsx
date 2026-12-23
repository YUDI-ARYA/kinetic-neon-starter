import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../styles/theme";

type Props = {
  readonly tone?: "accent" | "alert";
};

export const TransitionFlash: React.FC<Props> = ({ tone = "accent" }) => {
  const frame = useCurrentFrame();
  const color = tone === "alert" ? COLORS.alert : COLORS.accent;
  const opacity = interpolate(frame, [0, 2, 7], [0.45, 0.25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const barX = interpolate(frame, [0, 7], [-20, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (opacity <= 0.01) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: color,
          opacity: opacity * 0.22,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${barX}%`,
          width: 220,
          background: `linear-gradient(90deg, transparent 0%, ${color} 50%, transparent 100%)`,
          opacity: opacity * 0.9,
          boxShadow: `0 0 60px ${color}`,
        }}
      />
    </AbsoluteFill>
  );
};
