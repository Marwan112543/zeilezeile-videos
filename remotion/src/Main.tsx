import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import tl from './timeline.json';
import {AR, DE, NAVY, NAVY2, GOLD, CREAM} from './theme';

export const FPS = 20;
const GREEN = '#4fd18b';
type Any = any;
const scenes = tl.scenes as Any[];

const Avatar: React.FC<{who: 'A' | 'K'; size: number; active: boolean}> = ({who, size, active}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{filter: active ? `drop-shadow(0 0 14px ${GOLD})` : 'none', opacity: active ? 1 : 0.75}}>
    <circle cx="50" cy="50" r="48" fill={who === 'A' ? '#2f6f8f' : '#8f4f2f'} />
    <path d="M18 100 Q50 62 82 100Z" fill={who === 'A' ? '#f6efe0' : '#3b5a8c'} />
    <circle cx="50" cy="42" r="19" fill="#f2c9a0" />
    {who === 'A' ? (
      <><path d="M29 44 Q28 18 50 20 Q72 18 71 44 Q66 28 50 28 Q34 28 29 44Z" fill="#5b3a21" /><path d="M29 44 Q26 62 34 68 L36 46Z" fill="#5b3a21" /><path d="M71 44 Q74 62 66 68 L64 46Z" fill="#5b3a21" /><rect x="43" y="66" width="14" height="6" fill="#f6efe0" /><rect x="48" y="62" width="4" height="14" fill="#4fd18b" /><rect x="43" y="67" width="14" height="4" fill="#4fd18b" /></>
    ) : (
      <path d="M30 40 Q30 20 50 21 Q70 20 70 40 Q62 30 50 30 Q38 30 30 40Z" fill="#2b2b2b" />
    )}
    <circle cx="43" cy="44" r="2.3" fill="#222" /><circle cx="57" cy="44" r="2.3" fill="#222" />
    <path d="M44 53 Q50 58 56 53" stroke="#a0522d" strokeWidth="2" fill="none" />
  </svg>
);

const Pill: React.FC<{size: number}> = ({size}) => (<svg width={size} height={size} viewBox="0 0 100 100"><g transform="rotate(-40 50 50)"><rect x="12" y="30" width="76" height="40" rx="20" fill="#f6efe0" /><path d="M50 30 H68 A20 20 0 0 1 68 70 H50Z" fill="#e6b84a" /></g></svg>);
const Words: React.FC<{words: Any[]; t: number; size: number; color?: string}> = ({words, t, size, color = CREAM}) => (
  <div style={{fontFamily: DE, fontWeight: 800, fontSize: size, lineHeight: 1.25, color}}>
    {words.map((w, i) => (
      <span key={i} style={{color: t >= w.s && t < w.e ? GOLD : t >= w.e ? CREAM : 'rgba(246,239,224,0.55)', transition: 'none', textShadow: t >= w.s && t < w.e ? `0 0 18px rgba(230,184,74,.6)` : 'none'}}>{w.w}{' '}</span>
    ))}
  </div>
);
const Ar: React.FC<{text: string; size: number; color?: string; align?: 'center' | 'right'}> = ({text, size, color = GOLD, align = 'center'}) => (
  <div dir="rtl" lang="ar" style={{fontFamily: AR, fontWeight: 600, fontSize: size, lineHeight: 1.45, color, textAlign: align}}>{text}</div>
);

const Chapter: React.FC<{n: number; title: string; sub: string; de: string; p: number}> = ({n, title, sub, de, p}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 14}});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: interpolate(p, [0, 0.1, 0.85, 1], [0, 1, 1, 0]), transform: `translateY(${(1 - s) * 80}px)`}}>
      <div style={{fontFamily: DE, fontWeight: 800, fontSize: 56, color: GOLD, letterSpacing: 4}}>{n} / 5</div>
      <div dir="rtl" style={{fontFamily: AR, fontWeight: 800, fontSize: 150, color: CREAM, marginTop: 10}}>{title}</div>
      <div style={{fontFamily: DE, fontWeight: 800, fontSize: 80, color: GOLD, marginTop: 6}}>{de}</div>
      <div dir="rtl" style={{fontFamily: AR, fontWeight: 600, fontSize: 52, color: CREAM, opacity: 0.85, marginTop: 24, maxWidth: 1400, textAlign: 'center'}}>{sub}</div>
    </AbsoluteFill>
  );
};

