# -*- coding: utf-8 -*-
import sys, os, json, wave, hashlib, subprocess
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from content import *
from piper import PiperVoice, SynthesisConfig
W = "/tmp/claude-0/work"
OUT = sys.argv[1]  # output dir
os.makedirs(OUT, exist_ok=True); os.makedirs(W+"/cache", exist_ok=True)
SR = 24000
VOICES = {"A": "de_DE-eva_k-x_low", "B": "de_DE-thorsten-high", "AR": "ar_JO-kareem-medium"}
loaded = {}
def voice(k):
    if k not in loaded:
        loaded[k] = PiperVoice.load(f"{W}/voices/{VOICES[k]}.onnx")
    return loaded[k]
def synth(text, v, ls=1.0):
    h = hashlib.md5(f"{v}|{ls}|{text}".encode()).hexdigest()
    p = f"{W}/cache/{h}.npy"
    if os.path.exists(p): return np.load(p)
    raw = f"{W}/cache/{h}.wav"
    with wave.open(raw, "wb") as wf:
        voice(v).synthesize_wav(text, wf, syn_config=SynthesisConfig(length_scale=ls, sentence_silence=0.25))
    r = subprocess.run(["ffmpeg","-v","error","-i",raw,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True)
    a = np.frombuffer(r.stdout, dtype=np.float32).copy()
    # trim silence at the edges
    thr = 0.01; idx = np.where(np.abs(a) > thr)[0]
    if len(idx): a = a[max(0, idx[0]-int(0.05*SR)): idx[-1]+int(0.12*SR)]
    np.save(p, a); return a

clips = []  # (t, array)
t = 0.0
def put(text, v, ls=1.0, gap=0.0):
    global t
    a = synth(text, v, ls); d = len(a)/SR
    clips.append((t, a)); t0 = t; t += d + gap
    return t0, t0 + d
def wait(s):
    global t; t += s
def tick(at):
    n = int(0.09*SR); x = np.arange(n)/SR
    clips.append((at, (0.18*np.sin(2*np.pi*880*x)*np.exp(-x*35)).astype(np.float32)))

sections = []
# HOOK
s0 = t; wait(0.5); lines = []
for l in HOOK:
    a, b = put(l, "AR", 1.0, 0.5); lines.append({"t0": a, "t1": b, "ar": l})
wait(0.6)
sections.append({"type": "hook", "start": s0, "end": t, "lines": lines})

def card(key):
    global t
    s = t; wait(0.5)
    put(CHAPTER_VOICE[key], "AR"); wait(0.9)
    sections.append({"type": "card", "key": key, "start": s, "end": t, "ch": CHAPTERS[key]})

# DIALOGUE
card("dialogue")
s0 = t; wait(0.6); lines = []
for spk, de, ar in DIALOGUE:
    a, b = put(de, spk, 1.0, 0.7); lines.append({"t0": a, "t1": b, "spk": spk, "de": de, "ar": ar})
wait(0.5)
sections.append({"type": "dialogue", "start": s0, "end": t, "lines": lines})

# SLOW
card("slow")
s0 = t; wait(0.6); lines = []
for i, (spk, de, ar) in enumerate(DIALOGUE):
    a, b = put(de, spk, 1.45)
    lines.append({"t0": a, "t1": b, "p1": b + 3.2, "spk": spk, "de": de, "ar": ar, "n": i+1})
    wait(3.2 + 0.4)
sections.append({"type": "slow", "start": s0, "end": t, "lines": lines, "total": len(DIALOGUE)})

# KEYS
card("keys")
s0 = t; wait(0.5); items = []
for i, (de, arm, exp, ex, exar) in enumerate(KEYS):
    st = t
    a1, b1 = put(de.replace("…", ""), "B", 1.15, 0.5)
    a2, b2 = put(exp, "AR", 1.0, 0.6)
    a3, b3 = put(ex, "A", 1.0, 0.0)
    wait(1.2)
    items.append({"start": st, "end": t, "de": de, "arm": arm, "exp": exp, "ex": ex, "exar": exar,
                  "tp": [a1, b1], "te": [a2, b2], "tx": [a3, b3], "n": i+1})
sections.append({"type": "keys", "start": s0, "end": t, "items": items, "total": len(KEYS)})

# QUIZ
card("quiz")
s0 = t; wait(0.4); qs = []
for i, (q, qar, opts, ok) in enumerate(QUIZ):
    st = t
    put(f"Frage {i+1}.", "B", 1.0, 0.3)
    qa, qb = put(q, "B", 1.0, 0.5)
    ot = []
    for j, (od, oa) in enumerate(opts):
        a, b = put(f"{'ABC'[j]}: {od}", "A", 1.0, 0.35); ot.append([a, b])
    cd0 = t
    for k in range(5): tick(cd0 + k)
    wait(5.0)
    ans0 = t
    put("Die richtige Antwort ist", "B", 1.0, 0.25)
    put(f"{'ABC'[ok]}: {opts[ok][0]}", "A", 1.0, 0.0)
    wait(1.4)
    qs.append({"start": st, "end": t, "q": q, "qar": qar, "opts": opts, "ok": ok, "n": i+1,
               "cd0": cd0, "ans0": ans0, "ot": ot, "qt": [qa, qb]})
sections.append({"type": "quiz", "start": s0, "end": t, "qs": qs, "total": len(QUIZ)})

# OUTRO
s0 = t; wait(0.5)
a, b = put(OUTRO_AR, "AR", 1.0, 0.5)
c, d = put(OUTRO_DE, "B", 1.0, 0.0)
wait(2.0)
sections.append({"type": "outro", "start": s0, "end": t, "de": OUTRO_DE})

total = t
buf = np.zeros(int((total + 1) * SR), dtype=np.float32)
for st, a in clips:
    i = int(st * SR); buf[i:i+len(a)] += a
pcm = (np.clip(buf, -1, 1) * 32767).astype(np.int16)
raw = f"{OUT}/mix_raw.wav"
with wave.open(raw, "wb") as wf:
    wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(pcm.tobytes())
subprocess.run(["ffmpeg","-y","-v","error","-i",raw,"-af","loudnorm=I=-16:TP=-1.5:LRA=11","-ar","48000","-ac","2",f"{OUT}/audio.wav"],check=True)
json.dump({"fps": 30, "total": total + 0.5, "sections": sections}, open(f"{OUT}/timeline.json", "w"), ensure_ascii=False, indent=1)
print("total seconds", total, "=", int(total//60), "min", round(total%60))
for s in sections: print(s["type"], round(s["start"],1), round(s["end"],1))
