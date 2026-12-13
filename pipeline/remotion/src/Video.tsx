import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import TL from './timeline.json';
import {AR,DE,C,bgStyle,Wordmark,Avatar} from './brand';
const T:any=TL;
const rtl:React.CSSProperties={direction:'rtl',unicodeBidi:'plaintext' as any,fontFamily:AR};

const Words:React.FC<{text:string,s:number,e:number,t:number,size:number}>=({text,s,e,t,size})=>{
 const ws=text.split(' ');const tot=ws.reduce((a,w)=>a+w.length+1,0);
 const p=(t-s)/(e-s);let acc=0;
 return <div style={{fontFamily:DE,fontWeight:800,fontSize:size,lineHeight:1.25,color:C.cream,textAlign:'center'}}>
 {ws.map((w,i)=>{const a=acc/tot,b=(acc+w.length+1)/tot;acc+=w.length+1;
  const state=p>=b?'done':p>=a&&p<=1&&t>=s?'on':'todo';
  return <span key={i} style={{marginRight:size*0.28,display:'inline-block',color:state==='on'?C.gold:state==='done'?C.cream:'#9fb0c8',transform:state==='on'?'scale(1.08)':'none'}}>{w}</span>})}
 </div>;
};
const Chip:React.FC<{label:string,t:number,s:number}>=({label,t,s})=>{
 const {fps}=useVideoConfig();const f=Math.max(0,(t-s)*fps);const sp=spring({frame:f,fps,config:{damping:14}});
 return <div style={{position:'absolute',top:36,right:60,transform:`translateX(${(1-sp)*400}px)`,opacity:sp,background:C.gold,color:C.bg1,padding:'10px 34px',borderRadius:40,fontFamily:AR,fontWeight:800,fontSize:44,...{direction:'rtl'}}}>{label}</div>;
};
const Title:React.FC<{t:number,s:number,ar:string,de:string}>=({t,s,ar,de})=>{
 const {fps}=useVideoConfig();const d=t-s; if(d<0||d>2.6) return null;
 const sp=spring({frame:d*fps,fps,config:{damping:12}});const o=interpolate(d,[0,0.3,2.0,2.6],[0,1,1,0]);
 return <AbsoluteFill style={{justifyContent:'center',alignItems:'center',background:'rgba(15,27,45,0.88)',opacity:o}}>
  <div style={{transform:`scale(${0.8+0.2*sp})`,textAlign:'center'}}>
  <div style={{fontFamily:AR,fontWeight:800,fontSize:120,color:C.gold,direction:'rtl'}}>{ar}</div>
  <div style={{fontFamily:DE,fontWeight:500,fontSize:56,color:C.cream,marginTop:10}}>{de}</div></div></AbsoluteFill>;
};
const Gold:React.FC<{children:any,size:number,style?:any}>=({children,size,style})=>
 <div style={{...rtl,fontWeight:600,fontSize:size,color:C.gold,textAlign:'center',lineHeight:1.5,...style}}>{children}</div>;

const Dialogue:React.FC<{t:number,slow:boolean}>=({t,slow})=>{
 const arr:any[]=slow?T.slow:T.dialogue;
 let cur=arr.findIndex((l:any,i:number)=>t<(slow?l.pe:(arr[i+1]?arr[i+1].s:1e9)));if(cur<0)cur=arr.length-1;
 const l=arr[cur];const speaking=t>=l.s&&t<=l.e;const pause=slow&&t>l.e&&t<l.pe;
 const {fps}=useVideoConfig();const sp=spring({frame:Math.max(0,(t-l.s+0.2)*fps),fps,config:{damping:15}});
 const prev=cur>0?arr[cur-1]:null;
 return <AbsoluteFill>
  <div style={{position:'absolute',left:70,top:300}}><Avatar kind="A" size={260} active={l.sp==='A'}/><div style={{fontFamily:AR,color:C.cream,fontSize:40,textAlign:'center',direction:'rtl'}}>الطبيب</div></div>
  <div style={{position:'absolute',right:70,top:300}}><Avatar kind="B" size={260} active={l.sp==='B'}/><div style={{fontFamily:AR,color:C.cream,fontSize:40,textAlign:'center',direction:'rtl'}}>المريضة</div></div>
  <div style={{position:'absolute',left:400,right:400,top:210,height:600,display:'flex',alignItems:'center'}}>
   <div style={{width:'100%',background:l.sp==='A'?'#24456e':'#3b2f5c',border:`4px solid ${C.gold}`,borderRadius:48,padding:'40px 50px',transform:`scale(${0.9+0.1*sp}) translateX(${(l.sp==='A'?-1:1)*(1-sp)*80}px)`,opacity:Math.min(1,sp*1.5),boxShadow:'0 20px 60px rgba(0,0,0,.4)'}}>
    <Words text={l.de} s={l.s} e={l.e} t={t} size={l.de.length>70?52:62}/>
    <div style={{height:3,background:C.gold,opacity:0.4,margin:'26px 80px'}}/>
    <Gold size={l.ar.length>60?44:52}>{l.ar}</Gold>
   </div></div>
  {slow&&<div style={{position:'absolute',bottom:120,width:'100%',textAlign:'center',fontFamily:AR,fontWeight:800,fontSize:60,color:pause?C.bg1:C.dim}}>
    <span style={{background:pause?C.gold:'transparent',padding:'8px 50px',borderRadius:50,border:pause?'none':`2px solid ${C.dim}`,color:pause?C.bg1:C.dim}}>{pause?'ردّدها الآن':'استمع جيداً '}</span></div>}
  {!slow&&<div style={{position:'absolute',bottom:110,width:'100%',textAlign:'center',fontFamily:DE,color:C.dim,fontSize:34}}>{cur+1} / {arr.length}</div>}
 </AbsoluteFill>;
};

