import React from "react";
import { Composition, Still } from "remotion";
import { Main } from "./Main";
import { Thumb } from "./Thumb";
import timeline from "./timeline.json";

const FPS = 30;
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Main" component={Main} durationInFrames={Math.ceil((timeline as any).total * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="Thumb" component={Thumb} width={1280} height={720} />
  </>
);
