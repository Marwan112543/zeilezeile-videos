import wave, json, subprocess, sys, os, re
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from content import *
from piper import PiperVoice, SynthesisConfig
W="/tmp/w"; OUT="/tmp/w/zz/build/out"; os.makedirs(OUT+"/clips",exist_ok=True)
SR=24000
voices={"A":PiperVoice.load(f"{W}/voices_dl/de_DE-thorsten-high.onnx"),
        "B":PiperVoice.load(f"{W}/voices_dl/de_DE-ramona-low.onnx"),
        "AR":PiperVoice.load(f"{W}/voices_dl/ar_JO-kareem-medium.onnx")}
n=[0]
def tts(v,text,slow=False):
    n[0]+=1
    raw=f"{OUT}/clips/{n[0]:04d}.wav"
    cfg=SynthesisConfig(length_scale=1.4 if slow else 1.0)
    text=text.replace("„","").replace("“","")
    with wave.open(raw,"wb") as w: voices[v].synthesize_wav(text,w,syn_config=cfg)
    with wave.open(raw) as w:
        sr=w.getframerate(); d=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    # resample
    x=np.interp(np.linspace(0,len(d)-1,int(len(d)*SR/sr)),np.arange(len(d)),d)
    # trim silence edges
    idx=np.where(np.abs(x)>0.01)[0]
    if len(idx): x=x[max(0,idx[0]-int(.04*SR)):idx[-1]+int(.08*SR)]
    rms=np.sqrt(np.mean(x**2))+1e-9
    x=x*(10**(-21/20)/rms)
    x=np.clip(x,-0.98,0.98)
    return x
class Track:
    def __init__(s): s.chunks=[]; s.t=0.0
    def silence(s,sec): s.chunks.append(np.zeros(int(sec*SR),dtype=np.float32)); s.t+=sec
    def add(s,x):
        st=s.t; s.chunks.append(x.astype(np.float32)); d=len(x)/SR; s.t+=d; return st,d
T=Track(); scenes=[]
def words_timing(text,st,d):
    ws=text.split()
    wt=[len(re.sub(r'\W','',w))+1+(2.5 if w[-1] in ".,?!;:" else 0) for w in ws]
    tot=sum(wt); out=[]; c=0
    for w,x in zip(ws,wt):
        out.append({"w":w,"t0":st+d*c/tot,"t1":st+d*(c+x)/tot}); c+=x
    return out
def arscene(typ,key,**kw):
    st,d=T.add(tts("AR",AR_VOICE[key] if isinstance(key,str) else key)); return st,d
# HOOK
st,d=T.add(tts("AR",AR_VOICE["hook"])); T.silence(0.6)
scenes.append(dict(type="hook",start=0,dur=T.t))
# chapters
def chapter(n_,key,ar,de):
    s0=T.t; st,d=T.add(tts("AR",AR_VOICE[key])); T.silence(0.7)
    scenes.append(dict(type="chapter",num=n_,ar=ar,de=de,start=s0,dur=T.t-s0))
chapter(1,"ch1","المحادثة كاملة","Das ganze Gespräch")
for i,(sp,de,ar,_) in enumerate(DIALOGUE):
    s0=T.t; st,d=T.add(tts(sp,de)); T.silence(0.7)
    scenes.append(dict(type="line",idx=i,speaker=sp,de=de,ar=ar,start=s0,dur=T.t-s0,audio_start=st,audio_dur=d,words=words_timing(de,st,d)))
chapter(2,"ch2","الوضع البطيء — ردّدها","Langsam sprechen")
for k,i in enumerate(SLOW_IDX):
    sp,de,ar,_=DIALOGUE[i]; s0=T.t
    st,d=T.add(tts(sp,de,slow=True)); pause=3.0; T.silence(pause+0.4)
    scenes.append(dict(type="slow",idx=i,n=k+1,total=len(SLOW_IDX),speaker=sp,de=de,ar=ar,start=s0,dur=T.t-s0,audio_start=st,audio_dur=d,pause_start=st+d,pause=pause,words=words_timing(de,st,d)))
chapter(3,"ch3","العبارات المهمة","Wichtige Wörter & Sätze")
for k,(de,ar,arv,ex,exar) in enumerate(PHRASES):
    s0=T.t; ev={}
    st,d=T.add(tts("A",de)); ev["de"]=st; ev["de_end"]=st+d; T.silence(0.4)
    st,d=T.add(tts("AR",arv)); ev["ar"]=st; ev["ar_end"]=st+d; T.silence(0.5)
    st,d=T.add(tts("B",ex)); ev["ex"]=st; ev["ex_end"]=st+d; T.silence(0.5)
    # repeat slow
    st,d=T.add(tts("A",de,slow=True)); ev["rep"]=st; ev["rep_end"]=st+d; T.silence(2.8)
    ev["pause_end"]=T.t
    T.silence(0.5)
    scenes.append(dict(type="phrase",n=k+1,total=len(PHRASES),de=de,ar=ar,ex=ex,exar=exar,start=s0,dur=T.t-s0,ev=ev,words=words_timing(de,ev["de"],ev["de_end"]-ev["de"]),exwords=words_timing(ex,ev["ex"],ev["ex_end"]-ev["ex"])))
chapter(4,"ch4","اختبار سريع","Kleines Quiz")
for k,(qde,qar,opts,ans,rd,ansde) in enumerate(QUIZ):
    s0=T.t; ev={}
    st,d=T.add(tts("AR",AR_VOICE["q"][k])); T.silence(0.3)
    st,d=T.add(tts("A",qde)); ev["q"]=st; ev["q_end"]=st+d; T.silence(0.4)
    ev["opts"]=[]
    if rd:
        for j,o in enumerate(opts):
            st,d=T.add(tts("A","ABC"[j]+": "+o if False else o)); ev["opts"].append(st); T.silence(0.35)
    ev["cd"]=T.t; T.silence(5.0)   # countdown 5..1
    ev["ans"]=T.t
    st,d=T.add(tts("AR",AR_VOICE["ans"][ans])); T.silence(0.3)
    st2,d2=T.add(tts("A",ansde)); T.silence(1.2)
    scenes.append(dict(type="quiz",n=k+1,total=len(QUIZ),de=qde,ar=qar,opts=opts,answer=ans,start=s0,dur=T.t-s0,ev=ev))
s0=T.t; st,d=T.add(tts("AR",AR_VOICE["outro"])); T.silence(1.5)
scenes.append(dict(type="outro",start=s0,dur=T.t-s0))
audio=np.concatenate(T.chunks)
raw=f"{OUT}/master_raw.wav"
import scipy.io.wavfile as wf
wf.write(raw,SR,(audio*32767).astype(np.int16))
subprocess.run(["ffmpeg","-y","-loglevel","error","-i",raw,"-af","loudnorm=I=-16:TP=-1.5:LRA=11","-ar","48000",f"{OUT}/master.wav"],check=True)
json.dump(dict(total=T.t,scenes=scenes),open(f"{OUT}/timeline.json","w"),ensure_ascii=False,indent=1)
print("total sec",T.t, "min",T.t/60)
