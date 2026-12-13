import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AR,DE,C,bgStyle,Wordmark,Flag,Avatar} from './brand';
export const Thumb:React.FC=()=>(
<AbsoluteFill style={bgStyle}>
 <div style={{position:'absolute',top:0,left:0,right:0,height:24,display:'flex',flexDirection:'column'}}><div style={{flex:1,background:'#111'}}/><div style={{flex:1,background:'#d00'}}/><div style={{flex:1,background:'#ffce00'}}/></div>
 <div style={{position:'absolute',left:40,bottom:60}}><Avatar kind="A" size={300} active/></div>
 <div style={{position:'absolute',left:260,bottom:40}}><Avatar kind="B" size={300} active/></div>
 <div style={{position:'absolute',right:50,top:60,width:780,textAlign:'right',direction:'rtl',fontFamily:AR}}>
  <div style={{fontWeight:800,fontSize:88,lineHeight:1.3,color:C.gold}}>محادثة عند الطبيب بالألماني</div>
  <div style={{fontFamily:DE,fontWeight:800,fontSize:110,color:C.cream,direction:'ltr',marginTop:10}}>Beim Arzt</div>
  <div style={{fontWeight:600,fontSize:46,color:C.gold,marginTop:6}}>جمل مهمة · B1 / DTZ</div>
 </div>
 <div style={{position:'absolute',left:50,top:50}}><Wordmark size={48}/></div>
</AbsoluteFill>);
