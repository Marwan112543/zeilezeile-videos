import React from 'react';
import {staticFile,delayRender,continueRender} from 'remotion';
const FONTS:[string,string,string][]=[
['Cairo','cairo-arabic-600-normal.woff2','600'],['Cairo','cairo-arabic-800-normal.woff2','800'],
['Cairo','cairo-latin-600-normal.woff2','600'],['Cairo','cairo-latin-800-normal.woff2','800'],
['NaskhZ','noto-naskh-arabic-arabic-500-normal.woff2','500'],['NaskhZ','noto-naskh-arabic-arabic-700-normal.woff2','700'],
['InterZ','inter-latin-500-normal.woff2','500'],['InterZ','inter-latin-800-normal.woff2','800'],
['InterZ','inter-latin-ext-500-normal.woff2','500'],['InterZ','inter-latin-ext-800-normal.woff2','800']];
const h=delayRender('fonts');
Promise.all(FONTS.map(([f,file,w])=>new FontFace(f,`url(${staticFile('fonts/'+file)})`,{weight:w}).load().then(ff=>{(document as any).fonts.add(ff)}))).then(()=>continueRender(h)).catch(()=>continueRender(h));
export const AR=`Cairo, NaskhZ, sans-serif`;
export const DE=`InterZ, sans-serif`;
export const C={bg1:'#0f1b2d',bg2:'#1c3150',gold:'#e6b84a',cream:'#f6efdc',dim:'#8fa3bf'};
export const bgStyle:React.CSSProperties={background:`radial-gradient(circle at 30% 20%, ${C.bg2}, ${C.bg1} 70%)`};
export const Wordmark:React.FC<{size?:number}>=({size=34})=>(
<div style={{fontFamily:DE,fontWeight:800,fontSize:size,color:C.cream,letterSpacing:1}}>Zeile<span style={{color:C.gold}}>•</span>Zeile</div>);
export const Flag:React.FC<{w:number,h:number}>=({w,h})=>(
<div style={{width:w,height:h,display:'flex',flexDirection:'column',borderRadius:h/3,overflow:'hidden'}}>
<div style={{flex:1,background:'#111'}}/><div style={{flex:1,background:'#d00'}}/><div style={{flex:1,background:'#ffce00'}}/></div>);
export const Avatar:React.FC<{kind:'A'|'B',size:number,active:boolean}>=({kind,size,active})=>{
 const doc=kind==='A';
 return (<svg width={size} height={size} viewBox="0 0 200 200" style={{filter:active?'none':'grayscale(0.6) brightness(0.7)',transform:`scale(${active?1.05:0.95})`}}>
 <circle cx="100" cy="100" r="96" fill={doc?'#2d6a8f':'#8a4f7d'}/>
 {doc? <><path d="M30 190 Q100 120 170 190 Z" fill="#fff"/><path d="M85 140 L100 175 L115 140Z" fill="#2d6a8f"/></> : <><path d="M30 190 Q100 130 170 190 Z" fill="#e6b84a"/></>}
 <circle cx="100" cy="85" r="38" fill="#f1c9a0"/>
 {doc? <path d="M62 80 Q100 30 138 80 Q125 55 100 55 Q75 55 62 80Z" fill="#4a3a2a"/> : <path d="M58 90 Q55 35 100 38 Q145 35 142 90 Q135 55 100 55 Q65 55 58 90Z M58 90 Q50 130 70 140 L70 100Z M142 90 Q150 130 130 140 L130 100Z" fill="#3b2418"/>}
 <circle cx="86" cy="88" r="4" fill="#222"/><circle cx="114" cy="88" r="4" fill="#222"/>
 {doc&&<g fill="none" stroke="#222" strokeWidth="3"><circle cx="86" cy="88" r="11"/><circle cx="114" cy="88" r="11"/><path d="M97 88h6"/></g>}
 <path d="M88 108 Q100 118 112 108" stroke="#a0453a" strokeWidth="4" fill="none" strokeLinecap="round"/>
 </svg>);
};
