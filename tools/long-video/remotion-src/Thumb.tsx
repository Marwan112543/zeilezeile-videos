import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, AR, DE} from './common';
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(135deg, ${C.navy}, ${C.navy2})`, fontFamily: DE}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1280, height: 26, display: 'flex'}}>
      <div style={{flex: 1, background: '#111'}} /><div style={{flex: 1, background: '#d00'}} /><div style={{flex: 1, background: '#ffce00'}} />
    </div>
    <div style={{position: 'absolute', top: 70, left: 60, fontWeight: 700, fontSize: 48, color: C.cream, direction: 'ltr'}}>Zeile<span style={{display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: C.gold, margin: '0 5px', verticalAlign: 'middle'}} />Zeile</div>
    <div dir="rtl" style={{position: 'absolute', top: 160, left: 60, width: 1160, fontFamily: AR, fontWeight: 700, fontSize: 120, lineHeight: 1.3, whiteSpace: 'nowrap', color: C.cream, textAlign: 'right'}}>
      مقابلة عمل <span style={{color: C.gold}}>بالألماني</span>
    </div>
    <div dir="rtl" style={{position: 'absolute', top: 340, left: 60, width: 1160, fontFamily: AR, fontWeight: 700, fontSize: 56, color: C.gold, textAlign: 'right'}}>محادثة كاملة + جمل جاهزة + اختبار</div>
    <div style={{position: 'absolute', bottom: 70, left: 60, background: C.gold, color: C.navy, fontWeight: 700, fontSize: 92, padding: '6px 40px', borderRadius: 24, direction: 'ltr'}}>Bewerbungsgespräch</div>
    <div style={{position: 'absolute', bottom: 22, right: 40, fontSize: 28, color: C.cream, opacity: 0.8}}>B1 · DTZ · zeilezeile.online</div>
  </AbsoluteFill>
);
