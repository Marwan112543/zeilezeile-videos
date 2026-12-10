import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import timeline from "./timeline.json";
import { C, FONT, Wordmark, FlagStripe, Doctor, Patient } from "./theme";

const TL: any = timeline;
const ARB: React.CSSProperties = { direction: "rtl", fontFamily: FONT };

const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return { t: f / fps, f, fps }; };
const pop = (f: number, fps: number, delay = 0) => spring({ frame: f - delay * fps, fps, config: { damping: 16, stiffness: 120 } });
const fade = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const Words: React.FC<{ words: any[]; t: number; size: number; align?: string; done?: boolean }> = ({ words, t, size, align = "flex-start", done }) => (
  <div dir="ltr" style={{ display: "flex", flexWrap: "wrap", gap: `0 ${size * 0.28}px`, justifyContent: align, fontFamily: FONT, fontSize: size, fontWeight: 700, lineHeight: 1.3 }}>
    {words.map((w, i) => {
      const cur = t >= w.t0 && t < w.t1;
      const spoken = t >= w.t1 || done;
      return (
        <span key={i} style={{ color: cur ? C.navy : spoken ? C.cream : "rgba(246,239,220,.5)", background: cur ? C.gold : "transparent", borderRadius: 10, padding: "0 8px", margin: "0 -8px" }}>{w.w}</span>
      );
    })}
  </div>
);
const Ar: React.FC<{ text: string; size: number; color?: string; opacity?: number; align?: string }> = ({ text, size, color = C.gold, opacity = 1, align = "right" }) => (
  <div dir="rtl" lang="ar" style={{ ...ARB, fontSize: size, fontWeight: 600, color, opacity, textAlign: align as any, lineHeight: 1.5 }}>{text}</div>
);

const Bubble: React.FC<{ sp: string; de?: string; words?: any[]; t: number; ar: string; big?: boolean; arOn?: number; done?: boolean; dim?: boolean }> = ({ sp, de, words, t, ar, big, arOn = 0, done, dim }) => {
  const isA = sp === "A";
  return (
    <div style={{ alignSelf: isA ? "flex-start" : "flex-end", maxWidth: big ? 1180 : 900, background: isA ? C.navy2 : "#27406a", border: `3px solid ${big ? C.gold : "rgba(246,239,220,.15)"}`, borderRadius: 36, borderTopLeftRadius: isA ? 8 : 36, borderTopRightRadius: isA ? 36 : 8, padding: big ? "34px 46px" : "16px 28px", opacity: dim ? 0.55 : 1, boxShadow: big ? "0 10px 40px rgba(0,0,0,.4)" : "none" }}>
      {words ? <Words words={words} t={t} size={big ? 62 : 32} done={done} /> : <div dir="ltr" style={{ fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.cream }}>{de}</div>}
      {big && <div style={{ marginTop: 14 }}><Ar text={ar} size={50} opacity={fade(t, arOn)} /></div>}
    </div>
  );
};

const Avatars: React.FC<{ active?: string }> = ({ active }) => (
  <>
    <div style={{ position: "absolute", left: 50, top: 330, textAlign: "center", opacity: active === "B" ? 0.45 : 1, transform: `scale(${active === "A" ? 1.08 : 1})` }}>
      <Doctor size={250} /><div style={{ fontFamily: FONT, color: C.cream, fontSize: 34, fontWeight: 700, marginTop: 6 }}>Dr. Becker</div>
    </div>
    <div style={{ position: "absolute", right: 50, top: 330, textAlign: "center", opacity: active === "A" ? 0.45 : 1, transform: `scale(${active === "B" ? 1.08 : 1})` }}>
      <Patient size={250} /><div style={{ fontFamily: FONT, color: C.cream, fontSize: 34, fontWeight: 700, marginTop: 6 }}>Frau Haddad</div>
    </div>
  </>
);

