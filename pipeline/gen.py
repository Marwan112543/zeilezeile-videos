import sys, json, wave, subprocess, os, hashlib
import numpy as np
sys.path.insert(0,'/tmp/w')
from content import *
from piper import PiperVoice, SynthesisConfig
SR=44100
V={'A':'de_DE-thorsten-high','P':'de_DE-kerstin-low','AR':'ar_JO-kareem-medium'}
voices={}
def voice(k):
    if k not in voices: voices[k]=PiperVoice.load(f'/tmp/w/voices/{V[k]}.onnx')
    return voices[k]
os.makedirs('/tmp/w/build/clips',exist_ok=True)
def tts(who,text,ls=1.0):
    h=hashlib.md5(f'{who}|{text}|{ls}'.encode()).hexdigest()[:12]
    raw=f'/tmp/w/build/clips/{h}.raw.wav'; out=f'/tmp/w/build/clips/{h}.wav'
    if not os.path.exists(out):
        with wave.open(raw,'wb') as w: voice(who).synthesize_wav(text,w,syn_config=SynthesisConfig(length_scale=ls))
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',raw,'-ar',str(SR),'-ac','1','-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse','-c:a','pcm_s16le',out],check=True)
    with wave.open(out) as w: a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return a
# voice level matching per speaker (rough)
GAIN={'A':1.0,'P':1.0,'AR':1.0}
buf=[]; t=0.0
def put(a,gain=1.0):
    global t
    st=t; buf.append((int(round(t*SR)),a*gain)); t+=len(a)/SR; return st,t
def sil(s):
    global t; t+=s
def beep(freq,dur,vol=0.25):
    n=int(dur*SR); x=np.arange(n)/SR
    return (np.sin(2*np.pi*freq*x)*np.minimum(1,np.minimum(x/0.005,(dur-x)/0.03))*vol).astype(np.float32)
def wtimes(text,st,en):
    ws=text.split(); tot=sum(len(w)+1 for w in ws); c=0; out=[]
    for w in ws:
        a=st+(en-st)*c/tot; c+=len(w)+1; out.append([w,round(a,3)])
    return out
TL=[]
# HOOK
s0=t; a=tts('AR',HOOK_AR); st,en=put(a); sil(1.2)
TL.append(dict(type='hook',start=s0,end=t,title="عند الطبيب في ألمانيا",de=TOPIC_DE,points=HOOK_POINTS,vo=[st,en]))
def card(key):
    global t
    s0=t; ar,de,vo=CARDS[key]; st,en=(None,None)
    sil(0.4)
    if vo: st,en=put(tts('AR',vo))
    sil(0.7)
    TL.append(dict(type='card',key=key,start=s0,end=t,ar=ar,de=de))
card('dialogue')
lines=[]
s0=t
for i,(sp,de,ar) in enumerate(D):
    sil(0.35); st,en=put(tts(sp,de)); sil(0.35)
    lines.append(dict(idx=i,speaker=sp,de=de,ar=ar,start=st,end=en,words=wtimes(de,st,en),seg_start=st-0.35,seg_end=en+0.35))
TL.append(dict(type='dialogue',start=s0,end=t,lines=lines))
card('slow')
s0=t; sl=[]
for k,i in enumerate(SLOW):
    sp,de,ar=D[i-1]
    sil(0.4); st,en=put(tts(sp,de,1.45)); 
    p0=t; sil(2.8 if len(de)<60 else 3.6); p1=t
    sl.append(dict(idx=i-1,n=k+1,total=len(SLOW),speaker=sp,de=de,ar=ar,start=st,end=en,pause=[p0,p1],words=wtimes(de,st,en),seg_start=st-0.4,seg_end=p1))
TL.append(dict(type='slow',start=s0,end=t,lines=sl))
card('phrases')
s0=t; ph=[]
for k,(de,arl,exp,ex,exar) in enumerate(PH):
    seg0=t; sil(0.4)
    a0,a1=put(tts('A',de,1.1)); sil(0.5)
    e0,e1=put(tts('AR',exp)); sil(0.5)
    x0,x1=put(tts('A',ex)); sil(0.9)
    ph.append(dict(n=k+1,total=len(PH),de=de,ar=arl,exp=exp,ex=ex,exar=exar,de_t=[a0,a1],exp_t=[e0,e1],ex_t=[x0,x1],ex_words=wtimes(ex,x0,x1),de_words=wtimes(de,a0,a1),start=seg0,end=t))
TL.append(dict(type='phrases',start=s0,end=t,items=ph))
card('quiz')
s0=t; qs=[]
for k,(qar,opts,ci,_,_) in enumerate(Q):
    seg0=t; sil(0.4)
    put(tts('AR',Q_AR_VOICE[k])); 
    if Q_DE_VOICE[k]:
        sil(0.4); put(tts('A',Q_DE_VOICE[k]))
    sil(0.5)
    ot=[]
    for j,(lg,tx) in enumerate(opts):
        letter="أبج"[j]
        o0,o1=put(tts('AR',letter+".")) ; sil(0.15)
        a0,a1=put(tts('A' if lg=='de' else 'AR',tx)); sil(0.45); ot.append([o0,a1])
    c0=t
    for c in range(5,0,-1):
        buf.append((int(round(t*SR)),beep(880 if c>1 else 1175,0.12))); sil(1.0)
    c1=t
    an0=t; buf.append((int(round(t*SR)),np.concatenate([beep(660,0.12),beep(990,0.25)]))); sil(0.5)
    put(tts('AR',Q_ANS_VOICE[k])); sil(0.4)
    if Q[k][3] and Q_DE_VOICE[k] is None: put(tts('A',Q[k][3])); sil(0.4)
    sil(0.8)
    qs.append(dict(n=k+1,total=len(Q),q=qar,opts=[o[1] for o in opts],optlang=[o[0] for o in opts],correct=ci,opt_t=ot,count=[c0,c1],ans=[an0,t],ans_text=Q[k][4],start=seg0,end=t,qde=Q_DE_VOICE[k]))
TL.append(dict(type='quiz',start=s0,end=t,items=qs))
s0=t; sil(0.5); st,en=put(tts('AR',OUTRO_AR)); sil(2.5)
TL.append(dict(type='outro',start=s0,end=t))
total=t
audio=np.zeros(int((total+1)*SR),dtype=np.float32)
for s,a in buf: audio[s:s+len(a)]+=a
audio=np.clip(audio,-1,1)
import scipy.io.wavfile as sw
sw.write('/tmp/w/build/raw.wav',SR,(audio*32767).astype(np.int16))
json.dump(dict(total=total,sections=TL),open('/tmp/w/build/timeline.json','w'),ensure_ascii=False,indent=1)
print('total',total, [ (s['type'],round(s['start']),round(s['end'])) for s in TL])
