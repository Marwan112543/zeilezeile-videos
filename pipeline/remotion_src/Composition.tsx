import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import tl from "./timeline.json";
import { FontFaces, C, Wordmark, cairo, nunito, Doctor, Patient } from "./brand";

type AnyS = any;
const sections = tl.sections as AnyS[];
const TOTAL = tl.total;

const AR: React.CSSProperties = { fontFamily: cairo, direction: "rtl", unicodeBidi: "isolate" as any };

const useSpr = (t: number, start: number, delay = 0) => {
  const { fps } = useVideoConfig();
  const f = Math.max(0, Math.round((t - start - delay) * fps));
  return spring({ frame: f, fps, config: { damping: 16, stiffness: 120 } });
};

const Words: React.FC<{ words: [string, number][]; t: number; size: number; end: number }> = ({ words, t, size, end }) => (
  <div style={{ fontFamily: nunito, fontWeight: 700, fontSize: size, lineHeight: 1.25, color: C.cream, direction: "ltr" }}>
    {words.map(([w, s], i) => {
      const next = i + 1 < words.length ? words[i + 1][1] : end;
      const cur = t >= s && t < next;
      const done = t >= next;
      return (
        <span key={i} style={{ display: "inline-block", marginRight: size * 0.28, color: cur ? C.gold : C.cream, opacity: cur || done ? 1 : 0.5, transform: cur ? "scale(1.06)" : "none", transition: "none" }}>
          {w}
        </span>
      );
    })}
  </div>
);

const Chrome: React.FC<{ t: number; label: string }> = ({ t, label }) => (
  <>
    <div style={{ position: "absolute", left: 56, top: 36 }}><Wordmark size={44} /></div>
    <div style={{ position: "absolute", right: 56, top: 40, ...AR, fontSize: 34, fontWeight: 700, color: C.gold, background: "rgba(230,184,74,0.12)", padding: "4px 26px", borderRadius: 40 }}>{label}</div>
    <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: 10, background: "rgba(255,255,255,0.08)" }}>
      <div style={{ width: `${(t / TOTAL) * 100}%`, height: "100%", background: C.gold }} />
    </div>
  </>
);

