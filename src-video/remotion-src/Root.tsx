import React from 'react';
import {Composition, Still} from 'remotion';
import {Video} from './Video';
import {Thumb} from './Thumb';
import tl from '../public/timeline.json';
export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Video} width={1920} height={1080} fps={tl.fps}
      durationInFrames={Math.ceil(tl.total * tl.fps) + 25} />
    <Still id="Thumb" component={Thumb} width={1280} height={720} />
  </>
);
