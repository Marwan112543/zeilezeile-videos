import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, cairo, nunito, Avatar, Wordmark} from './brand';
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(135deg, ${C.navy}, ${C.navy2})`, fontFamily: cairo}}>
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 26, display: 'flex', flexDirection: 'column'}}>
      <div style={{flex: 1, background: '#111'}} /><div style={{flex: 1, background: '#dd0000'}} /><div style={{flex: 1, background: '#ffce00'}} />
    </div>
    <div style={{position: 'absolute', left: 70, top: 40}}><Wordmark size={46} /></div>
    <div style={{position: 'absolute', right: 70, left: 70, top: 120, textAlign: 'right', direction: 'rtl'}}>
      <div style={{fontSize: 116, fontWeight: 800, color: C.cream, lineHeight: 1.25}}>كيف تحجز موعدًا</div>
      <div style={{fontSize: 116, fontWeight: 800, color: C.gold, lineHeight: 1.25}}>بالهاتف بالألمانية؟</div>
    </div>
    <div style={{position: 'absolute', left: 70, bottom: 50, fontFamily: nunito, fontWeight: 800, fontSize: 72, color: C.cream, direction: 'ltr'}}>
      <div style={{background: C.gold, color: C.navy, padding: '6px 28px', borderRadius: 18, display: 'inline-block'}}>Termin vereinbaren</div>
    </div>
    <div style={{position: 'absolute', right: 60, bottom: 40, display: 'flex', gap: 10}}>
      <Avatar who="A" size={190} /><Avatar who="B" size={190} />
    </div>
  </AbsoluteFill>
);
