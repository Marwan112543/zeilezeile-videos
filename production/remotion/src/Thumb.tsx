import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C,cairo,nunito,Wordmark,FlagStripe,Avatar} from './brand';
export const Thumb:React.FC = () => (
  <AbsoluteFill style={{background:`linear-gradient(135deg,${C.navy},${C.navy2})`}}>
    <FlagStripe h={14}/>
    <div style={{position:'absolute',left:20,top:70,width:1000,whiteSpace:'nowrap',direction:'rtl',textAlign:'right',fontFamily:cairo,fontWeight:900,fontSize:120,lineHeight:1.3,color:C.cream}}>
      <span style={{color:C.gold}}>اجتماع الروضة</span> <br/>بالألماني
    </div>
    <div style={{position:'absolute',left:60,bottom:115,fontFamily:nunito,fontWeight:800,fontSize:64,color:C.gold,direction:'ltr',lineHeight:1.05}}>
      Elternabend / Kita<br/><span style={{color:C.cream,fontSize:48}}>Beim Elternabend sprechen</span>
    </div>
    <div style={{position:'absolute',right:50,bottom:90,display:'flex'}}>
      <div style={{marginRight:-40}}><Avatar who="A" size={230}/></div><Avatar who="B" size={230}/>
    </div>
    <div style={{position:'absolute',left:60,bottom:40}}><Wordmark size={40}/></div>
    <div style={{position:'absolute',left:60,top:50,background:C.gold,color:C.navy,fontFamily:cairo,fontWeight:900,fontSize:40,padding:'6px 28px',borderRadius:40}}>B1 · DTZ</div>
  </AbsoluteFill>
);
