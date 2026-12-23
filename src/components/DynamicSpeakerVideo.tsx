import React from "react";
import { Video } from "@remotion/media";
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SPRING_CONFIG } from "../styles/theme";
import type { VisualSegment } from "../types/storyboard";

type Props = {
  readonly segments: readonly VisualSegment[];
};

export const DynamicSpeakerVideo: React.FC<Props> = ({ segments }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const active =
    segments.find((s) => timeSec >= s.startSec && timeSec < s.endSec) ??
    segments[segments.length - 1];

  let scale = 1.0;
  let originY = "42%";

  if (active) {
    const startFrame = Math.round(active.startSec * fps);
    const endFrame = Math.round(active.endSec * fps);
    const localFrame = Math.max(0, frame - startFrame);
    const dur = Math.max(1, endFrame - startFrame);

    // Subtle push-in curve blended with spring punch at segment cut
    const pushProgress = interpolate(localFrame, [0, dur], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const springPunch = spring({
      frame: localFrame,
      fps,
      config: SPRING_CONFIG,
    });
    const baseZoom = interpolate(
      pushProgress,
      [0, 1],
      [active.zoomFrom, active.zoomTo],
    );
    const punchBoost = interpolate(springPunch, [0, 0.35, 1], [0.025, 0.008, 0]);
    scale = baseZoom + punchBoost;
    originY = active.zoomOriginY ?? "42%";
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: "#0B0F0E",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: `${scale}`,
          transformOrigin: `50% ${originY}`,
        }}
      >
        <Video
          src={staticFile("mentah.mp4")}
          objectFit="cover"
          style={{
            width: "100%",
            height: "100%",
          }}
        />
      </div>
    </div>
  );
};
