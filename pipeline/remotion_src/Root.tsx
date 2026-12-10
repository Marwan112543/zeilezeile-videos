import { Composition, Still } from "remotion";
import { Main } from "./Composition";
import { Thumb } from "./Thumb";
import tl from "./timeline.json";

export const FPS = 30;
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Main"
      component={Main}
      durationInFrames={Math.ceil((tl.total + 1) * FPS)}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Still id="Thumb" component={Thumb} width={1280} height={720} />
  </>
);