const LineScene: React.FC<{ s: any; t: number; f: number; fps: number }> = ({ s, t, f, fps }) => {
  const prev = [s.idx - 2, s.idx - 1].filter((i) => i >= 0).map((i) => TL.scenes.find((x: any) => x.type === "line" && x.idx === i));
  const sc = pop(f - s.start * fps, fps);
  return (
    <AbsoluteFill>
      <Avatars active={s.speaker} />
      <div style={{ position: "absolute", left: 340, right: 340, top: 150, bottom: 110, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 22 }}>
        {prev.map((p: any) => <Bubble key={p.idx} sp={p.speaker} de={p.de} t={t} ar="" dim ar-="" />)}
        <div style={{ transform: `scale(${0.9 + 0.1 * Math.min(1, sc)})`, opacity: Math.min(1, sc), alignSelf: s.speaker === "A" ? "flex-start" : "flex-end", transformOrigin: s.speaker === "A" ? "left bottom" : "right bottom" }}>
          <Bubble sp={s.speaker} words={s.words} t={t} ar={s.ar} big arOn={s.audio_start + 0.6} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SlideScene: React.FC<{ s: any; t: number; f: number; fps: number }> = ({ s, t, f, fps }) => {
  const inPause = t >= s.pause_start;
  const pp = Math.min(1, Math.max(0, (t - s.pause_start) / s.pause));
  const sc = pop(f - s.start * fps, fps);
  const left = Math.max(0, Math.ceil(s.pause - (t - s.pause_start)));
  return (
    <AbsoluteFill>
      <Avatars active={s.speaker} />
      <div style={{ position: "absolute", left: 340, right: 340, top: 150, display: "flex", justifyContent: "center" }}>
        <div style={{ background: C.gold, color: C.navy, fontFamily: FONT, fontWeight: 800, fontSize: 34, padding: "6px 26px", borderRadius: 40 }}>
          <span dir="rtl">الوضع البطيء</span> · {s.n}/{s.total}
        </div>
      </div>
      <div style={{ position: "absolute", left: 340, right: 340, top: 260, display: "flex", flexDirection: "column", transform: `scale(${0.92 + 0.08 * Math.min(1, sc)})`, opacity: Math.min(1, sc) }}>
        <Bubble sp={s.speaker} words={s.words} t={t} ar={s.ar} big arOn={s.audio_start + 0.3} done={inPause} />
      </div>
      <div style={{ position: "absolute", left: 340, right: 340, bottom: 150, display: "flex", flexDirection: "column", alignItems: "center", opacity: inPause ? 1 : 0.25 }}>
        <div dir="rtl" style={{ ...ARB, fontSize: 84, fontWeight: 800, color: C.gold, transform: `scale(${inPause ? 1 + 0.06 * Math.sin(t * 8) : 1})` }}>🎤 ردّدها <span style={{ color: C.cream }}>{inPause ? left || "" : ""}</span></div>
        <div style={{ width: 640, height: 14, background: "rgba(246,239,220,.15)", borderRadius: 8, marginTop: 10 }}>
          <div style={{ width: `${pp * 100}%`, height: "100%", background: C.gold, borderRadius: 8 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const PhraseScene: React.FC<{ s: any; t: number; f: number; fps: number }> = ({ s, t, f, fps }) => {
  const ev = s.ev; const inRep = t >= ev.rep; const pausing = t >= ev.rep_end;
  const pp = Math.min(1, Math.max(0, (t - ev.rep_end) / (ev.pause_end - ev.rep_end)));
  const sc = pop(f - s.start * fps, fps);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 130 }}>
      <div dir="rtl" style={{ ...ARB, fontSize: 40, color: C.gold, fontWeight: 700, opacity: Math.min(1, sc) }}>عبارة {s.n} من {s.total}</div>
      <div style={{ marginTop: 20, width: 1560, background: C.navy2, border: `3px solid ${C.gold}`, borderRadius: 40, padding: "40px 60px", transform: `scale(${0.92 + 0.08 * Math.min(1, sc)})`, opacity: Math.min(1, sc) }}>
        <Words words={s.words.map((w: any) => w)} t={inRep ? 999 : t} size={96} align="center" done />
        <div style={{ marginTop: 16, textAlign: "center", opacity: fade(t, ev.ar) }}><Ar text={s.ar} size={64} align="center" /></div>
      </div>
      <div style={{ marginTop: 34, width: 1560, opacity: fade(t, ev.ex), transform: `translateY(${(1 - fade(t, ev.ex)) * 30}px)`, borderLeft: `8px solid ${C.gold}`, padding: "6px 34px" }}>
        <div dir="rtl" style={{ ...ARB, fontSize: 32, color: C.gold, fontWeight: 700 }}>مثال</div>
        <Words words={s.exwords} t={t} size={54} />
        <Ar text={s.exar} size={42} color="rgba(246,239,220,.8)" opacity={fade(t, ev.ex + 0.5)} />
      </div>
      <div style={{ position: "absolute", bottom: 90, display: "flex", flexDirection: "column", alignItems: "center", opacity: fade(t, ev.rep - 0.2, 0.3) }}>
        <div dir="rtl" style={{ ...ARB, fontSize: 70, fontWeight: 800, color: C.gold, transform: `scale(${pausing ? 1 + 0.06 * Math.sin(t * 8) : 1})` }}>🎤 ردّدها</div>
        <div style={{ width: 620, height: 12, background: "rgba(246,239,220,.15)", borderRadius: 8, marginTop: 6 }}><div style={{ width: `${pp * 100}%`, height: "100%", background: C.gold, borderRadius: 8 }} /></div>
      </div>
    </AbsoluteFill>
  );
};

const QuizScene: React.FC<{ s: any; t: number; f: number; fps: number }> = ({ s, t, f, fps }) => {
  const ev = s.ev; const reveal = t >= ev.ans;
  const cd = 5 - (t - ev.cd); const showCd = t >= ev.cd && !reveal;
  const sc = pop(f - s.start * fps, fps);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 120 }}>
      <div dir="rtl" style={{ ...ARB, fontSize: 40, fontWeight: 700, color: C.gold }}>سؤال {s.n} من {s.total}</div>
      <div dir="ltr" style={{ fontFamily: FONT, fontSize: 62, fontWeight: 800, color: C.cream, marginTop: 8, textAlign: "center", width: 1600, opacity: Math.min(1, sc) }}>{s.de}</div>
      <Ar text={s.ar} size={44} align="center" />
      <div style={{ display: "flex", gap: 40, marginTop: 40 }}>
        {s.opts.map((o: string, i: number) => {
          const ok = i === s.answer; const isAr = /[؀-ۿ]/.test(o);
          const bg = reveal ? (ok ? "rgba(76,195,138,.25)" : "rgba(15,27,45,.6)") : C.navy2;
          const br = reveal ? (ok ? C.green : "rgba(246,239,220,.1)") : "rgba(246,239,220,.25)";
          const appear = Math.min(1, pop(f - s.start * fps, fps, 0.5 + i * 0.25));
          return (
            <div key={i} style={{ width: 500, minHeight: 250, background: bg, border: `4px solid ${br}`, borderRadius: 32, padding: 30, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: (reveal && !ok ? 0.4 : 1) * appear, transform: `translateY(${(1 - appear) * 40}px) scale(${reveal && ok ? 1.05 : 1})` }}>
              <div style={{ width: 80, height: 80, borderRadius: 40, background: reveal && ok ? C.green : C.gold, color: C.navy, fontFamily: FONT, fontWeight: 800, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>{reveal && ok ? "✓" : "ABC"[i]}</div>
              {isAr ? <Ar text={o} size={46} color={C.cream} align="center" /> : <div dir="ltr" style={{ fontFamily: FONT, fontSize: 44, fontWeight: 700, color: C.cream, textAlign: "center" }}>{o}</div>}
            </div>
          );
        })}
      </div>
      {showCd && (
        <div style={{ position: "absolute", bottom: 100, width: 130, height: 130, borderRadius: 65, border: `10px solid ${C.gold}`, color: C.gold, fontFamily: FONT, fontWeight: 800, fontSize: 80, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.12 * (1 - (cd % 1))})` }}>{Math.ceil(cd)}</div>
      )}
      {reveal && <div dir="rtl" style={{ ...ARB, position: "absolute", bottom: 100, fontSize: 60, fontWeight: 800, color: C.green, opacity: fade(t, ev.ans) }}>الجواب الصحيح: {"ABC"[s.answer]}</div>}
    </AbsoluteFill>
  );
};

const ChapterScene: React.FC<{ s: any; f: number; fps: number }> = ({ s, f, fps }) => {
  const sc = pop(f - s.start * fps, fps);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: `radial-gradient(circle at 50% 40%, ${C.navy2}, ${C.navy})` }}>
      <div style={{ width: 170, height: 170, borderRadius: 85, background: C.gold, color: C.navy, fontFamily: FONT, fontWeight: 800, fontSize: 110, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${Math.min(1.1, sc)})` }}>{s.num}</div>
      <div dir="rtl" style={{ ...ARB, fontSize: 120, fontWeight: 800, color: C.cream, marginTop: 40, transform: `translateX(${(1 - Math.min(1, sc)) * 300}px)`, opacity: Math.min(1, sc) }}>{s.ar}</div>
      <div dir="ltr" style={{ fontFamily: FONT, fontSize: 60, fontWeight: 600, color: C.gold, marginTop: 6, transform: `translateX(${-(1 - Math.min(1, sc)) * 300}px)`, opacity: Math.min(1, sc) }}>{s.de}</div>
    </AbsoluteFill>
  );
};

const HookScene: React.FC<{ s: any; t: number; f: number; fps: number }> = ({ s, t, f, fps }) => {
  const sc = Math.min(1, pop(f, fps));
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: `radial-gradient(circle at 50% 35%, ${C.navy2}, ${C.navy})` }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0 }}><FlagStripe h={12} /></div>
      <div style={{ display: "flex", gap: 80, alignItems: "center", transform: `scale(${sc})` }}>
        <Doctor size={300} />
        <div style={{ textAlign: "center" }}>
          <div dir="ltr" style={{ fontFamily: FONT, fontSize: 170, fontWeight: 800, color: C.gold, lineHeight: 1 }}>Beim Arzt</div>
          <div dir="rtl" style={{ ...ARB, fontSize: 96, fontWeight: 800, color: C.cream, marginTop: 20, opacity: fade(t, 0.6) }}>{"خايف من موعد الطبيب في ألمانيا؟"}</div>
        </div>
        <Patient size={300} />
      </div>
      <div dir="rtl" style={{ ...ARB, fontSize: 52, fontWeight: 600, color: C.gold, marginTop: 70, opacity: fade(t, 4), textAlign: "center", width: 1500 }}>تعلّم محادثة كاملة عند الطبيب: صِف الألم والحرارة وافهم الدكتور</div>
      <div dir="ltr" style={{ fontFamily: FONT, fontSize: 38, color: "rgba(246,239,220,.8)", marginTop: 20, opacity: fade(t, 9) }}>B1 · DTZ · Alltag in Deutschland</div>
    </AbsoluteFill>
  );
};

