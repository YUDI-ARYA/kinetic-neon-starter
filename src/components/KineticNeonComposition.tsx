import React from "react";
import type { Caption } from "@remotion/captions";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import type { VisualSegment } from "../types/storyboard";
import { DataChartCutaway } from "./DataChartCutaway";
import { DynamicSpeakerVideo } from "./DynamicSpeakerVideo";
import { KineticBadge } from "./KineticBadge";
import { KineticCaptions } from "./KineticCaptions";
import { NodeFlowOverlay } from "./NodeFlowOverlay";
import { SpeakerFrameFX } from "./SpeakerFrameFX";
import { TransitionFlash } from "./TransitionFlash";

export type KineticNeonProps = {
  readonly segments: readonly VisualSegment[];
  readonly captions: readonly Caption[];
  readonly alertWords: readonly string[];
  readonly highlightWords: readonly string[];
};

export const KineticNeonComposition: React.FC<KineticNeonProps> = ({
  segments,
  captions,
  alertWords,
  highlightWords,
}) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0F0E" }}>
      {/* Continuous source video + audio with dynamic zoom per segment */}
      <DynamicSpeakerVideo segments={segments} />

      {/* Subtle dark-neon vignette, safe-zone fades, progress rail & timestamp */}
      <SpeakerFrameFX />

      {/* Visual overlays & cutaways (Patterns A, B, C) */}
      {segments.map((seg) => {
        const from = Math.round(seg.startSec * fps);
        const durationInFrames = Math.max(
          15,
          Math.round((seg.endSec - seg.startSec) * fps),
        );

        return (
          <Sequence
            key={seg.id}
            name={`${seg.id} (${seg.pattern})`}
            from={from}
            durationInFrames={durationInFrames}
          >
            {seg.pattern === "A" && seg.headline ? (
              <KineticBadge
                eyebrow={seg.eyebrow}
                headline={seg.headline}
                highlight={seg.highlight}
                tone={seg.tone}
                position={seg.position ?? "top"}
                size={seg.badgeSize ?? "lg"}
              />
            ) : null}

            {seg.pattern === "B" && seg.nodes && seg.nodes.length > 0 ? (
              <NodeFlowOverlay
                tag={seg.nodeTag ?? "FRAMEWORK"}
                heading={seg.nodeHeading ?? ""}
                nodes={seg.nodes}
                tone={seg.tone}
                backdropMode={seg.nodeBackdrop ?? "overlay"}
              />
            ) : null}

            {seg.pattern === "C" && seg.bars && seg.bars.length > 0 ? (
              <DataChartCutaway
                tag={seg.chartTag ?? "DATA & FAKTA"}
                title={seg.chartTitle ?? ""}
                heroPrefix={seg.heroPrefix}
                heroFrom={seg.heroFrom ?? 0}
                heroTo={seg.heroTo ?? 0}
                heroSuffix={seg.heroSuffix}
                heroCaption={seg.heroCaption ?? ""}
                decimals={seg.heroDecimals}
                bars={seg.bars}
                tone={seg.tone}
              />
            ) : null}

            {seg.sfx.whoosh ? (
              <Sequence durationInFrames={14} layout="none">
                <TransitionFlash tone={seg.tone} />
              </Sequence>
            ) : null}
          </Sequence>
        );
      })}

      {/* Word-level Indonesian auto-subtitles (always on top in bottom safe zone) */}
      <KineticCaptions
        captions={captions}
        alertWords={alertWords}
        highlightWords={highlightWords}
        maxWordsPerGroup={4}
      />

      {/* SFX Audio Layer — separate sequences with full natural durations */}
      {segments.map((seg) => {
        const from = Math.round(seg.startSec * fps);
        const popDelay = seg.sfx.popDelayFrames ?? (seg.pattern === "B" ? 6 : 2);

        return (
          <React.Fragment key={`sfx-${seg.id}`}>
            {seg.sfx.whoosh ? (
              <Sequence
                name={`Whoosh ${seg.id}`}
                from={from}
                durationInFrames={Math.ceil(0.65 * fps)}
                layout="none"
              >
                <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.4} />
              </Sequence>
            ) : null}

            {seg.sfx.pop ? (
              <Sequence
                name={`Pop ${seg.id}`}
                from={from + popDelay}
                durationInFrames={Math.ceil(0.8 * fps)}
                layout="none"
              >
                <Audio src={staticFile("sfx/pop.mp3")} volume={0.35} />
              </Sequence>
            ) : null}

            {seg.sfx.bassDrop ? (
              <Sequence
                name={`Bass ${seg.id}`}
                from={from}
                durationInFrames={Math.ceil(2.65 * fps)}
                layout="none"
              >
                <Audio src={staticFile("sfx/bass-drop.mp3")} volume={0.45} />
              </Sequence>
            ) : null}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
