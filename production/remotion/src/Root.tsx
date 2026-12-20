import React from 'react';
import {Composition, Still} from 'remotion';
import {Video} from './Video';
import {Thumb} from './Thumb';
import timeline from '../timeline.json';
const FPS=30;
export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Video} width={1920} height={1080} fps={FPS}
      durationInFrames={Math.ceil(timeline.total*FPS)+15} />
    <Still id="Thumb" component={Thumb} width={1280} height={720} />
  </>
);
