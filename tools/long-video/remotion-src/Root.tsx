import React from 'react';
import {Composition, Still} from 'remotion';
import {Video} from './Video';
import {Thumb} from './Thumb';
import tl from './timeline.json';
export const FPS = 30;
export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Video} durationInFrames={Math.ceil(tl.total * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="Thumb" component={Thumb} width={1280} height={720} />
  </>
);
