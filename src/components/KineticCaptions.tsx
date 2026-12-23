import React, { useMemo } from "react";
import type { Caption } from "@remotion/captions";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SPRING_CONFIG } from "../styles/theme";

type Props = {
  readonly captions: readonly Caption[];
  readonly alertWords?: readonly string[];
  readonly highlightWords?: readonly string[];
  readonly maxWordsPerGroup?: number;
};

type WordGroup = {
  readonly words: readonly Caption[];
  readonly startMs: number;
  readonly endMs: number;
};

const normalizeWord = (raw: string) =>
  raw
    .toLowerCase()
    .replace(/[^a-z0-9]/gi, "");

export const KineticCaptions: React.FC<Props> = ({
  captions,
  alertWords = [],
  highlightWords = [],
  maxWordsPerGroup = 4,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const alertSet = useMemo(
    () => new Set(alertWords.map(normalizeWord)),
    [alertWords],
  );
  const highlightSet = useMemo(
    () => new Set(highlightWords.map(normalizeWord)),
    [highlightWords],
  );

  const groups = useMemo<WordGroup[]>(() => {
    const out: WordGroup[] = [];
    let buf: Caption[] = [];

    for (let i = 0; i < captions.length; i++) {
      const cap = captions[i];
      if (!cap.text.trim()) continue;
      buf.push(cap);

      const next = captions[i + 1];
      const gap = next ? next.startMs - cap.endMs : 9999;
      const endsSentence = /[.!?]$/.test(cap.text.trim());
      const tooLong = buf.length >= maxWordsPerGroup;
      const chars = buf.map((w) => w.text.trim()).join(" ").length;

      if (endsSentence || tooLong || gap > 550 || chars >= 24 || !next) {
        out.push({
          words: buf,
          startMs: buf[0].startMs,
          endMs: Math.max(buf[buf.length - 1].endMs, buf[0].startMs + 280),
        });
        buf = [];
      }
    }
    return out;
  }, [captions, maxWordsPerGroup]);

  const activeGroup = groups.find(
    (g, idx) =>
      currentMs >= g.startMs - 40 &&
      currentMs <= (groups[idx + 1] ? Math.min(g.endMs + 280, groups[idx + 1].startMs - 10) : g.endMs + 450),
  );

  if (!activeGroup) {
    return null;
  }

  const groupStartFrame = (activeGroup.startMs / 1000) * fps;
  const groupEnter = spring({
    frame: Math.max(0, frame - groupStartFrame),
    fps,
    config: SPRING_CONFIG,
  });

  const groupScale = interpolate(groupEnter, [0, 1], [0.9, 1]);
  const groupY = interpolate(groupEnter, [0, 1], [18, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 44,
        right: 44,
        bottom: 248,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px 22px",
          padding: "16px 30px",
          borderRadius: 22,
          backgroundColor: "rgba(11, 15, 14, 0.84)",
          border: `1.5px solid rgba(163, 255, 18, 0.35)`,
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.72), 0 0 24px rgba(163, 255, 18, 0.12)",
          maxWidth: 960,
          scale: `${groupScale}`,
          translate: `0px ${groupY}px`,
        }}
      >
        {activeGroup.words.map((word, idx) => {
          const clean = normalizeWord(word.text);
          const isAlert = alertSet.has(clean);
          const isKey = highlightSet.has(clean);
          const isActive =
            currentMs >= word.startMs - 30 && currentMs <= word.endMs + 90;
          const isPast = currentMs > word.endMs + 90;

          const wordStartFrame = (word.startMs / 1000) * fps;
          const pop = isActive
            ? spring({
                frame: Math.max(0, frame - wordStartFrame),
                fps,
                config: SPRING_CONFIG,
              })
            : 0;
          const wordScale = isActive
            ? interpolate(pop, [0, 1], [1.0, 1.09])
            : 1;

          let color: string = COLORS.text;
          let textShadow = "0 3px 10px rgba(0, 0, 0, 0.85)";
          if (isActive) {
            color = isAlert ? COLORS.alert : COLORS.accent;
            textShadow = isAlert
              ? "0 0 22px rgba(255, 59, 48, 0.75)"
              : "0 0 22px rgba(163, 255, 18, 0.7)";
          } else if (isAlert && isPast) {
            color = COLORS.alert;
          } else if (isKey && isPast) {
            color = COLORS.accent;
          } else if (!isPast) {
            color = "rgba(255, 255, 255, 0.72)";
          }

          return (
            <span
              key={`${word.startMs}-${idx}`}
              style={{
                display: "inline-block",
                fontFamily: FONTS.heading,
                fontSize: 46,
                fontWeight: 900,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                color,
                textShadow,
                scale: `${wordScale}`,
              }}
            >
              {word.text.trim()}
            </span>
          );
        })}
      </div>
    </div>
  );
};
