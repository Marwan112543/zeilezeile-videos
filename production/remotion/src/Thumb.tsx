import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C,cairo,nunito,Wordmark,FlagStripe,Avatar} from './brand';
export const Thumb:React.FC = () => (
  <AbsoluteFill style={{background:`linear-gradient(135deg,${C.navy},${C.navy2})`}}>
    <FlagStripe h={14}/>
    <div style={{position:'absolute',left:20,top:80,width:800,whiteSpace:'nowrap',direction:'rtl',textAlign:'right',fontFamily:cairo,fontWeight:900,fontSize:92,lineHeight:1.3,color:C.cream}}>
      كيف تسجّل <span style={{color:C.gold}}>سكنك</span> <br/>بالألماني؟
    </div>
    <div style={{position:'absolute',left:60,bottom:115,fontFamily:nunito,fontWeight:800,fontSize:78,color:C.gold,direction:'ltr',lineHeight:1.05}}>
      Anmeldung<br/><span style={{color:C.cream,fontSize:60}}>im Bürgeramt</span>
    </div>
    <div style={{position:'absolute',right:50,bottom:90,display:'flex'}}>
      <div style={{marginRight:-40}}><Avatar who="A" size={230}/></div><Avatar who="B" size={230}/>
    </div>
    <div style={{position:'absolute',left:60,bottom:40}}><Wordmark size={40}/></div>
    <div style={{position:'absolute',right:50,top:60,background:C.gold,color:C.navy,fontFamily:cairo,fontWeight:900,fontSize:40,padding:'6px 28px',borderRadius:40}}>B1 · DTZ</div>
  </AbsoluteFill>
);