const OutroScene: React.FC<{ s: any; t: number; f: number; fps: number }> = ({ s, t, f, fps }) => {
  const sc = Math.min(1, pop(f - s.start * fps, fps));
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: `radial-gradient(circle at 50% 40%, ${C.navy2}, ${C.navy})` }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0 }}><FlagStripe h={12} /></div>
      <div style={{ transform: `scale(${sc})` }}><Wordmark size={190} /></div>
      <div dir="rtl" style={{ ...ARB, fontSize: 90, fontWeight: 800, color: C.gold, marginTop: 50, opacity: fade(t, s.start + 1) }}>تابع القناة</div>
      <div dir="ltr" style={{ fontFamily: FONT, fontSize: 64, fontWeight: 700, color: C.cream, marginTop: 20, opacity: fade(t, s.start + 2) }}>https://zeilezeile.online</div>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const { t, f, fps } = useT();
  const s = TL.scenes.find((x: any) => t >= x.start && t < x.start + x.dur) ?? TL.scenes[TL.scenes.length - 1];
  const full = s.type === "hook" || s.type === "chapter" || s.type === "outro";
  const label = ({ line: "المحادثة", slow: "الوضع البطيء", phrase: "العبارات المهمة", quiz: "اختبار سريع" } as any)[s.type];
  return (
    <AbsoluteFill style={{ background: `linear-gradient(160deg, ${C.navy}, ${C.navy2})`, fontFamily: FONT }}>
      {s.type === "hook" && <HookScene s={s} t={t} f={f} fps={fps} />}
      {s.type === "chapter" && <ChapterScene s={s} f={f} fps={fps} />}
      {s.type === "line" && <LineScene s={s} t={t} f={f} fps={fps} />}
      {s.type === "slow" && <SlideScene s={s} t={t} f={f} fps={fps} />}
      {s.type === "phrase" && <PhraseScene s={s} t={t} f={f} fps={fps} />}
      {s.type === "quiz" && <QuizScene s={s} t={t} f={f} fps={fps} />}
      {s.type === "outro" && <OutroScene s={s} t={t} f={f} fps={fps} />}
      {!full && (
        <>
          <div style={{ position: "absolute", left: 50, top: 36 }}><Wordmark size={44} /></div>
          <div dir="rtl" style={{ ...ARB, position: "absolute", right: 50, top: 30, fontSize: 40, fontWeight: 700, color: C.gold }}>{label}</div>
        </>
      )}
      <div style={{ position: "absolute", left: 0, bottom: 0, height: 8, width: "100%", background: "rgba(246,239,220,.12)" }}>
        <div style={{ height: "100%", width: `${(t / TL.total) * 100}%`, background: C.gold }} />
      </div>
    </AbsoluteFill>
  );
};
