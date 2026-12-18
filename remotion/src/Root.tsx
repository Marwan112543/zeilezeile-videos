import {Composition, Still} from 'remotion';
import {Main, FPS} from './Main';
import {Thumb} from './Thumb';
import tl from './timeline.json';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Main" component={Main} width={1920} height={1080} fps={FPS}
      durationInFrames={Math.ceil(tl.total * FPS) + FPS} />
    <Still id="Thumb" component={Thumb} width={1280} height={720} />
  </>
);
