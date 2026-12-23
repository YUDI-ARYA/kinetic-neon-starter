import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../styles/theme";

type Props = {
  readonly tone?: "accent" | "alert";
  readonly opacity?: number;
  readonly showScanline?: boolean;
};

export const CyberGridBackground: React.FC<Props> = ({
  tone = "accent",
  opacity = 1,
  showScanline = true,
}) => {
  const frame = useCurrentFrame();
  const accentColor = tone === "alert" ? COLORS.alert : COLORS.accent;
  const glowColor =
    tone === "alert" ? "rgba(255, 59, 48, 0.18)" : "rgba(163, 255, 18, 0.16)";
  const gridOffset = (frame * 0.9) % 64;
  const scanY = interpolate(frame % 90, [0, 90], [-10, 110]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        opacity,
        overflow: "hidden",
      }}
    >
      {/* Subtle animated architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: -64,
          backgroundImage: `linear-gradient(to right, ${COLORS.grid} 1.5px, transparent 1.5px), linear-gradient(to bottom, ${COLORS.grid} 1.5px, transparent 1.5px)`,
          backgroundSize: "64px 64px",
          translate: `0px ${gridOffset}px`,
        }}
      />

      {/* Atmospheric neon radial glow */}
      <div
        style={{
          position: "absolute",
          top: "14%",
          left: "50%",
          width: 960,
          height: 960,
          translate: "-50% -30%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${glowColor} 0%, rgba(11, 15, 14, 0) 68%)`,
        }}
      />

      {/* Bottom ambient glow */}
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          left: "50%",
          width: 1080,
          height: 620,
          translate: "-50% 0px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${glowColor} 0%, rgba(11, 15, 14, 0) 70%)`,
          opacity: 0.75,
        }}
      />

      {/* Soft scan sweep */}
      {showScanline ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: `${scanY}%`,
            height: 3,
            background: `linear-gradient(90deg, transparent 0%, ${accentColor} 50%, transparent 100%)`,
            opacity: 0.35,
            boxShadow: `0 0 22px ${accentColor}`,
          }}
        />
      ) : null}

      {/* Corner HUD ticks */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 56,
          width: 36,
          height: 36,
          borderTop: `3px solid ${accentColor}`,
          borderLeft: `3px solid ${accentColor}`,
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 96,
          right: 56,
          width: 36,
          height: 36,
          borderTop: `3px solid ${accentColor}`,
          borderRight: `3px solid ${accentColor}`,
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 180,
          left: 56,
          width: 36,
          height: 36,
          borderBottom: `3px solid ${accentColor}`,
          borderLeft: `3px solid ${accentColor}`,
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 180,
          right: 56,
          width: 36,
          height: 36,
          borderBottom: `3px solid ${accentColor}`,
          borderRight: `3px solid ${accentColor}`,
          opacity: 0.7,
        }}
      />
    </AbsoluteFill>
  );
};
