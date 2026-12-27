import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import timeline from '../timeline.json';
import {Ar, Avatar, C, FlagStripe, Wordmark, Words, cairo, nunito} from './brand';

const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const T: any = timeline;

const prog = (now: number, t: number, d: number) => Math.min(1, Math.max(0, (now - t) / d));

const Bg: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 30% 20%, ${C.navy2}, ${C.navy} 70%)`}}>
      <div style={{position: 'absolute', top: 0, left: 0, right: 0}}><FlagStripe h={6} /></div>
      <div style={{position: 'absolute', top: 36, left: 56}}><Wordmark /></div>
      {children}
      <div style={{position: 'absolute', bottom: 0, left: 0, height: 8, width: '100%', background: 'rgba(255,255,255,0.1)'}}>
        <div style={{height: 8, width: `${(frame / durationInFrames) * 100}%`, background: C.gold}} />
      </div>
    </AbsoluteFill>
  );
};

const pop = (frame: number, delay = 0) => {
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping: 14, stiffness: 120}});
};

const Hook: React.FC<{s: any}> = ({s}) => {
  const frame = useCurrentFrame();
  const now = s.start + frame / FPS;
  const cur = s.items.filter((it: any) => it.t <= now + 0.05).length - 1;
  const p = pop(frame);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: `scale(${0.8 + 0.2 * p})`, opacity: p, textAlign: 'center'}}>
        <Ar size={120} color={C.cream} weight={900}>كيف تمدّد <span style={{color: C.gold}}>إقامتك</span> في ألمانيا؟</Ar>
        <div style={{fontFamily: nunito, fontWeight: 800, fontSize: 84, color: C.gold, marginTop: 10}}>Bei der Ausländerbehörde</div>
      </div>
      <div style={{position: 'absolute', bottom: 150, width: 1500}}>
        {s.items.map((it: any, i: number) => i === cur && (
          <Ar key={i} size={50} color={C.cream} weight={700} style={{opacity: interpolate(now - it.t, [0, 0.3], [0, 1], {extrapolateRight: 'clamp'})}}>{it.text}</Ar>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Chapter: React.FC<{s: any}> = ({s}) => {
  const frame = useCurrentFrame();
  const p = pop(frame);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{textAlign: 'center', transform: `translateY(${(1 - p) * 60}px)`, opacity: p}}>
        <div style={{width: 150, height: 150, borderRadius: 75, background: C.gold, color: C.navy, fontFamily: nunito, fontWeight: 800, fontSize: 96, lineHeight: '150px', margin: '0 auto 30px'}}>{s.n}</div>
        <Ar size={104} color={C.cream} weight={900}>{s.title}</Ar>
        <div style={{fontFamily: nunito, fontWeight: 700, fontSize: 56, color: C.gold, marginTop: 8}}>{s.sub}</div>
      </div>
    </AbsoluteFill>
  );
};

const Bubble: React.FC<{it: any; now: number; cur: boolean; small?: boolean}> = ({it, now, cur, small}) => {
  const left = it.sp === 'A';
  const size = small ? 38 : 60;
  const asize = small ? 32 : 46;
  const p = cur ? Math.min(1, (now - it.t) / it.d) : 1;
  const name = left ? 'Hassan' : 'Frau Weber';
  return (
    <div style={{display: 'flex', flexDirection: left ? 'row' : 'row-reverse', alignItems: 'center', gap: 28, opacity: cur ? 1 : 0.5, justifyContent: 'flex-start', width: '100%'}}>
      <Avatar who={it.sp} size={small ? 100 : 150} active={cur} />
      <div style={{background: cur ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.04)', border: `3px solid ${cur ? C.gold : 'rgba(230,184,74,0.25)'}`, borderRadius: 36, padding: small ? '14px 30px' : '26px 40px', maxWidth: 1360, minWidth: 600}}>
        <div style={{fontFamily: nunito, fontWeight: 700, fontSize: 26, color: C.gold, marginBottom: 6, direction: 'ltr'}}>{name}</div>
        {cur ? <Words text={it.text} progress={p} size={size} /> : <div style={{fontFamily: nunito, fontWeight: 700, fontSize: size, color: C.cream, direction: 'ltr', lineHeight: 1.3}}>{it.text}</div>}
        <Ar size={asize} style={{marginTop: 10, textAlign: left ? 'left' : 'right', direction: 'rtl'}}>{it.ar}</Ar>
      </div>
    </div>
  );
};

const Dialogue: React.FC<{s: any}> = ({s}) => {
  const frame = useCurrentFrame();
  const now = s.start + frame / FPS;
  let cur = 0;
  s.items.forEach((it: any, i: number) => { if (it.t <= now + 0.1) cur = i; });
  const prev = cur > 0 ? s.items[cur - 1] : null;
  const it = s.items[cur];
  const p = pop(frame - f(it.t - s.start) + 0);
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: '120px 90px 60px', gap: 40}}>
      <div style={{height: 260, display: 'flex', alignItems: 'flex-end'}}>{prev && <Bubble it={prev} now={now} cur={false} small />}</div>
      <div style={{transform: `translateY(${(1 - Math.min(1, p)) * 40}px)`, opacity: Math.min(1, p * 1.5)}}><Bubble it={it} now={now} cur /></div>
      <div style={{position: 'absolute', right: 70, top: 44, fontFamily: cairo, fontWeight: 700, fontSize: 34, color: C.cream}}>{cur + 1} / {s.items.length}</div>
    </AbsoluteFill>
  );
};

const Slow: React.FC<{s: any}> = ({s}) => {
  const frame = useCurrentFrame();
  const now = s.start + frame / FPS;
  let cur = 0;
  s.items.forEach((it: any, i: number) => { if (it.t <= now + 0.1) cur = i; });
  const it = s.items[cur];
  const inPause = now >= it.pause_t;
  const pp = prog(now, it.pause_t, it.pause_d);
  const pulse = 1 + 0.06 * Math.sin(frame / 4);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '80px 120px'}}>
      <div style={{position: 'absolute', right: 70, top: 44, fontFamily: cairo, fontWeight: 700, fontSize: 34, color: C.cream}}>{cur + 1} / {it.total}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 30, marginBottom: 40}}>
        <Avatar who={it.sp} size={130} />
        <div style={{fontFamily: nunito, fontWeight: 800, fontSize: 40, color: C.gold}}>{inPause ? '' : '🐢 langsam'}</div>
      </div>
      <div style={{maxWidth: 1600}}><Words text={it.text} progress={inPause ? 1 : prog(now, it.t, it.d)} size={84} /></div>
      <Ar size={58} style={{marginTop: 30}}>{it.ar}</Ar>
      <div style={{position: 'absolute', bottom: 80, display: 'flex', alignItems: 'center', gap: 30, opacity: inPause ? 1 : 0.0, transform: `scale(${pulse})`}}>
        <svg width="110" height="110" viewBox="0 0 110 110">
          <circle cx="55" cy="55" r="48" stroke="rgba(255,255,255,0.15)" strokeWidth="9" fill="none" />
          <circle cx="55" cy="55" r="48" stroke={C.gold} strokeWidth="9" fill="none" strokeLinecap="round" strokeDasharray={2 * Math.PI * 48} strokeDashoffset={2 * Math.PI * 48 * pp} transform="rotate(-90 55 55)" />
          <path d="M55 30 a10 10 0 0 1 10 10 v14 a10 10 0 0 1 -20 0 v-14 a10 10 0 0 1 10 -10z M40 54 a15 15 0 0 0 30 0 M55 69 v10" stroke={C.cream} strokeWidth="5" fill="none" strokeLinecap="round" />
        </svg>
        <Ar size={84} color={C.gold} weight={900}>ردّدها</Ar>
      </div>
    </AbsoluteFill>
  );
};

const Phrases: React.FC<{s: any}> = ({s}) => {
  const frame = useCurrentFrame();
  const now = s.start + frame / FPS;
  let cur = 0;
  s.items.forEach((it: any, i: number) => { if (it.t <= now + 0.1) cur = i; });
  const it = s.items[cur];
  const showAr = now >= it.ar_clip.t - 0.2;
  const showEx = now >= it.ex_clip.t - 0.2;
  const p = pop(frame - f(it.t - s.start));
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '80px 120px'}}>
      <div style={{position: 'absolute', right: 70, top: 44, fontFamily: cairo, fontWeight: 700, fontSize: 34, color: C.cream}}>{it.k + 1} / {it.total}</div>
      <div style={{transform: `scale(${0.85 + 0.15 * Math.min(1, p)})`, opacity: Math.min(1, p), textAlign: 'center', maxWidth: 1650}}>
        <div style={{fontFamily: nunito, fontWeight: 800, fontSize: it.de.length > 22 ? 96 : 124, color: C.gold, lineHeight: 1.1}}>{it.de}</div>
        <div style={{height: 160}}>
          {showAr && <><Ar size={72} color={C.cream} weight={900} style={{marginTop: 20}}>{it.ar}</Ar>
            {it.note && <Ar size={40} color={C.dim} weight={400}>{it.note}</Ar>}</>}
        </div>
        <div style={{height: 150, marginTop: 40, display: 'flex', justifyContent: 'center'}}>
          {showEx && <div style={{background: 'rgba(255,255,255,0.07)', borderLeft: `8px solid ${C.gold}`, borderRadius: 20, padding: '20px 40px'}}>
            <Words text={it.ex} progress={prog(now, it.ex_clip.t, it.ex_clip.d)} size={54} />
          </div>}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Quiz: React.FC<{s: any}> = ({s}) => {
  const frame = useCurrentFrame();
  const now = s.start + frame / FPS;
  let cur = 0;
  s.items.forEach((it: any, i: number) => { if (it.t <= now + 0.1) cur = i; });
  const it = s.items[cur];
  const answered = now >= it.ans_t;
  const counting = now >= it.count_t && !answered;
  const left = Math.max(0, Math.ceil(it.count_t + it.count_d - now));
  const LET = ['A', 'B', 'C'];
  return (
    <AbsoluteFill style={{alignItems: 'center', padding: '110px 120px 60px'}}>
      <div style={{position: 'absolute', right: 70, top: 44, fontFamily: cairo, fontWeight: 700, fontSize: 34, color: C.cream}}>{it.k + 1} / {it.total}</div>
      <Ar size={62} color={C.cream} weight={900}>{it.q}</Ar>
      {it.prompt && <div style={{fontFamily: nunito, fontWeight: 800, fontSize: 80, color: C.gold, margin: '14px 0 10px'}}>{it.prompt}</div>}
      <div style={{display: 'flex', flexDirection: 'column', gap: 24, marginTop: 28, width: 1500}}>
        {it.opts.map((o: string, j: number) => {
          const shown = now >= it.opt_clips[j].t - 0.5;
          const good = answered && j === it.ans;
          const bad = answered && j !== it.ans;
          const isAr = /[\u0600-\u06FF]/.test(o);
          return (
            <div key={j} style={{opacity: shown ? (bad ? 0.3 : 1) : 0, transform: `translateX(${shown ? 0 : -60}px)`, display: 'flex', alignItems: 'center', gap: 28, background: good ? 'rgba(76,195,138,0.25)' : 'rgba(255,255,255,0.07)', border: `4px solid ${good ? C.green : 'rgba(230,184,74,0.4)'}`, borderRadius: 30, padding: '20px 36px', direction: 'ltr'}}>
              <div style={{width: 84, height: 84, borderRadius: 42, background: good ? C.green : C.gold, color: C.navy, fontFamily: nunito, fontWeight: 800, fontSize: 56, lineHeight: '84px', textAlign: 'center', flexShrink: 0}}>{LET[j]}</div>
              {isAr ? <Ar size={58} color={C.cream} style={{flex: 1}}>{o}</Ar> : <div style={{fontFamily: nunito, fontWeight: 700, fontSize: 58, color: C.cream}}>{o}</div>}
              {good && <div style={{marginLeft: 'auto', fontSize: 60, color: C.green}}>✓</div>}
            </div>
          );
        })}
      </div>
      {counting && (
        <div style={{position: 'absolute', bottom: 60, right: 90, width: 140, height: 140, borderRadius: 70, border: `10px solid ${C.gold}`, color: C.gold, fontFamily: nunito, fontWeight: 800, fontSize: 90, lineHeight: '120px', textAlign: 'center'}}>{left}</div>
      )}
    </AbsoluteFill>
  );
};

const Outro: React.FC<{s: any}> = ({s}) => {
  const frame = useCurrentFrame();
  const p = pop(frame);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{textAlign: 'center', transform: `scale(${0.8 + 0.2 * p})`, opacity: p}}>
        <Wordmark size={150} />
        <Ar size={90} color={C.cream} weight={900} style={{marginTop: 30}}>تابع القناة</Ar>
        <div style={{fontFamily: nunito, fontWeight: 700, fontSize: 60, color: C.gold, marginTop: 10}}>https://zeilezeile.online</div>
      </div>
    </AbsoluteFill>
  );
};

const MAP: any = {hook: Hook, chapter: Chapter, dialogue: Dialogue, slow: Slow, phrases: Phrases, quiz: Quiz, outro: Outro};

export const Video: React.FC = () => (
  <Bg>
    <Audio src={staticFile('master.mp3')} />
    {T.scenes.map((s: any, i: number) => {
      const C2 = MAP[s.kind];
      const from = f(s.start);
      const dur = (i === T.scenes.length - 1 ? 9999 : f(s.end) - from) ;
      return <Sequence key={i} from={from} durationInFrames={Math.max(1, dur)}><C2 s={s} /></Sequence>;
    })}
  </Bg>
);
