import React from 'react';
import {loadFont as loadCairo} from '@remotion/google-fonts/Cairo';
import {loadFont as loadNunito} from '@remotion/google-fonts/Nunito';
export const cairo = loadCairo('normal', {weights: ['600', '800'], subsets: ['arabic', 'latin']}).fontFamily;
export const nunito = loadNunito('normal', {weights: ['600', '800'], subsets: ['latin']}).fontFamily;
export const C = {navy: '#0f1b2d', navy2: '#1c3150', gold: '#e6b84a', cream: '#f6efdc', dim: 'rgba(246,239,220,0.38)', green: '#4ade80', red: '#ef4444'};
export const isAr = (s: string) => /[\u0600-\u06FF]/.test(s);
export const Wordmark: React.FC<{size?: number}> = ({size = 40}) => (
  <div style={{fontFamily: nunito, fontWeight: 800, fontSize: size, color: C.cream, letterSpacing: 1, direction: 'ltr'}}>
    Zeile<span style={{color: C.gold}}>•</span>Zeile
  </div>
);
export const Avatar: React.FC<{who: 'A' | 'B'; size?: number; active?: boolean}> = ({who, size = 220, active = true}) => {
  const skin = who === 'A' ? '#f2c9a5' : '#d9a37a';
  const shirt = who === 'A' ? '#c0504d' : '#2f7fb8';
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{opacity: active ? 1 : 0.55}}>
      <circle cx="100" cy="100" r="98" fill={C.navy2} stroke={active ? C.gold : 'transparent'} strokeWidth="5" />
      <clipPath id={'cl' + who}><circle cx="100" cy="100" r="95" /></clipPath>
      <g clipPath={`url(#cl${who})`}>
        <path d="M30 210 Q40 150 100 145 Q160 150 170 210Z" fill={shirt} />
        <rect x="88" y="120" width="24" height="32" fill={skin} />
        {who === 'A' ? (
          <>
            <path d="M52 100 Q50 40 100 38 Q150 40 148 100 L150 150 Q130 150 128 120 L72 120 Q70 150 50 150Z" fill="#5a3a22" />
            <ellipse cx="100" cy="95" rx="38" ry="46" fill={skin} />
            <path d="M60 84 Q70 48 100 50 Q135 50 140 84 Q110 62 60 84Z" fill="#5a3a22" />
          </>
        ) : (
          <>
            <ellipse cx="100" cy="95" rx="38" ry="46" fill={skin} />
            <path d="M60 88 Q58 42 100 42 Q142 42 140 88 Q120 62 100 64 Q80 62 60 88Z" fill="#1d1d1d" />
            <path d="M64 108 Q70 146 100 148 Q130 146 136 108 Q124 128 100 128 Q76 128 64 108Z" fill="#2a2a2a" />
          </>
        )}
        <circle cx="86" cy="94" r="4.5" fill="#222" />
        <circle cx="114" cy="94" r="4.5" fill="#222" />
        <path d="M88 118 Q100 126 112 118" stroke="#7a3a2a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};
