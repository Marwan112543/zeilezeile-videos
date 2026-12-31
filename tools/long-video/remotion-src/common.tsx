import React from 'react';
import {spring, interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill} from 'remotion';
export const C = {navy: '#0f1b2d', navy2: '#1c3150', navy3: '#27426b', gold: '#e6b84a', cream: '#f6efe0', green: '#3ecf8e', red: '#ff6b6b'};
export const AR = "'Cairo', sans-serif";
export const DE = "'Cairo', 'Helvetica Neue', Arial, sans-serif";

export const Background: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navy2} 100%)`}}>
    <svg width="1920" height="1080" style={{position: 'absolute', opacity: 0.07}}>
      {Array.from({length: 18}).map((_, i) => (
        <circle key={i} cx={(i * 337) % 1920} cy={(i * 211) % 1080} r={40 + (i % 5) * 28} fill="none" stroke={C.gold} strokeWidth={2} />
      ))}
    </svg>
  </AbsoluteFill>
);

export const Wordmark: React.FC<{size?: number}> = ({size = 44}) => (
  <div style={{fontFamily: DE, fontWeight: 700, fontSize: size, color: C.cream, letterSpacing: 1, direction: 'ltr'}}>
    Zeile<span style={{display: 'inline-block', width: size * 0.2, height: size * 0.2, borderRadius: '50%', background: C.gold, margin: `0 ${size * 0.08}px`, verticalAlign: 'middle'}} />Zeile
  </div>
);

export const useSpring = (delay = 0, damping = 14) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, stiffness: 120}});
};

export const pop = (t: number, at: number, fps = 30) =>
  spring({frame: Math.round((t - at) * fps), fps, config: {damping: 13, stiffness: 140}});

// word-by-word highlight, weights by character length
export const Words: React.FC<{text: string; t0: number; t1: number; t: number; size: number}> = ({text, t0, t1, t, size}) => {
  const words = text.split(' ');
  const total = words.reduce((s, w) => s + w.length + 1.5, 0);
  let acc = 0;
  return (
    <div dir="ltr" lang="de" style={{fontFamily: DE, fontWeight: 700, fontSize: size, lineHeight: 1.25, color: C.cream, display: 'flex', flexWrap: 'wrap', gap: `0 ${size * 0.28}px`}}>
      {words.map((w, i) => {
        const a = t0 + ((t1 - t0) * acc) / total;
        acc += w.length + 1.5;
        const b = t0 + ((t1 - t0) * acc) / total;
        const active = t >= a && t < b;
        const done = t >= b;
        return (
          <span key={i} style={{
            opacity: done || active ? 1 : t < t0 ? 0.85 : 0.5,
            color: active ? C.navy : C.cream,
            background: active ? C.gold : 'transparent',
            borderRadius: 10, padding: '0 8px', margin: '0 -8px',
            transform: active ? 'scale(1.06)' : 'none', display: 'inline-block',
          }}>{w}</span>
        );
      })}
    </div>
  );
};

export const ArText: React.FC<{text: string; size: number; color?: string; align?: any; weight?: number}> = ({text, size, color = C.gold, align = 'right', weight = 700}) => (
  <div dir="rtl" lang="ar" style={{fontFamily: AR, fontWeight: weight, fontSize: size, lineHeight: 1.5, color, textAlign: align}}>{text}</div>
);

// ---------- Avatars ----------
export const Avatar: React.FC<{who: 'A' | 'B'; speaking: boolean; t: number; size?: number}> = ({who, speaking, t, size = 220}) => {
  const mouth = speaking ? 6 + Math.abs(Math.sin(t * 14)) * 12 : 3;
  const bob = speaking ? Math.sin(t * 8) * 4 : 0;
  const fem = who === 'A';
  return (
    <div style={{width: size, textAlign: 'center', transform: `translateY(${bob}px) scale(${speaking ? 1.06 : 0.94})`, opacity: speaking ? 1 : 0.62}}>
      <svg viewBox="0 0 200 220" width={size} height={size * 1.1}>
        <circle cx="100" cy="110" r="98" fill={speaking ? C.navy3 : C.navy2} stroke={speaking ? C.gold : 'none'} strokeWidth="5" />
        <clipPath id={`c${who}`}><circle cx="100" cy="110" r="95" /></clipPath>
        <g clipPath={`url(#c${who})`}>
          <path d="M20 220 Q30 160 100 155 Q170 160 180 220Z" fill={fem ? '#2a9d8f' : '#e9a23b'} />
          <rect x="86" y="130" width="28" height="34" fill={fem ? '#e8b894' : '#c98f66'} />
          {fem && <ellipse cx="100" cy="62" rx="50" ry="40" fill="#5a3825" />}
          {fem && <circle cx="100" cy="28" r="18" fill="#5a3825" />}
          <ellipse cx="100" cy="98" rx="42" ry="50" fill={fem ? '#f0c4a0' : '#d9a074'} />
          {fem ? <path d="M58 90 Q70 48 100 52 Q130 48 142 90 Q120 66 100 70 Q78 66 58 90Z" fill="#5a3825" />
               : <><path d="M56 88 Q60 44 100 46 Q140 44 144 88 Q124 60 100 62 Q76 60 56 88Z" fill="#1a1a1a" />
                   <path d="M62 112 Q70 150 100 152 Q130 150 138 112 Q124 134 100 134 Q76 134 62 112Z" fill="#1a1a1a" /></>}
          <circle cx="84" cy="96" r="5" fill="#222" /><circle cx="116" cy="96" r="5" fill="#222" />
          <ellipse cx="100" cy={122} rx="11" ry={mouth / 2 + 1} fill="#7a2e2e" />
        </g>
      </svg>
      <div style={{fontFamily: DE, fontWeight: 700, fontSize: 30, color: C.cream, marginTop: 4}}>{fem ? 'Frau Keller' : 'Herr Amin'}</div>
      <div style={{fontFamily: AR, fontSize: 26, color: C.gold}}>{fem ? 'مديرة التوظيف' : 'المتقدّم للوظيفة'}</div>
    </div>
  );
};

export const ProgressBar: React.FC<{p: number}> = ({p}) => (
  <div style={{position: 'absolute', left: 0, bottom: 0, width: 1920, height: 10, background: 'rgba(255,255,255,0.1)'}}>
    <div style={{width: 1920 * p, height: 10, background: C.gold}} />
  </div>
);

export const TopBar: React.FC<{label?: string; sub?: string}> = ({label, sub}) => (
  <div style={{position: 'absolute', top: 0, left: 0, width: 1920, height: 110, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 60px', direction: 'ltr'}}>
    <Wordmark />
    <div style={{textAlign: 'right'}}>
      {label && <div dir="rtl" style={{fontFamily: AR, fontWeight: 700, fontSize: 38, color: C.gold}}>{label}</div>}
      {sub && <div style={{fontFamily: DE, fontSize: 24, color: C.cream, opacity: 0.7}}>{sub}</div>}
    </div>
  </div>
);