const Phrases:React.FC<{t:number}>=({t})=>{
 let k=T.phrases.findIndex((p:any,i:number)=>t<(T.phrases[i+1]?T.phrases[i+1].s:1e9));if(k<0)k=T.phrases.length-1;
 const p=T.phrases[k];const {fps}=useVideoConfig();const sp=spring({frame:Math.max(0,(t-p.s)*fps),fps,config:{damping:14}});
 const gOn=t>=p.gs&&t<=p.ge;const xOn=t>=p.xs;
 return <AbsoluteFill style={{justifyContent:'center',alignItems:'center'}}>
  <div style={{position:'absolute',top:110,left:70,fontFamily:DE,fontWeight:800,fontSize:80,color:C.gold}}>{k+1}<span style={{color:C.dim,fontSize:44}}> / {T.phrases.length}</span></div>
  <div style={{width:1500,padding:'50px 70px',background:'#1c3150',border:`4px solid ${C.gold}`,borderRadius:50,transform:`translateY(${(1-sp)*100}px)`,opacity:sp,textAlign:'center'}}>
   <div style={{fontFamily:DE,fontWeight:800,fontSize:90,color:gOn?C.gold:C.cream,lineHeight:1.2}}>{p.de}</div>
   <Gold size={66} style={{marginTop:14}}>{p.ar}</Gold>
   <div style={{...rtl,fontSize:38,color:C.cream,opacity:t>p.gs?0.9:0,marginTop:26,lineHeight:1.6}}>{p.tip}</div>
   <div style={{opacity:xOn?1:0,marginTop:26,fontFamily:DE,fontSize:46,fontWeight:500,color:t>=p.xs?C.cream:C.dim,borderTop:`2px solid ${C.gold}55`,paddingTop:22}}>
    <span style={{...rtl,fontSize:36,color:C.gold}}>مثال: </span>{p.ex}</div>
  </div></AbsoluteFill>;
};

