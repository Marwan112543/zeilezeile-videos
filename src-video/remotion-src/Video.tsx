import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import tl from '../public/timeline.json';
import {C, cairo, nunito, isAr, Wordmark, Avatar} from './brand';

const Words: React.FC<{text: string; f: number; size: number; align?: 'center' | 'left'}> = ({text, f, size}) => {
  const words = text.split(' ');
  const tot = text.replace(/ /g, '').length;
  let acc = 0;
  return (
    <div style={{fontFamily: nunito, fontWeight: 800, fontSize: size, lineHeight: 1.3, textAlign: 'center', direction: 'ltr'}}>
      {words.map((w, i) => {
        const s = acc / tot; acc += w.length; const e = acc / tot;
        const state = f >= e ? 'done' : f >= s ? 'now' : 'todo';
        return (
          <span key={i} style={{color: state === 'now' ? C.gold : state === 'done' ? C.cream : C.dim,
            textShadow: state === 'now' ? '0 0 24px rgba(230,184,74,0.55)' : 'none'}}>{w}{' '}</span>
        );
      })}
    </div>
  );
};
const Ar: React.FC<{text: string; size: number; color?: string; style?: React.CSSProperties}> = ({text, size, color = C.gold, style}) => (
  <div style={{fontFamily: cairo, fontWeight: 600, fontSize: size, color, direction: 'rtl', textAlign: 'center', lineHeight: 1.5, ...style}}>{text}</div>
);
const useIn = (delay = 0) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping: 16, stiffness: 110}});
};

