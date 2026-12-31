import React from 'react';
import {AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring} from 'remotion';
import {loadFont} from '@remotion/fonts';
import tl from './timeline.json';
import {C, AR, DE, Background, Wordmark, Words, ArText, Avatar, ProgressBar, TopBar, pop} from './common';

const fonts = [
  ['arabic', 400], ['arabic', 700], ['latin', 400], ['latin', 700],
] as const;
fonts.forEach(([sub, w]) => {
  loadFont({
    family: 'Cairo', weight: String(w), url: staticFile(`cairo-${sub}-${w}-normal.woff2`),
    unicodeRange: sub === 'arabic' ? 'U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F,U+2010-2011,U+25CC' : 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  });
});

const useT = (start: number) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return start + f / fps;
};
const fadeIn = (t: number, s: number, d = 0.4) => interpolate(t, [s, s + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const Hook: React.FC<{s: any}> = ({s}) => {
  const t = useT(s.start);
  const cur = s.lines.findLast((l: any) => t >= l.t0 - 0.1) || s.lines[0];
  const k = pop(t, cur.t0);
  return (
    <AbsoluteFill>
      <TopBar />
      <div style={{position: 'absolute', top: 150, width: 1920, textAlign: 'center', opacity: fadeIn(t, 0.2)}}>
        <div style={{fontFamily: DE, fontWeight: 700, fontSize: 130, color: C.gold, transform: `scale(${0.8 + 0.2 * pop(t, 0.2)})`}}>Bewerbungsgespräch</div>
        <ArText text="مقابلة العمل بالألماني — محادثة كاملة وجمل مهمة" size={52} color={C.cream} align="center" />
      </div>
      <div style={{position: 'absolute', top: 520, left: 160, width: 1600, display: 'flex', justifyContent: 'center'}}>
        <div key={cur.t0} style={{transform: `scale(${0.85 + 0.15 * k}) translateY(${(1 - k) * 30}px)`, opacity: Math.min(1, k), background: 'rgba(255,255,255,0.07)', borderRadius: 36, padding: '36px 56px', border: `3px solid ${C.gold}`}}>
          <ArText text={cur.ar} size={70} color={C.cream} align="center" />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Card: React.FC<{s: any}> = ({s}) => {
  const t = useT(s.start) - s.start;
  const [part, title, sub, de] = s.ch;
  const k = pop(t, 0.1);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <TopBar />
      <div style={{textAlign: 'center', transform: `translateX(${(1 - k) * 200}px)`, opacity: Math.min(1, k)}}>
        <div style={{display: 'inline-block', width: 220, height: 8, background: C.gold, borderRadius: 4, marginBottom: 30}} />
        <ArText text={part} size={64} color={C.gold} align="center" />
        <ArText text={title} size={140} color={C.cream} align="center" />
        <div style={{fontFamily: DE, fontWeight: 700, fontSize: 64, color: C.gold, marginTop: 6}}>{de}</div>
        <ArText text={sub} size={48} color={C.cream} align="center" weight={400} />
      </div>
    </AbsoluteFill>
  );
};

const Bubble: React.FC<{l: any; t: number; dim?: boolean; k: number}> = ({l, t, dim, k}) => {
  const left = l.spk === 'A';
  return (
    <div style={{display: 'flex', justifyContent: left ? 'flex-start' : 'flex-end', opacity: dim ? 0.38 : Math.min(1, k), transform: `translateY(${dim ? 0 : (1 - k) * 40}px) scale(${dim ? 0.95 : 0.96 + 0.04 * k})`, transformOrigin: left ? 'left center' : 'right center'}}>
      <div style={{width: 1150, background: left ? 'rgba(255,255,255,0.10)' : 'rgba(230,184,74,0.14)', border: `3px solid ${left ? 'rgba(255,255,255,0.25)' : C.gold}`, borderRadius: 40, padding: '28px 44px'}}>
        <Words text={l.de} t0={l.t0} t1={l.t1} t={dim ? 1e9 : t} size={54} />
        <div style={{height: 14}} />
        <ArText text={l.ar} size={46} />
      </div>
    </div>
  );
};

const Dialogue: React.FC<{s: any}> = ({s}) => {
  const t = useT(s.start);
  const idx = Math.max(0, s.lines.findLastIndex((l: any) => t >= l.t0 - 0.15));
  const cur = s.lines[idx];
  const prev = idx > 0 ? s.lines[idx - 1] : null;
  const speaking = t >= cur.t0 && t <= cur.t1;
  return (
    <AbsoluteFill>
      <TopBar label="المحادثة كاملة" sub="Das Gespräch" />
      <div style={{position: 'absolute', left: 40, top: 300}}><Avatar who="A" speaking={speaking && cur.spk === 'A'} t={t} /></div>
      <div style={{position: 'absolute', right: 40, top: 300}}><Avatar who="B" speaking={speaking && cur.spk === 'B'} t={t} /></div>
      <div style={{position: 'absolute', left: 385, top: 150, width: 1150, height: 880, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 30}}>
        {prev && <Bubble l={prev} t={t} dim k={1} />}
        <Bubble key={idx} l={cur} t={t} k={pop(t, cur.t0 - 0.1)} />
      </div>
      <div style={{position: 'absolute', bottom: 28, width: 1920, textAlign: 'center', fontFamily: DE, fontSize: 28, color: C.cream, opacity: 0.6}}>{idx + 1} / {s.lines.length}</div>
    </AbsoluteFill>
  );
};

const Slow: React.FC<{s: any}> = ({s}) => {
  const t = useT(s.start);
  const idx = Math.max(0, s.lines.findLastIndex((l: any) => t >= l.t0 - 0.2));
  const l = s.lines[idx];
  const pausing = t >= l.t1;
  const prog = Math.min(1, Math.max(0, (t - l.t1) / (l.p1 - l.t1)));
  const k = pop(t, l.t0 - 0.1);
  return (
    <AbsoluteFill>
      <TopBar label="التكرار البطيء" sub="Langsam sprechen" />
      <div style={{position: 'absolute', top: 150, width: 1920, textAlign: 'center', fontFamily: DE, fontSize: 34, color: C.gold}}>{l.n} / {s.total}</div>
      <div key={idx} style={{position: 'absolute', top: 210, left: 160, width: 1600, opacity: Math.min(1, k), transform: `translateY(${(1 - k) * 30}px)`}}>
        <div style={{background: 'rgba(255,255,255,0.08)', border: `3px solid ${C.gold}`, borderRadius: 44, padding: '40px 60px'}}>
          <Words text={l.de} t0={l.t0} t1={l.t1} t={t} size={78} />
          <div style={{height: 24}} />
          <ArText text={l.ar} size={56} align="right" />
        </div>
      </div>
      <div style={{position: 'absolute', bottom: 70, left: 0, width: 1920, display: 'flex', justifyContent: 'center'}}>
        <div style={{opacity: pausing ? 1 : 0.18, transform: `scale(${pausing ? 1 + 0.04 * Math.sin(t * 10) : 0.95})`, background: pausing ? C.gold : 'rgba(255,255,255,0.1)', color: C.navy, borderRadius: 70, padding: '18px 80px', display: 'flex', alignItems: 'center', gap: 28, minWidth: 700}}>
          <svg width="60" height="60" viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="12" rx="3" fill={C.navy} /><path d="M5 11a7 7 0 0 0 14 0M12 18v4" stroke={C.navy} strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
          <div dir="rtl" style={{fontFamily: AR, fontWeight: 700, fontSize: 80}}>ردّدها</div>
          <div style={{flex: 1, height: 16, background: 'rgba(15,27,45,0.25)', borderRadius: 8, marginInlineStart: 20}}><div style={{width: `${prog * 100}%`, height: 16, background: C.navy, borderRadius: 8}} /></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Keys: React.FC<{s: any}> = ({s}) => {
  const t = useT(s.start);
  const idx = Math.max(0, s.items.findLastIndex((i: any) => t >= i.start - 0.05));
  const it = s.items[idx];
  const kk = pop(t, it.start);
  return (
    <AbsoluteFill>
      <TopBar label="العبارات المهمة" sub="Wichtige Wörter" />
      <div key={idx} style={{position: 'absolute', top: 140, left: 120, width: 1680}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30, opacity: Math.min(1, kk), transform: `translateY(${(1 - kk) * 30}px)`}}>
          <div style={{width: 110, height: 110, borderRadius: 55, background: C.gold, color: C.navy, fontFamily: DE, fontWeight: 700, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{it.n}</div>
          <div style={{fontFamily: DE, fontWeight: 700, fontSize: 104, color: C.gold, direction: 'ltr'}}>{it.de}</div>
        </div>
        <div style={{marginTop: 4, opacity: fadeIn(t, it.start + 0.3)}}><ArText text={it.arm} size={70} color={C.cream} align="right" /></div>
        <div style={{marginTop: 24, opacity: fadeIn(t, it.te[0] - 0.1), transform: `translateX(${(1 - fadeIn(t, it.te[0] - 0.1)) * -60}px)`, background: 'rgba(255,255,255,0.08)', borderRadius: 32, padding: '22px 44px'}}>
          <ArText text={it.exp} size={46} color={C.cream} align="right" weight={400} />
        </div>
        <div style={{marginTop: 24, opacity: fadeIn(t, it.tx[0] - 0.1), transform: `translateY(${(1 - fadeIn(t, it.tx[0] - 0.1)) * 40}px)`, background: 'rgba(230,184,74,0.14)', border: `3px solid ${C.gold}`, borderRadius: 32, padding: '22px 44px'}}>
          <div style={{fontFamily: AR, fontSize: 28, color: C.gold, textAlign: 'right', direction: 'rtl'}}>مثال</div>
          <Words text={it.ex} t0={it.tx[0]} t1={it.tx[1]} t={t} size={60} />
          <ArText text={it.exar} size={44} align="right" />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Quiz: React.FC<{s: any}> = ({s}) => {
  const t = useT(s.start);
  const idx = Math.max(0, s.qs.findLastIndex((q: any) => t >= q.start - 0.05));
  const q = s.qs[idx];
  const kk = pop(t, q.start);
  const reveal = t >= q.ans0;
  const counting = t >= q.cd0 && !reveal;
  const secs = Math.max(1, Math.ceil(q.ans0 - t));
  const frac = (q.ans0 - t) / 5;
  return (
    <AbsoluteFill>
      <TopBar label="اختبار سريع" sub="Kleines Quiz" />
      <div key={idx} style={{position: 'absolute', top: 130, left: 100, width: 1560, opacity: Math.min(1, kk), transform: `translateY(${(1 - kk) * 30}px)`}}>
        <div style={{fontFamily: DE, fontWeight: 700, fontSize: 36, color: C.gold}}>Frage {q.n} / {s.total}</div>
        <Words text={q.q} t0={q.qt[0]} t1={q.qt[1]} t={t} size={58} />
        <ArText text={q.qar} size={44} align="right" color={C.gold} />
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 28}}>
          {q.opts.map((o: any, j: number) => {
            const good = reveal && j === q.ok;
            const bad = reveal && j !== q.ok;
            const reading = t >= q.ot[j][0] && t <= q.ot[j][1];
            return (
              <div key={j} style={{display: 'flex', alignItems: 'center', gap: 28, opacity: bad ? 0.3 : fadeIn(t, q.ot[j][0] - 0.3), background: good ? 'rgba(62,207,142,0.22)' : reading ? 'rgba(230,184,74,0.22)' : 'rgba(255,255,255,0.08)', border: `4px solid ${good ? C.green : reading ? C.gold : 'rgba(255,255,255,0.15)'}`, borderRadius: 30, padding: '16px 34px'}}>
                <div style={{width: 84, height: 84, borderRadius: 42, background: good ? C.green : C.gold, color: C.navy, fontFamily: DE, fontWeight: 700, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{good ? '✓' : 'ABC'[j]}</div>
                <div style={{flex: 1}}>
                  <div dir="ltr" style={{fontFamily: DE, fontWeight: 700, fontSize: 48, color: C.cream}}>{o[0]}</div>
                  <ArText text={o[1]} size={36} align="right" weight={400} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {counting && (
        <div style={{position: 'absolute', right: 70, top: 140}}>
          <svg width="150" height="150" viewBox="0 0 150 150">
            <circle cx="75" cy="75" r="62" fill="rgba(15,27,45,0.8)" stroke="rgba(255,255,255,0.2)" strokeWidth="12" />
            <circle cx="75" cy="75" r="62" fill="none" stroke={C.gold} strokeWidth="12" strokeDasharray={`${390 * frac} 390`} transform="rotate(-90 75 75)" strokeLinecap="round" />
            <text x="75" y="98" textAnchor="middle" fontFamily={DE} fontWeight="700" fontSize="70" fill={C.cream}>{secs}</text>
          </svg>
        </div>
      )}
      {reveal && <div style={{position: 'absolute', right: 70, top: 150, opacity: fadeIn(t, q.ans0)}}><ArText text="الإجابة الصحيحة" size={52} color={C.green} /></div>}
    </AbsoluteFill>
  );
};

const Outro: React.FC<{s: any}> = ({s}) => {
  const t = useT(s.start) - s.start;
  const k = pop(t, 0.2);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{textAlign: 'center', transform: `scale(${0.8 + 0.2 * k})`, opacity: Math.min(1, k)}}>
        <Wordmark size={170} />
        <div style={{height: 20}} />
        <ArText text="تابع القناة" size={110} color={C.gold} align="center" />
        <div style={{fontFamily: DE, fontWeight: 700, fontSize: 60, color: C.cream, marginTop: 10, direction: 'ltr'}}>https://zeilezeile.online</div>
        <div style={{fontFamily: DE, fontWeight: 700, fontSize: 50, color: C.gold, marginTop: 30, opacity: fadeIn(t, 2)}}>{s.de}</div>
      </div>
    </AbsoluteFill>
  );
};

const Comp: Record<string, React.FC<{s: any}>> = {hook: Hook, card: Card, dialogue: Dialogue, slow: Slow, keys: Keys, quiz: Quiz, outro: Outro};

const Frame: React.FC = () => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = f / fps;
  const secT = (s: any) => interpolate(t, [s.start, s.start + 0.25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Background />
      {(tl.sections as any[]).map((s, i) => {
        const C_ = Comp[s.type];
        const from = Math.round(s.start * fps);
        const dur = Math.max(1, Math.round(s.end * fps) - from + 1);
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <FadeWrap><C_ s={s} /></FadeWrap>
          </Sequence>
        );
      })}
      <ProgressBar p={f / durationInFrames} />
      {t > 8 && <div style={{position: 'absolute', right: 40, bottom: 28, opacity: 0.55}}><Wordmark size={28} /></div>}
      <Audio src={staticFile('audio.wav')} />
    </AbsoluteFill>
  );
};
const FadeWrap: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
  const x = interpolate(f, [0, 12], [60, 0], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity: o, transform: `translateX(${x}px)`}}>{children}</AbsoluteFill>;
};
export const Video: React.FC = () => <Frame />;