const Ring: React.FC<{p: number; label: string; size?: number}> = ({p, label, size = 190}) => {
  const r = size / 2 - 12, c = 2 * Math.PI * r;
  return (
    <div style={{position: 'relative', width: size, height: size}}>
      <svg width={size} height={size}><circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(246,239,224,.2)" strokeWidth="12" fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={GOLD} strokeWidth="12" fill="none" strokeDasharray={c} strokeDashoffset={c * p} strokeLinecap="round" transform={`rotate(-90 ${size / 2} ${size / 2})`} /></svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: DE, fontWeight: 800, fontSize: size * 0.5, color: CREAM}}>{label}</div>
    </div>
  );
};

const Hook: React.FC<{t: number; sc: Any}> = ({t, sc}) => {
  const p = (t - sc.start) / (sc.end - sc.start);
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 12}});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '0 140px'}}>
      <div style={{transform: `scale(${s})`}}><Pill size={190} /></div>
      <div dir="rtl" style={{fontFamily: AR, fontWeight: 800, fontSize: 108, color: CREAM, textAlign: 'center', lineHeight: 1.4, opacity: interpolate(p, [0, 0.08], [0, 1], {extrapolateRight: 'clamp'})}}>
        ماذا تقول في <span style={{color: GOLD}}>الصيدلية</span> في ألمانيا؟
      </div>
      <div style={{fontFamily: DE, fontWeight: 800, fontSize: 96, color: GOLD, marginTop: 10, opacity: interpolate(p, [0.2, 0.3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>In der Apotheke</div>
      <div dir="rtl" style={{fontFamily: AR, fontWeight: 600, fontSize: 56, color: CREAM, marginTop: 30, textAlign: 'center', opacity: interpolate(p, [0.45, 0.6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        محادثة كاملة + نطق بطيء + عبارات مهمة + اختبار سريع
      </div>
    </AbsoluteFill>
  );
};

const Dialog: React.FC<{t: number; sc: Any}> = ({t, sc}) => {
  if (t < sc.introEnd) return <Chapter n={1} title="المحادثة" de="Das Gespräch" sub="استمع بسرعة عادية" p={(t - sc.start) / (sc.introEnd - sc.start)} />;
  const lines: Any[] = sc.lines;
  let cur = -1; lines.forEach((l, i) => { if (t >= l.s - 0.1) cur = i; });
  const vis = lines.slice(Math.max(0, cur - 2), cur + 1);
  return (
    <AbsoluteFill style={{padding: '150px 110px 110px', justifyContent: 'center', gap: 26}}>
      {vis.map((l) => {
        const left = l.sp === 'A'; const active = l.i === cur && t <= l.e + 0.5;
        return (
          <div key={l.i} style={{display: 'flex', flexDirection: left ? 'row' : 'row-reverse', alignItems: 'center', gap: 30, opacity: l.i === cur ? 1 : 0.55}}>
            <div style={{textAlign: 'center'}}><Avatar who={l.sp} size={150} active={active} />
              <div style={{fontFamily: AR, fontWeight: 600, fontSize: 30, color: GOLD}}>{left ? 'الصيدلانية' : 'الزبون'}</div></div>
            <div style={{flex: 1, background: left ? NAVY2 : '#243a5e', border: `3px solid ${active ? GOLD : 'rgba(246,239,224,.15)'}`, borderRadius: 40, padding: '24px 40px'}}>
              <Words words={l.words} t={t} size={58} />
              <Ar text={l.ar} size={46} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Slow: React.FC<{t: number; sc: Any}> = ({t, sc}) => {
  if (t < sc.introEnd) return <Chapter n={2} title="النطق البطيء" de="Langsam sprechen" sub="استمع ثم ردّد بصوت عال" p={(t - sc.start) / (sc.introEnd - sc.start)} />;
  let it: Any = sc.items[0]; sc.items.forEach((x: Any) => { if (t >= x.s - 0.2) it = x; });
  const pausing = t >= it.pauseS && t < it.pauseE; const arPhase = t >= it.arS - 0.1;
  const pp = (t - it.pauseS) / (it.pauseE - it.pauseS);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '120px 120px 100px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 40, marginBottom: 20}}><Avatar who={it.sp} size={130} active={!pausing && !arPhase} />
        <div style={{fontFamily: DE, fontWeight: 800, fontSize: 40, color: GOLD}}>{it.i + 1} / 16</div></div>
      <div style={{textAlign: 'center', maxWidth: 1600}}><Words words={it.words} t={t} size={88} /></div>
      {arPhase || pausing ? <div style={{marginTop: 30}}><Ar text={it.ar} size={62} /></div> : <div style={{height: 120}} />}
      <div style={{marginTop: 40, height: 220, display: 'flex', alignItems: 'center', gap: 40}}>
        {pausing ? (<><Ring p={pp} label={String(Math.max(1, Math.ceil((it.pauseE - t))))} /><div dir="rtl" style={{fontFamily: AR, fontWeight: 800, fontSize: 120, color: GOLD}}>ردّدها</div></>) : null}
      </div>
    </AbsoluteFill>
  );
};

const Phrases: React.FC<{t: number; sc: Any}> = ({t, sc}) => {
  if (t < sc.introEnd) return <Chapter n={3} title="عبارات مهمة" de="Wichtige Wörter" sub="١٠ كلمات وعبارات تحتاجها في الصيدلية" p={(t - sc.start) / (sc.introEnd - sc.start)} />;
  let it: Any = sc.items[0]; sc.items.forEach((x: Any) => { if (t >= x.s - 0.2) it = x; });
  const showAr = t >= it.arS - 0.1, showEx = t >= it.exS - 0.1, rep = t >= it.repS && t < it.repE, exRep = t >= it.exE && t < it.exRepE;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '120px 140px 100px'}}>
      <div style={{fontFamily: DE, fontWeight: 800, fontSize: 44, color: GOLD, marginBottom: 20}}>{it.i + 1} / 10</div>
      <div style={{fontFamily: DE, fontWeight: 800, fontSize: 130, color: t >= it.s && t < it.e ? GOLD : CREAM, textAlign: 'center'}}>{it.de}</div>
      <div style={{height: 120, display: 'flex', alignItems: 'center'}}>{showAr ? <Ar text={it.ar} size={92} /> : rep ? <div dir="rtl" style={{fontFamily: AR, fontWeight: 800, fontSize: 80, color: GOLD}}>ردّدها</div> : null}</div>
      <div style={{marginTop: 50, minHeight: 200, background: NAVY2, borderRadius: 36, padding: '30px 56px', visibility: showEx ? 'visible' : 'hidden', textAlign: 'center', maxWidth: 1650}}>
        <div style={{fontFamily: AR, fontWeight: 600, fontSize: 34, color: GOLD, marginBottom: 6}}>مثال</div>
        <Words words={it.words} t={t} size={62} />
        {exRep ? <div dir="rtl" style={{fontFamily: AR, fontWeight: 800, fontSize: 54, color: GOLD, marginTop: 8}}>ردّدها</div> : null}
      </div>
    </AbsoluteFill>
  );
};

const Quiz: React.FC<{t: number; sc: Any}> = ({t, sc}) => {
  if (t < sc.introEnd) return <Chapter n={4} title="اختبار سريع" de="Kleines Quiz" sub="جاوب قبل أن ينتهي العدّ" p={(t - sc.start) / (sc.introEnd - sc.start)} />;
  let it: Any = sc.items[0]; sc.items.forEach((x: Any) => { if (t >= x.qs - 0.2) it = x; });
  const answered = t >= it.ansS, cd = t >= it.cdS && t < it.cdE;
  const optSpeaking = (j: number) => t >= it.optT[j][0] && t <= it.optT[j][1] + 0.3;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '120px 140px 100px', gap: 28}}>
      <div style={{fontFamily: DE, fontWeight: 800, fontSize: 44, color: GOLD}}>Quiz {it.i + 1} / 4</div>
      <Ar text={it.q} size={80} color={CREAM} />
      {it.opts.map((o: string, j: number) => {
        const ok = answered && j === it.c; const lat = /[A-Za-z]/.test(o);
        return (
          <div key={j} style={{width: 1500, display: 'flex', alignItems: 'center', gap: 36, background: ok ? 'rgba(79,209,139,.25)' : NAVY2, border: `4px solid ${ok ? GREEN : optSpeaking(j) ? GOLD : 'rgba(246,239,224,.12)'}`, borderRadius: 30, padding: '16px 40px', opacity: answered && !ok ? 0.4 : 1}}>
            <div style={{fontFamily: DE, fontWeight: 800, fontSize: 64, color: GOLD, width: 80}}>{'ABC'[j]}</div>
            <div dir={lat ? 'ltr' : 'rtl'} style={{flex: 1, fontFamily: lat ? DE : AR, fontWeight: 800, fontSize: 62, color: CREAM, textAlign: lat ? 'left' : 'right'}}>{o}</div>
          </div>
        );
      })}
      <div style={{height: 200, display: 'flex', alignItems: 'center'}}>
        {cd ? <Ring p={(t - it.cdS) / (it.cdE - it.cdS)} label={String(Math.max(1, Math.ceil(it.cdE - t)))} size={180} />
          : answered ? <div style={{display: 'flex', alignItems: 'center', gap: 28, color: GREEN, fontWeight: 800, fontSize: 64}}>
            <span style={{fontFamily: DE}}>{'ABC'[it.c]}</span><span>—</span>
            {String(it.ans).split('=').map((part: string, k: number, arr: string[]) => {
              const lat = /[A-Za-z]/.test(part);
              return <span key={k} style={{display: 'flex', alignItems: 'center', gap: 28}}><span dir={lat ? 'ltr' : 'rtl'} style={{fontFamily: lat ? DE : AR}}>{part.trim()}</span>{k < arr.length - 1 ? <span>=</span> : null}</span>;
            })}
          </div> : null}
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC<{t: number; sc: Any}> = ({t, sc}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame: f - Math.round(sc.start * fps), fps, config: {damping: 12}});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: DE, fontWeight: 800, fontSize: 190, color: GOLD, transform: `scale(${s})`}}>Zeile•Zeile</div>
      <div dir="rtl" style={{fontFamily: AR, fontWeight: 800, fontSize: 100, color: CREAM, marginTop: 20}}>تابع القناة</div>
      <div style={{fontFamily: DE, fontWeight: 800, fontSize: 64, color: GOLD, marginTop: 30}}>https://zeilezeile.online</div>
      <div dir="rtl" style={{fontFamily: AR, fontWeight: 600, fontSize: 50, color: CREAM, marginTop: 30, opacity: 0.85}}>اكتب في التعليقات: أي موقف تريد في الفيديو القادم؟</div>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = frame / fps;
  const sc = scenes.find((x) => t >= x.start && t < x.end) ?? scenes[scenes.length - 1];
  const bg = interpolate(Math.sin(t / 6), [-1, 1], [0, 100]);
  const names = {hook: '', dialog: 'المحادثة', slow: 'النطق البطيء', phrases: 'عبارات مهمة', quiz: 'اختبار سريع', outro: ''} as Any;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at ${20 + bg * 0.6}% 20%, ${NAVY2}, ${NAVY} 70%)`}}>
      <Audio src={staticFile('mix.wav')} />
      <div style={{position: 'absolute', left: 60, top: 36, fontFamily: DE, fontWeight: 800, fontSize: 44, color: GOLD, zIndex: 5}}>Zeile•Zeile</div>
      {names[sc.kind] ? <div dir="rtl" style={{position: 'absolute', right: 60, top: 30, fontFamily: AR, fontWeight: 800, fontSize: 46, color: CREAM, background: 'rgba(230,184,74,.18)', padding: '4px 30px', borderRadius: 30, zIndex: 5}}>{names[sc.kind]}</div> : null}
      {sc.kind === 'hook' && <Hook t={t} sc={sc} />}
      {sc.kind === 'dialog' && <Dialog t={t} sc={sc} />}
      {sc.kind === 'slow' && <Slow t={t} sc={sc} />}
      {sc.kind === 'phrases' && <Phrases t={t} sc={sc} />}
      {sc.kind === 'quiz' && <Quiz t={t} sc={sc} />}
      {sc.kind === 'outro' && <Outro t={t} sc={sc} />}
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 10, width: `${(t / tl.total) * 100}%`, background: GOLD}} />
    </AbsoluteFill>
  );
};