const Hook: React.FC = () => {
  const a = useIn(5), b = useIn(40), c = useIn(80);
  const mk = (p: number): React.CSSProperties => ({opacity: p, transform: `translateY(${(1 - p) * 40}px)`});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 36}}>
      <div style={mk(a)}><Ar text="كيف تحجز موعدًا بالهاتف بالألمانية؟" size={92} color={C.cream} style={{fontWeight: 800}} /></div>
      <div style={{...mk(b), fontFamily: nunito, fontWeight: 800, fontSize: 84, color: C.gold, direction: 'ltr'}}>Termin am Telefon vereinbaren</div>
      <div style={{...mk(c), background: C.navy2, padding: '28px 50px', borderRadius: 28, border: `3px solid ${C.gold}`}}>
        <Ar text="في نهاية الفيديو ستقول بثقة:" size={48} color={C.cream} />
        <div style={{fontFamily: nunito, fontWeight: 800, fontSize: 66, color: C.gold, textAlign: 'center', direction: 'ltr'}}>„Ich möchte einen Termin vereinbaren.“</div>
      </div>
    </AbsoluteFill>
  );
};
const Chapter: React.FC<{n: number; ar: string; de: string}> = ({n, ar, de}) => {
  const p = useIn(2), q = useIn(12);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 30}}>
      <div style={{transform: `scale(${p})`, width: 190, height: 190, borderRadius: 95, background: C.gold, color: C.navy, fontFamily: nunito, fontWeight: 800, fontSize: 120, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>{n - 1}</div>
      <div style={{opacity: q, transform: `translateX(${(1 - q) * -120}px)`}}><Ar text={ar} size={110} color={C.cream} style={{fontWeight: 800}} /></div>
      <div style={{opacity: q, fontFamily: nunito, fontWeight: 600, fontSize: 60, color: C.gold}}>{de}</div>
    </AbsoluteFill>
  );
};
const dlg = tl.cards.filter((c: any) => c.kind === 'line' && c.mode === 'normal');
const Line: React.FC<any> = (c) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / fps;
  const pop = useIn(0);
  const f = Math.max(0, Math.min(1, (t - c.a0) / c.ad));
  const hist = c.mode === 'normal' ? dlg.filter((d: any) => d.idx < c.idx && d.idx >= c.idx - 2) : [];
  const inPause = c.mode === 'slow' && t >= c.pause0;
  const left = c.spk === 'A';
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 85, left: 80, right: 80, display: 'flex', flexDirection: 'column', gap: 10}}>
        {hist.map((h: any) => (
          <div key={h.idx} style={{alignSelf: h.spk === 'A' ? 'flex-start' : 'flex-end', maxWidth: 1100, background: 'rgba(28,49,80,0.8)', borderRadius: 24, padding: '10px 28px', fontFamily: nunito, fontWeight: 600, fontSize: 34, color: C.dim, direction: 'ltr'}}>{h.de}</div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 70, top: 450}}><Avatar who="A" active={left} size={230} /></div>
      <div style={{position: 'absolute', right: 70, top: 450}}><Avatar who="B" active={!left} size={230} /></div>
      <div style={{position: 'absolute', left: 340, right: 340, top: 350, transform: `scale(${0.9 + 0.1 * pop})`, opacity: pop}}>
        <div style={{background: C.navy2, border: `4px solid ${left ? C.gold : '#4aa3e6'}`, borderRadius: 40, padding: '40px 48px', boxShadow: '0 20px 60px rgba(0,0,0,.4)'}}>
          <Words text={c.de} f={inPause ? 1 : f} size={c.de.length > 70 ? 56 : 66} />
          <div style={{height: 22}} />
          <Ar text={c.ar} size={c.de.length > 70 ? 46 : 52} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 285, textAlign: 'center', fontFamily: cairo, fontWeight: 800, fontSize: 38, color: C.gold}}>
        {c.mode === 'slow' ? '🐢 السرعة البطيئة' : (left ? 'الاستقبال · Rezeption' : 'كريم · Karim')}
      </div>
      {inPause && (() => {
        const rem = Math.max(0, c.pause - (t - c.pause0));
        const pulse = 1 + 0.06 * Math.sin(frame / 4);
        return (
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 90, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 36}}>
            <div style={{transform: `scale(${pulse})`, background: C.gold, color: C.navy, fontFamily: cairo, fontWeight: 800, fontSize: 84, padding: '10px 70px', borderRadius: 60}}>🎤 ردّدها</div>
            <div style={{width: 110, height: 110, borderRadius: 55, border: `8px solid ${C.gold}`, color: C.cream, fontFamily: nunito, fontWeight: 800, fontSize: 64, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>{Math.ceil(rem)}</div>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};
const Phrase: React.FC<any> = (c) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / fps; const p = useIn(0);
  const s2 = spring({frame: frame - c.t2 * fps, fps, config: {damping: 16}});
  const s3 = spring({frame: frame - c.t3 * fps, fps, config: {damping: 16}});
  const f1 = Math.max(0, Math.min(1, (t - c.t1) / c.d1));
  const f3 = Math.max(0, Math.min(1, (t - c.t3) / c.d3));
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 34, padding: '0 120px'}}>
      <div style={{position: 'absolute', top: 120, right: 100, fontFamily: nunito, fontWeight: 800, fontSize: 44, color: C.gold}}>{c.idx + 1} / {c.n}</div>
      <div style={{opacity: p, transform: `scale(${0.85 + 0.15 * p})`, background: C.navy2, border: `4px solid ${C.gold}`, borderRadius: 36, padding: '34px 70px'}}>
        <Words text={c.de} f={f1} size={c.de.length > 28 ? 80 : 96} />
      </div>
      <div style={{opacity: s2, transform: `translateY(${(1 - s2) * 30}px)`, maxWidth: 1500}}><Ar text={c.ar} size={50} color={C.cream} /></div>
      <div style={{opacity: s3, transform: `translateY(${(1 - s3) * 30}px)`, borderTop: `3px solid ${C.gold}`, paddingTop: 26, maxWidth: 1500}}>
        <div style={{fontFamily: cairo, fontSize: 34, color: C.gold, textAlign: 'center', direction: 'rtl'}}>مثال</div>
        <Words text={c.ex} f={f3} size={56} />
      </div>
    </AbsoluteFill>
  );
};
const Quiz: React.FC<any> = (c) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / fps;
  const qs = useIn(0);
  const cd = t >= c.cd0 && t < c.ans_t ? Math.ceil(c.ans_t - 0.2 - t) : null;
  const reveal = t >= c.ans_t;
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 110, gap: 20}}>
      <div style={{fontFamily: nunito, fontWeight: 800, fontSize: 40, color: C.gold}}>Quiz {c.idx + 1} / {c.n}</div>
      <div style={{opacity: qs, transform: `translateY(${(1 - qs) * -30}px)`, maxWidth: 1600}}><Ar text={c.q.split('|')[0]} size={70} color={C.cream} style={{fontWeight: 800}} />
        {c.q.includes('|') && <div style={{fontFamily: nunito, fontWeight: 800, fontSize: 64, color: C.gold, textAlign: 'center', direction: 'ltr'}}>{c.q.split('|')[1]}</div>}</div>
      {c.opts.map((o: string, j: number) => {
        const sj = spring({frame: frame - c.optT[j] * fps, fps, config: {damping: 15}});
        const ok = reveal && j === c.c; const bad = reveal && j !== c.c;
        const ar = isAr(o);
        return (
          <div key={j} style={{opacity: Math.min(1, sj) * (bad ? 0.3 : 1), transform: `translateX(${(1 - sj) * 200}px)`, width: 1500, display: 'flex', alignItems: 'center', gap: 30, background: ok ? 'rgba(74,222,128,.18)' : C.navy2, border: `4px solid ${ok ? C.green : C.gold}`, borderRadius: 30, padding: '16px 36px', flexDirection: ar ? 'row-reverse' : 'row'}}>
            <div style={{width: 80, height: 80, borderRadius: 40, background: ok ? C.green : C.gold, color: C.navy, fontFamily: nunito, fontWeight: 800, fontSize: 54, display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0}}>{'ABC'[j]}</div>
            <div style={{flex: 1, fontFamily: ar ? cairo : nunito, fontWeight: 600, fontSize: ar ? 52 : 50, color: C.cream, direction: ar ? 'rtl' : 'ltr', textAlign: ar ? 'right' : 'left'}}>{o}</div>
            {ok && <div style={{fontSize: 60, color: C.green}}>✔</div>}
          </div>
        );
      })}
      {cd !== null && (
        <div style={{position: 'absolute', right: 120, bottom: 110, width: 150, height: 150, borderRadius: 75, border: `10px solid ${C.gold}`, color: C.cream, fontFamily: nunito, fontWeight: 800, fontSize: 96, display: 'flex', justifyContent: 'center', alignItems: 'center', transform: `scale(${1 + 0.15 * Math.max(0, 1 - ((t - c.cd0) % 1) * 4)})`}}>{cd}</div>
      )}
    </AbsoluteFill>
  );
};
const Outro: React.FC = () => {
  const a = useIn(5), b = useIn(30), c = useIn(55);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 36}}>
      <div style={{transform: `scale(${a})`}}><Wordmark size={170} /></div>
      <div style={{opacity: b, transform: `translateY(${(1 - b) * 30}px)`, background: C.gold, color: C.navy, borderRadius: 60, padding: '8px 80px'}}><Ar text="تابع القناة" size={96} color={C.navy} style={{fontWeight: 800}} /></div>
      <div style={{opacity: c, fontFamily: nunito, fontWeight: 800, fontSize: 64, color: C.cream}}>https://zeilezeile.online</div>
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const chapter = [...tl.chapters].reverse().find((c: any) => frame / fps >= c[0]);
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, ${C.navy2}, ${C.navy} 70%)`}}>
      <Audio src={staticFile('audio.m4a')} />
      {tl.cards.map((c: any, i: number) => (
        <Sequence key={i} from={Math.round(c.start * fps)} durationInFrames={Math.round(c.dur * fps)}>
          {c.kind === 'hook' && <Hook />}
          {c.kind === 'chapter' && <Chapter {...c} />}
          {c.kind === 'line' && <Line {...c} />}
          {c.kind === 'phrase' && <Phrase {...c} />}
          {c.kind === 'quiz' && <Quiz {...c} />}
          {c.kind === 'outro' && <Outro />}
        </Sequence>
      ))}
      <div style={{position: 'absolute', left: 50, top: 36}}><Wordmark size={40} /></div>
      {chapter && <div style={{position: 'absolute', right: 50, top: 28, fontFamily: cairo, fontWeight: 600, fontSize: 36, color: C.gold, direction: 'rtl'}}>{chapter[1]}</div>}
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 10, width: `${(frame / (tl.total * fps)) * 100}%`, background: C.gold}} />
    </AbsoluteFill>
  );
};
