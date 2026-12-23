export type SegmentPattern = "A" | "B" | "C";

export type SegmentNode = {
  readonly label: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly metric?: string;
  readonly tone?: "accent" | "alert";
};

export type SegmentBar = {
  readonly label: string;
  readonly value: number;
  readonly displayValue: string;
  readonly tone?: "accent" | "alert" | "muted";
};

export type VisualSegment = {
  readonly id: string;
  readonly startSec: number;
  readonly endSec: number;
  readonly pattern: SegmentPattern;
  readonly tone: "accent" | "alert";
  readonly zoomFrom: number;
  readonly zoomTo: number;
  readonly zoomOriginY?: string;
  readonly sfx: {
    readonly whoosh?: boolean;
    readonly pop?: boolean;
    readonly popDelayFrames?: number;
    readonly bassDrop?: boolean;
  };
  // Pattern A: Talking Head + Kinetic Text
  readonly eyebrow?: string;
  readonly headline?: string;
  readonly highlight?: string;
  readonly position?: "top" | "upper-mid" | "bottom-above-caption";
  readonly badgeSize?: "md" | "lg" | "xl";
  // Pattern B: Node Card Flow
  readonly nodeTag?: string;
  readonly nodeHeading?: string;
  readonly nodeBackdrop?: "overlay" | "full";
  readonly nodes?: readonly SegmentNode[];
  // Pattern C: Full-screen Data / Counter / Bar Chart Cutaway
  readonly chartTag?: string;
  readonly chartTitle?: string;
  readonly heroPrefix?: string;
  readonly heroFrom?: number;
  readonly heroTo?: number;
  readonly heroSuffix?: string;
  readonly heroCaption?: string;
  readonly heroDecimals?: number;
  readonly bars?: readonly SegmentBar[];
};
