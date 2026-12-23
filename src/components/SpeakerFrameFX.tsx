import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../styles/theme";

type Props = {
  readonly tone?: "accent" | "alert";
  readonly showTopBar?: boolean;
};

export const SpeakerFrameFX: React.FC<Props> = ({
  tone = "accent",
  showTopBar = true,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const accent = tone === "alert" ? COLORS.alert : COLORS.accent;
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Subtle dark-neon vignette for cinematic depth & text readability */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 44%, rgba(11,15,14,0) 42%, rgba(11,15,14,0.58) 100%)",
        }}
      />

      {/* Top gradient fade for safe-zone kinetic headlines */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 360,
          background:
            "linear-gradient(180deg, rgba(11,15,14,0.82) 0%, rgba(11,15,14,0.34) 55%, rgba(11,15,14,0) 100%)",
        }}
      />

      {/* Bottom gradient fade for safe-zone captions */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 520,
          background:
            "linear-gradient(0deg, rgba(11,15,14,0.92) 0%, rgba(11,15,14,0.52) 48%, rgba(11,15,14,0) 100%)",
        }}
      />

      {/* Subtle Neon Progress Rail (TikTok safe zone top) */}
      {showTopBar ? (
        <div
          style={{
            position: "absolute",
            top: 84,
            left: 48,
            right: 48,
            height: 6,
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.14)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              borderRadius: 999,
              backgroundColor: accent,
              boxShadow: `0 0 16px ${accent}`,
            }}
          />
        </div>
      ) : null}

      {/* Minimal Live Timestamp Pill */}
      <div
        style={{
          position: "absolute",
          top: 102,
          right: 48,
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "5px 12px",
          borderRadius: 999,
          backgroundColor: "rgba(11,15,14,0.7)",
          border: "1px solid rgba(163,255,18,0.28)",
          fontFamily: FONTS.body,
          fontSize: 16,
          fontWeight: 700,
          color: "rgba(255,255,255,0.82)",
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "0.06em",
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            backgroundColor: accent,
            boxShadow: `0 0 8px ${accent}`,
          }}
        />
        {String(Math.floor(frame / 30 / 60)).padStart(2, "0")}:
        {String(Math.floor((frame / 30) % 60)).padStart(2, "0")}
      </div>
    </AbsoluteFill>
  );
};
