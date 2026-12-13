import sys,json,wave,numpy as np,re
sys.path.insert(0,'/tmp/w')
from content import *
from piper import PiperVoice, SynthesisConfig
import warnings;warnings.filterwarnings('ignore')
SR=22050
V={'A':PiperVoice.load('piper/de_DE-thorsten-high.onnx'),'B':PiperVoice.load('piper/de_DE-ramona-low.onnx'),'AR':PiperVoice.load('piper/ar_JO-kareem-medium.onnx')}
def resample(x,sr):
    if sr==SR: return x
    n=int(len(x)*SR/sr); return np.interp(np.linspace(0,len(x)-1,n),np.arange(len(x)),x)
cache={}
def tts(v,text,slow=1.0):
    k=(v,text,slow)
    if k in cache: return cache[k]
    cfg=SynthesisConfig(length_scale=slow)
    ch=[c.audio_float_array for c in V[v].synthesize(text,cfg)]
    sr=V[v].config.sample_rate
    x=resample(np.concatenate(ch).astype(np.float32),sr)
    x=x/ (np.abs(x).max()+1e-9)*0.7
    # trim
    cache[k]=x; return x
out=[];t=[0.0]
def sil(sec): out.append(np.zeros(int(sec*SR),dtype=np.float32)); t[0]+=sec
def say(v,text,slow=1.0):
    x=tts(v,text,slow); s=t[0]; out.append(x); t[0]+=len(x)/SR; return s,t[0]
TL={}
# hook
TL['hook']=[]
for l in HOOK:
    s,e=say('AR',l); TL['hook'].append(dict(ar=l,s=s,e=e)); sil(0.4)
hook_end=t[0]; sil(0.6)
# dialogue
dstart=t[0];TL['dialogue']=[]
for i,(sp,de,ar) in enumerate(DIALOGUE):
    s,e=say(sp,de); TL['dialogue'].append(dict(i=i,sp=sp,de=de,ar=ar,s=s,e=e)); sil(0.7)
sil(0.5)
# slow
slst=t[0];TL['slow']=[]
for i,(sp,de,ar) in enumerate(DIALOGUE):
    s,e=say(sp,de,1.45); p0=t[0]; sil(max(2.5,(e-s)*0.6)); TL['slow'].append(dict(i=i,sp=sp,de=de,ar=ar,s=s,e=e,pe=t[0]))
sil(0.5)
# phrases
TL['phrases']=[]
for i,(de,mean,tip,ex) in enumerate(PHRASES):
    n=["الأولى","الثانية","الثالثة","الرابعة","الخامسة","السادسة","السابعة","الثامنة","التاسعة","العاشرة"][i]
    a1=say('AR',f"الجملة {n}. معناها: {mean}"); sil(0.5)
    g=say('A',de); sil(0.6)
    a2=say('AR',tip); sil(0.5)
    a3=say('AR',"مثال:"); sil(0.3)
    x=say('B',ex); sil(1.2)
    TL['phrases'].append(dict(i=i,de=de,ar=mean,tip=tip,ex=ex,s=a1[0],ge=g[1],gs=g[0],xs=x[0],e=x[1]))
sil(0.4)
# quiz
TL['quiz']=[]
letters=["أ","ب","ج"]
for i,(q,pr,opts,ans) in enumerate(QUIZ):
    s0=t[0]; say('AR',f"السؤال {['الأول','الثاني','الثالث','الرابع'][i]}. {q}"); sil(0.3)
    if pr: say('A',pr); sil(0.4)
    for j,(lang,o) in enumerate(opts):
        say('AR',letters[j]+"."); 
        if lang=='de': say('A',o)
        else: say('AR',o)
        sil(0.3)
    cs=t[0]; sil(5.0); ce=t[0]
    a0=t[0]; say('AR',f"الإجابة الصحيحة: {letters[ans]}"); sil(1.2)
    TL['quiz'].append(dict(i=i,q=q,pr=pr,opts=[o for _,o in opts],ans=ans,s=s0,cs=cs,ce=ce,as_=a0,e=t[0]))
sil(0.3)
# outro
os_=t[0]; say('AR',OUTRO); sil(1.5)
TL['outro']=dict(s=os_,e=t[0])
TL['hook_end']=hook_end;TL['dialogue_start']=dstart;TL['slow_start']=slst
TL['total']=t[0]
y=np.concatenate(out)
pcm=(y*32767).astype(np.int16)
w=wave.open('build/raw.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(pcm.tobytes());w.close()
json.dump(TL,open('build/timeline.json','w'),ensure_ascii=False,indent=1)
print(t[0]/60)
