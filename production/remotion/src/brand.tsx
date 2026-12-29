import React from 'react';
import {staticFile} from 'remotion';
const mk=(fam:string,files:[string,number][])=>files.map(([f,w])=>`@font-face{font-family:'${fam}';font-weight:${w};src:url(${staticFile('fonts/'+f)}) format('woff2');}`).join('');
const css=mk('CairoL',[['cairo-arabic-400-normal.woff2',400],['cairo-arabic-700-normal.woff2',700],['cairo-arabic-900-normal.woff2',900]])
 +mk('CairoL',[['cairo-latin-400-normal.woff2',400],['cairo-latin-700-normal.woff2',700],['cairo-latin-900-normal.woff2',900]])
 +mk('NunitoL',[['nunito-latin-400-normal.woff2',400],['nunito-latin-700-normal.woff2',700],['nunito-latin-800-normal.woff2',800]])
 +mk('NunitoL',[['nunito-latin-ext-400-normal.woff2',400],['nunito-latin-ext-700-normal.woff2',700],['nunito-latin-ext-800-normal.woff2',800]]);
if(typeof document!=='undefined'){const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}
export const cairo='CairoL, sans-serif';
export const nunito='NunitoL, sans-serif';
export const C={navy:'#0f1b2d',navy2:'#1c3150',gold:'#e6b84a',cream:'#f6efdc',dim:'rgba(246,239,220,0.38)',green:'#4cc38a',red:'#e0645c'};
export const Wordmark:React.FC<{size?:number}> = ({size=34}) => (
  <div style={{fontFamily:nunito,fontWeight:800,fontSize:size,color:C.cream,letterSpacing:1,direction:'ltr'}}>
    Zeile<span style={{color:C.gold}}>•</span>Zeile
  </div>
);
export const FlagStripe:React.FC<{h?:number}> = ({h=10}) => (
  <div style={{display:'flex',flexDirection:'column',width:'100%'}}>
    <div style={{height:h,background:'#000'}}/><div style={{height:h,background:'#dd0000'}}/><div style={{height:h,background:'#ffce00'}}/>
  </div>
);
export const Avatar:React.FC<{who:'A'|'B';size?:number;active?:boolean}> = ({who,size=150,active=true}) => {
  const a = who==='A';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{opacity:active?1:0.55,flexShrink:0}}>
      <circle cx="50" cy="50" r="48" fill={a?'#2b4a78':'#6b3f63'} stroke={C.gold} strokeWidth="2.5"/>
      <path d={a?'M18 100 Q50 62 82 100Z':'M16 100 Q50 60 84 100Z'} fill={a?'#e6b84a':'#cfa5c8'}/>
      <rect x="43" y="56" width="14" height="12" rx="5" fill="#e8b98d"/>
      <circle cx="50" cy="42" r="19" fill="#f0c7a0"/>
      {a ? <path d="M30 40 Q32 20 50 21 Q69 20 70 40 Q62 30 50 31 Q38 30 30 40Z" fill="#2a2220"/>
         : <><path d="M29 46 Q26 18 50 19 Q74 18 71 46 Q70 30 50 30 Q30 30 29 46Z" fill="#7b4a2c"/><path d="M29 44 Q27 66 36 70 L36 46Z" fill="#7b4a2c"/><path d="M71 44 Q73 66 64 70 L64 46Z" fill="#7b4a2c"/></>}
      <circle cx="43" cy="44" r="2.2" fill="#2a2220"/><circle cx="57" cy="44" r="2.2" fill="#2a2220"/>
      <path d="M43 52 Q50 58 57 52" stroke="#a5503b" strokeWidth="2" fill="none" strokeLinecap="round"/>
    </svg>
  );
};
// words highlighted in sync with a clip: progress 0..1
export const Words:React.FC<{text:string;progress:number;size:number;color?:string;hi?:string}> = ({text,progress,size,color=C.cream,hi=C.gold}) => {
  const words=text.split(' ');
  const total=words.reduce((s,w)=>s+w.length+1,0);
  let acc=0;
  return (
    <div style={{fontFamily:nunito,fontWeight:700,fontSize:size,lineHeight:1.3,direction:'ltr',display:'flex',flexWrap:'wrap',gap:`0 ${size*0.28}px`}}>
      {words.map((w,i)=>{
        const s=acc/total; acc+=w.length+1; const e=acc/total;
        const cur=progress>=s && progress<e; const done=progress>=e;
        return <span key={i} style={{color:cur?C.navy:(done?color:C.dim),background:cur?hi:'transparent',borderRadius:10,padding:'0 8px',margin:'0 -8px'}}>{w}</span>;
      })}
    </div>
  );
};
export const Ar:React.FC<{children:React.ReactNode;size:number;color?:string;weight?:number;style?:React.CSSProperties}> = ({children,size,color=C.gold,weight=700,style}) => (
  <div style={{fontFamily:cairo,fontWeight:weight,fontSize:size,color,direction:'rtl',textAlign:'center',lineHeight:1.5,...style}}>{children}</div>
);
