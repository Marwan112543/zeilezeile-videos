import React from 'react';
import {Composition, Still} from 'remotion';
import {Video} from './Video';
const Small:React.FC=()=>(<div style={{width:1280,height:720,overflow:'hidden',position:'relative'}}><div style={{width:1920,height:1080,transform:'scale(0.6666667)',transformOrigin:'0 0'}}><Video/></div></div>);
import {Thumb} from './Thumb';
import TL from './timeline.json';
export const FPS=30;
export const Root:React.FC=()=>(<>
<Composition id="Main" component={Video} durationInFrames={Math.ceil((TL as any).total*FPS)+15} fps={FPS} width={1920} height={1080}/>
<Composition id="Small" component={Small} durationInFrames={Math.ceil((TL as any).total*FPS)+15} fps={FPS} width={1280} height={720}/>
<Still id="Thumb" component={Thumb} width={1280} height={720}/>
</>);
