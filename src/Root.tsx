import { Composition } from "remotion";
import { KineticNeonComposition } from "./components/KineticNeonComposition";
import { ALERT_WORDS, CAPTIONS, HIGHLIGHT_WORDS } from "./data/captions";
import {
  VIDEO_DURATION_FRAMES,
  VIDEO_FPS,
  VISUAL_SEGMENTS,
} from "./data/storyboard";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="KineticNeon"
        component={KineticNeonComposition}
        durationInFrames={VIDEO_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={1080}
        height={1920}
        defaultProps={{
          segments: VISUAL_SEGMENTS,
          captions: CAPTIONS,
          alertWords: ALERT_WORDS,
          highlightWords: HIGHLIGHT_WORDS,
        }}
      />
    </>
  );
};