const Hook: React.FC<{ s: AnyS; t: number }> = ({ s, t }) => {
  const a = useSpr(t, s.start);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", left: 150, top: 330, transform: `translateX(${(1 - a) * -300}px)`, opacity: a }}><Doctor size={330} talk={(t * 6) % 1 > 0.5 ? 1 : 0} /></div>
      <div style={{ position: "absolute", right: 150, top: 330, transform: `translateX(${(1 - a) * 300}px)`, opacity: a }}><Patient size={330} /></div>
      <div style={{ textAlign: "center", transform: `scale(${0.8 + a * 0.2})`, opacity: a }}>
        <div style={{ ...AR, fontSize: 112, fontWeight: 900, color: C.gold, lineHeight: 1.2 }}>{s.title}</div>
        <div style={{ fontFamily: nunito, fontSize: 96, fontWeight: 800, color: C.cream, marginTop: 4 }}>{s.de}</div>
        <div style={{ marginTop: 50, display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
          {s.points.map((p: string, i: number) => {
            const b = useSpr(t, s.start, 5 + i * 3.2);
            return (
              <div key={i} style={{ ...AR, fontSize: 56, fontWeight: 700, color: C.cream, opacity: b, transform: `translateY(${(1 - b) * 40}px)` }}>
                <span style={{ color: C.green }}>✓ </span>{p}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CardS: React.FC<{ s: AnyS; t: number }> = ({ s, t }) => {
  const a = useSpr(t, s.start);
  const nums: Record<string, string> = { dialogue: "1", slow: "2", phrases: "3", quiz: "4", outro: "" };
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", opacity: a, transform: `translateY(${(1 - a) * 60}px) scale(${0.9 + 0.1 * a})` }}>
        <div style={{ width: 150, height: 150, borderRadius: 75, border: `6px solid ${C.gold}`, margin: "0 auto 30px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: nunito, fontWeight: 800, fontSize: 90, color: C.gold }}>{nums[s.key]}</div>
        <div style={{ ...AR, fontSize: 130, fontWeight: 900, color: C.cream }}>{s.ar}</div>
        <div style={{ fontFamily: nunito, fontSize: 64, fontWeight: 700, color: C.gold, marginTop: 10 }}>{s.de}</div>
      </div>
    </AbsoluteFill>
  );
};

const Bubble: React.FC<{ l: AnyS; t: number; showArabic?: boolean; extra?: React.ReactNode; talking: boolean }> = ({ l, t, extra, talking }) => {
  const a = useSpr(t, l.seg_start);
  const doc = l.speaker === "A";
  const talk = talking ? ((t * 7) % 1 > 0.5 ? 1 : 0) : 0;
  const avatar = doc ? <Doctor size={250} talk={talk} /> : <Patient size={250} talk={talk} />;
  return (
    <div style={{ display: "flex", flexDirection: doc ? "row" : "row-reverse", alignItems: "center", gap: 50, width: 1700, opacity: a, transform: `translateX(${(1 - a) * (doc ? -120 : 120)}px)` }}>
      <div style={{ flex: "none", textAlign: "center" }}>
        {avatar}
        <div style={{ ...AR, fontSize: 36, fontWeight: 700, color: C.gold, marginTop: 6 }}>{doc ? "الطبيب" : "المريضة"}</div>
      </div>
      <div style={{ flex: 1, background: doc ? C.navy2 : "#2a2f5a", border: `3px solid ${talking ? C.gold : "rgba(255,255,255,0.12)"}`, borderRadius: 40, borderTopLeftRadius: doc ? 8 : 40, borderTopRightRadius: doc ? 40 : 8, padding: "36px 48px", boxShadow: "0 10px 40px rgba(0,0,0,0.35)" }}>
        <Words words={l.words} t={t} size={l.de.length > 100 ? 50 : 58} end={l.end} />
        <div style={{ ...AR, fontSize: l.de.length > 100 ? 42 : 48, fontWeight: 500, color: C.gold, marginTop: 22, lineHeight: 1.45 }}>{l.ar}</div>
        {extra}
      </div>
    </div>
  );
};

const Dialogue: React.FC<{ s: AnyS; t: number }> = ({ s, t }) => {
  const idx = s.lines.findIndex((l: AnyS) => t >= l.seg_start && t < l.seg_end);
  const cur = s.lines[Math.max(0, idx === -1 ? (t < s.lines[0].seg_start ? 0 : s.lines.length - 1) : idx)];
  const prev = cur.idx > 0 ? s.lines[cur.idx - 1] : null;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      {prev && (
        <div style={{ position: "absolute", top: 130, width: 1500, textAlign: "center", fontFamily: nunito, fontSize: 34, color: C.cream, opacity: 0.35, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{prev.de}</div>
      )}
      <div style={{ marginTop: 40 }}>
        <Bubble key={cur.idx} l={cur} t={t} talking={t >= cur.start && t <= cur.end} />
      </div>
      <div style={{ position: "absolute", bottom: 50, fontFamily: nunito, fontSize: 30, color: C.cream, opacity: 0.5 }}>{cur.idx + 1} / {s.lines.length}</div>
    </AbsoluteFill>
  );
};

const Slow: React.FC<{ s: AnyS; t: number }> = ({ s, t }) => {
  const l = s.lines.find((x: AnyS) => t >= x.seg_start && t < x.seg_end) ?? s.lines[s.lines.length - 1];
  const inPause = t >= l.pause[0];
  const prog = inPause ? (t - l.pause[0]) / (l.pause[1] - l.pause[0]) : 0;
  const pulse = 1 + 0.06 * Math.sin(t * 8);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", top: 135, fontFamily: nunito, fontSize: 34, color: C.gold, fontWeight: 700 }}>🐢  {l.n} / {l.total}</div>
      <div key={l.n} style={{ width: 1600, display: "flex", flexDirection: "column", alignItems: "center", gap: 30, marginTop: -40 }}>
        <div style={{ textAlign: "center", width: 1500, background: C.navy2, borderRadius: 40, padding: "40px 50px", border: `3px solid ${inPause ? C.gold : "rgba(255,255,255,0.12)"}` }}>
          <div style={{ display: "flex", justifyContent: "center" }}><Words words={l.words} t={inPause ? 999 : t} size={l.de.length > 100 ? 54 : 64} end={l.end} /></div>
          <div style={{ ...AR, fontSize: 48, color: C.gold, marginTop: 20, lineHeight: 1.4 }}>{l.ar}</div>
        </div>
        <div style={{ height: 190, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          {inPause ? (
            <>
              <div style={{ ...AR, fontSize: 96, fontWeight: 900, color: C.green, transform: `scale(${pulse})` }}>🗣️ ردّدها</div>
              <div style={{ width: 600, height: 14, background: "rgba(255,255,255,0.15)", borderRadius: 7, marginTop: 14 }}>
                <div style={{ width: `${prog * 100}%`, height: "100%", background: C.green, borderRadius: 7 }} />
              </div>
            </>
          ) : (
            <div style={{ ...AR, fontSize: 52, color: C.cream, opacity: 0.8 }}>🎧 استمع</div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Phrases: React.FC<{ s: AnyS; t: number }> = ({ s, t }) => {
  const p = s.items.find((x: AnyS) => t >= x.start && t < x.end) ?? s.items[s.items.length - 1];
  const a = useSpr(t, p.start);
  const showExp = t >= p.exp_t[0] - 0.2;
  const showEx = t >= p.ex_t[0] - 0.2;
  const e = useSpr(t, p.exp_t[0] - 0.2);
  const x = useSpr(t, p.ex_t[0] - 0.2);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 150 }}>
      <div style={{ fontFamily: nunito, fontSize: 34, fontWeight: 700, color: C.gold }}>{p.n} / {p.total}</div>
      <div style={{ opacity: a, transform: `translateY(${(1 - a) * 40}px)`, textAlign: "center", marginTop: 6 }}>
        <div style={{ display: "flex", justifyContent: "center" }}><Words words={p.de_words} t={t} size={86} end={p.de_t[1]} /></div>
        <div style={{ ...AR, fontSize: 64, fontWeight: 700, color: C.gold, marginTop: 6 }}>{p.ar}</div>
      </div>
      <div style={{ width: 1560, minHeight: 210, marginTop: 34, opacity: showExp ? e : 0, transform: `translateY(${(1 - e) * 30}px)`, background: "rgba(255,255,255,0.06)", borderRadius: 30, padding: "24px 44px" }}>
        <div style={{ ...AR, fontSize: 42, fontWeight: 500, color: C.cream, lineHeight: 1.6 }}>💡 {p.exp}</div>
      </div>
      <div style={{ width: 1560, marginTop: 28, opacity: showEx ? x : 0, transform: `translateY(${(1 - x) * 30}px)`, background: C.navy2, border: `3px solid ${C.gold}`, borderRadius: 30, padding: "22px 44px", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center" }}><Words words={p.ex_words} t={t} size={50} end={p.ex_t[1]} /></div>
        <div style={{ ...AR, fontSize: 40, color: C.gold, marginTop: 8 }}>{p.exar}</div>
      </div>
    </AbsoluteFill>
  );
};

const Quiz: React.FC<{ s: AnyS; t: number }> = ({ s, t }) => {
  const q = s.items.find((x: AnyS) => t >= x.start && t < x.end) ?? s.items[s.items.length - 1];
  const a = useSpr(t, q.start);
  const counting = t >= q.count[0] && t < q.count[1];
  const answered = t >= q.ans[0];
  const left = Math.ceil(q.count[1] - t);
  const letters = ["أ", "ب", "ج"];
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 140 }}>
      <div style={{ fontFamily: nunito, fontSize: 34, fontWeight: 700, color: C.gold }}>Quiz {q.n} / {q.total}</div>
      <div style={{ ...AR, width: 1600, textAlign: "center", fontSize: 62, fontWeight: 700, color: C.cream, lineHeight: 1.4, marginTop: 14, opacity: a, transform: `translateY(${(1 - a) * 40}px)` }}>{q.q}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 36, width: 1400 }}>
        {q.opts.map((o: string, i: number) => {
          const shown = t >= q.opt_t[i][0] - 0.3;
          const sp = useSpr(t, q.opt_t[i][0] - 0.3);
          const ok = answered && i === q.correct;
          const bad = answered && i !== q.correct;
          return (
            <div key={i} style={{ opacity: shown ? (bad ? 0.35 : sp) : 0, transform: `translateX(${(1 - sp) * 80}px)`, display: "flex", alignItems: "center", gap: 30, background: ok ? "rgba(62,207,142,0.2)" : C.navy2, border: `4px solid ${ok ? C.green : "rgba(255,255,255,0.12)"}`, borderRadius: 28, padding: "18px 36px", direction: "ltr" }}>
              <div style={{ ...AR, width: 80, height: 80, borderRadius: 40, background: ok ? C.green : C.gold, color: C.navy, fontSize: 44, lineHeight: 1, paddingBottom: 6, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{letters[i]}</div>
              {q.optlang[i] === "de" ? (
                <div style={{ fontFamily: nunito, fontSize: 56, fontWeight: 700, color: C.cream }}>{o}</div>
              ) : (
                <div style={{ ...AR, fontSize: 58, fontWeight: 700, color: C.cream }}>{o}</div>
              )}
              {ok && <div style={{ marginLeft: "auto", fontSize: 60, color: C.green }}>✓</div>}
            </div>
          );
        })}
      </div>
      {counting && (
        <div style={{ position: "absolute", right: 110, bottom: 110, width: 150, height: 150, borderRadius: 75, border: `8px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: nunito, fontSize: 90, fontWeight: 800, color: C.gold }}>{left}</div>
      )}
      {answered && <div style={{ ...AR, position: "absolute", bottom: 90, fontSize: 52, fontWeight: 700, color: C.green }}>{q.ans_text}</div>}
    </AbsoluteFill>
  );
};

const Outro: React.FC<{ s: AnyS; t: number }> = ({ s, t }) => {
  const a = useSpr(t, s.start);
  const b = useSpr(t, s.start, 3);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", opacity: a, transform: `scale(${0.85 + a * 0.15})` }}>
        <Wordmark size={150} />
        <div style={{ ...AR, fontSize: 84, fontWeight: 900, color: C.gold, marginTop: 40, background: "rgba(230,184,74,0.14)", padding: "10px 60px", borderRadius: 60, display: "inline-block", transform: `scale(${1 + 0.04 * Math.sin(t * 6)})` }}>🔔 تابع القناة</div>
        <div style={{ fontFamily: nunito, fontSize: 64, fontWeight: 700, color: C.cream, marginTop: 40, opacity: b }}>https://zeilezeile.online</div>
        <div style={{ ...AR, fontSize: 44, color: C.cream, opacity: 0.8 * b, marginTop: 20 }}>اكتب في التعليقات الموقف القادم الذي تريده</div>
      </div>
    </AbsoluteFill>
  );
};

const LABELS: Record<string, string> = { hook: "عند الطبيب", card: "", dialogue: "المحادثة", slow: "ردّدها ببطء", phrases: "جمل مهمة", quiz: "اختبار", outro: "ZeileZeile" };

export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  let s = sections.find((x) => t >= x.start && t < x.end) ?? sections[sections.length - 1];
  const label = s.type === "card" ? s.ar : LABELS[s.type];
  const fade = Math.min(1, (t - s.start) / 0.25, (s.end - t) / 0.25);
  const drift = (t * 8) % 120;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 20%, ${C.navy2} 0%, ${C.navy} 70%)` }}>
      <AbsoluteFill style={{ opacity: 0.07, backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "120px 120px", backgroundPosition: `${drift}px ${drift}px` }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 8, display: "flex" }}>
        <div style={{ flex: 1, background: "#111" }} /><div style={{ flex: 1, background: "#dd0000" }} /><div style={{ flex: 1, background: "#ffce00" }} />
      </div>
      <AbsoluteFill style={{ opacity: Math.max(0, fade) }}>
        {s.type === "hook" && <Hook s={s} t={t} />}
        {s.type === "card" && <CardS s={s} t={t} />}
        {s.type === "dialogue" && <Dialogue s={s} t={t} />}
        {s.type === "slow" && <Slow s={s} t={t} />}
        {s.type === "phrases" && <Phrases s={s} t={t} />}
        {s.type === "quiz" && <Quiz s={s} t={t} />}
        {s.type === "outro" && <Outro s={s} t={t} />}
      </AbsoluteFill>
      <FontFaces />
      <Chrome t={t} label={label} />
    </AbsoluteFill>
  );
};