const Quiz:React.FC<{t:number}>=({t})=>{
 let k=T.quiz.findIndex((q:any,i:number)=>t<(T.quiz[i+1]?T.quiz[i+1].s:1e9));if(k<0)k=T.quiz.length-1;
 const q=T.quiz[k];const counting=t>=q.cs&&t<q.ce;const reveal=t>=q.as_;
 const left=Math.ceil(q.ce-t);const L=['A','B','C'];
 return <AbsoluteFill style={{alignItems:'center'}}>
  <div style={{marginTop:170,...rtl,fontWeight:800,fontSize:64,color:C.gold,textAlign:'center'}}>{q.q}</div>
  {q.pr&&<div style={{fontFamily:DE,fontWeight:800,fontSize:66,color:C.cream,marginTop:14}}>{q.pr}</div>}
  <div style={{display:'flex',gap:36,marginTop:50}}>
   {q.opts.map((o:string,i:number)=>{const ok=reveal&&i===q.ans;const bad=reveal&&i!==q.ans;
    const isDe=/^[A-Za-z]/.test(o);
    return <div key={i} style={{width:520,minHeight:230,padding:30,borderRadius:36,background:ok?'#2e8b57':'#1c3150',border:`4px solid ${ok?'#7be3a5':C.gold}`,opacity:bad?0.35:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',transform:ok?'scale(1.06)':'none'}}>
     <div style={{fontFamily:DE,fontWeight:800,fontSize:70,color:ok?C.cream:C.gold}}>{L[i]}</div>
     <div style={isDe?{fontFamily:DE,fontWeight:800,fontSize:44,color:C.cream,textAlign:'center'}:{...rtl,fontWeight:600,fontSize:46,color:C.cream,textAlign:'center'}}>{o}</div></div>})}
  </div>
  <div style={{position:'absolute',bottom:100,fontFamily:AR,fontWeight:800,fontSize:80,color:reveal?'#7be3a5':C.gold,direction:'rtl'}}>
   {counting?`${left}`:reveal?`✔ الإجابة: ${['أ','ب','ج'][q.ans]}`:'فكّر…'}</div>
 </AbsoluteFill>;
};

export const Video:React.FC=()=>{
 const frame=useCurrentFrame();const {fps}=useVideoConfig();const t=frame/fps;
 const secs=[
  {k:'hook',s:0,e:T.hook_end+0.6,ar:'المقدمة',de:'Einleitung'},
  {k:'dialogue',s:T.dialogue_start,e:T.slow_start,ar:'الحوار كاملاً',de:'Der Dialog'},
  {k:'slow',s:T.slow_start,e:T.phrases[0].s,ar:'ردّد معي',de:'Langsam nachsprechen'},
  {k:'phrases',s:T.phrases[0].s,e:T.quiz[0].s,ar:'جمل مهمة',de:'Wichtige Sätze'},
  {k:'quiz',s:T.quiz[0].s,e:T.outro.s,ar:'اختبار سريع',de:'Quiz'},
  {k:'outro',s:T.outro.s,e:T.total+1,ar:'',de:''}];
 const sec=secs.filter(x=>t>=x.s).pop()!;
 const prog=t/T.total;
 return <AbsoluteFill style={bgStyle}>
  <Audio src={staticFile('audio.m4a')}/>
  <div style={{position:'absolute',top:40,left:60}}><Wordmark/></div>
  {sec.k!=='outro'&&sec.k!=='hook'&&<Chip label={sec.ar} t={t} s={sec.s}/>}
  {sec.k==='hook'&&<AbsoluteFill style={{justifyContent:'center',alignItems:'center'}}>
    <div style={{textAlign:'center',transform:`scale(${spring({frame,fps,config:{damping:12}})})`}}>
     <div style={{...rtl,fontWeight:800,fontSize:130,color:C.gold}}>محادثة عند الطبيب</div>
     <div style={{fontFamily:DE,fontWeight:800,fontSize:100,color:C.cream}}>Beim Arzt</div>
     <div style={{...rtl,fontSize:52,color:C.cream,marginTop:30,opacity:0.9}}>جمل مهمة للعرب في ألمانيا · B1 / DTZ</div>
     {(()=>{const h=T.hook.filter((x:any)=>t>=x.s).pop();return h?<div key={h.s} style={{...rtl,fontSize:44,color:C.gold,marginTop:40,maxWidth:1500,lineHeight:1.6}}>{h.ar}</div>:null})()}
    </div></AbsoluteFill>}
  {sec.k==='dialogue'&&<Dialogue t={t} slow={false}/>}
  {sec.k==='slow'&&<Dialogue t={t} slow={true}/>}
  {sec.k==='phrases'&&<Phrases t={t}/>}
  {sec.k==='quiz'&&<Quiz t={t}/>}
  {sec.k==='outro'&&<AbsoluteFill style={{justifyContent:'center',alignItems:'center'}}><div style={{textAlign:'center'}}>
    <Wordmark size={150}/>
    <div style={{...rtl,fontWeight:800,fontSize:96,color:C.gold,marginTop:50}}>تابع القناة</div>
    <div style={{fontFamily:DE,fontWeight:800,fontSize:64,color:C.cream,marginTop:30}}>https://zeilezeile.online</div></div></AbsoluteFill>}
  {sec.k!=='hook'&&sec.k!=='outro'&&<Title t={t} s={sec.s} ar={sec.ar} de={sec.de}/>}
  <div style={{position:'absolute',bottom:0,left:0,height:10,width:`${prog*100}%`,background:C.gold}}/>
 </AbsoluteFill>;
};
