# -*- coding: utf-8 -*-
import wave, json, subprocess, os, hashlib, numpy as np
from piper_tts import PiperVoice, SynthesisConfig
from content import *
FPS=25; SR=44100
V={'A':'voices/de_DE-ramona-low.onnx','B':'voices/de_DE-thorsten-high.onnx','AR':'voices/ar_JO-kareem-medium.onnx'}
voices={}
os.makedirs('clips',exist_ok=True)
def tts(spk,text,ls=1.0):
    key=hashlib.md5(f"{spk}|{text}|{ls}".encode()).hexdigest()
    raw=f'clips/{key}.wav'; out=f'clips/{key}_s.npy'
    if not os.path.exists(out):
        if spk not in voices: voices[spk]=PiperVoice.load(V[spk])
        with wave.open(raw,'wb') as w:
            voices[spk].synthesize_wav(text,w,syn_config=SynthesisConfig(length_scale=ls))
        r=subprocess.run(['ffmpeg','-v','error','-i',raw,'-ar',str(SR),'-ac','1','-af','loudnorm=I=-16:TP=-1.5:LRA=11,silenceremove=start_periods=1:start_threshold=-50dB','-f','s16le','-'],capture_output=True,check=True)
        np.save(out,np.frombuffer(r.stdout,dtype=np.int16))
    return np.load(out).astype(np.float32)
events=[] # (time_s, array)
cards=[]
t=0.0
def put(at,a): events.append((at,a))
def dur(a): return len(a)/SR
def card(kind,d,**kw):
    global t
    cards.append(dict(kind=kind,start=round(t,3),dur=round(d,3),**kw)); t+=d
def title(n,ar,de,speak=None):
    a=tts('AR',speak) if speak else None
    d=max(2.6,(dur(a)+1.0) if a is not None else 0)
    if a is not None: put(t+0.5,a)
    card('chapter',d,n=n,ar=ar,de=de)
    chapters.append((round(cards[-1]['start']),ar))
chapters=[]
def beep(freq=880,ms=120):
    x=np.arange(int(SR*ms/1000))/SR
    return (np.sin(2*np.pi*freq*x)*np.hanning(len(x))*6000).astype(np.float32)

# 1 HOOK
hook=tts('AR',"هل تخاف من الاتصال بعيادة أو مكتب في ألمانيا؟ في هذا الفيديو ستتعلم كيف تحجز موعدًا على الهاتف بالألمانية، خطوة بخطوة. ستسمع محادثة كاملة، ثم تكررها معي، ثم تتعلم أهم الجمل، وتختبر نفسك في النهاية.")
chapters.append((0,"المقدمة"))
card('hook',dur(hook)+1.5); put(0.4,hook)
# 2 DIALOG
title(2,"المحادثة كاملة","Das Gespräch","القسم الأول. المحادثة كاملة بسرعة طبيعية.")
for i,(s,de,ar) in enumerate(DIALOG):
    a=tts(s,de); d=dur(a)+0.9
    put(t+0.3,a)
    card('line',d,idx=i,spk=s,de=de,ar=ar,a0=0.3,ad=round(dur(a),3),mode='normal')
# 3 SLOW
title(3,"أعد بعدي ببطء","Langsam sprechen","القسم الثاني. أعد كل جملة بصوت عالٍ بعد أن تسمعها ببطء.")
for i,(s,de,ar) in enumerate(DIALOG):
    a=tts(s,de,1.4); ad=dur(a); d=0.3+ad+3.2
    put(t+0.3,a)
    card('line',d,idx=i,spk=s,de=de,ar=ar,a0=0.3,ad=round(ad,3),mode='slow',pause0=round(0.3+ad,3),pause=3.0)
# 4 PHRASES
title(4,"أهم الجمل والكلمات","Wichtige Sätze","القسم الثالث. أهم الجمل والكلمات.")
for i,(de,ar,ex) in enumerate(PHRASES):
    a1=tts('B',de); a2=tts('AR',ar); a3=tts('A',ex)
    t1=0.5; t2=t1+dur(a1)+0.5; t3=t2+dur(a2)+0.6; end=t3+dur(a3)+1.2
    put(t+t1,a1); put(t+t2,a2); put(t+t3,a3)
    card('phrase',end,idx=i,n=len(PHRASES),de=de,ar=ar,ex=ex,t1=round(t1,2),d1=round(dur(a1),2),t2=round(t2,2),d2=round(dur(a2),2),t3=round(t3,2),d3=round(dur(a3),2))
# 5 QUIZ
title(5,"اختبر نفسك","Quiz","القسم الرابع. اختبار سريع. اختر الإجابة قبل انتهاء العدّ التنازلي.")
LET=["أ","ب","ج"]; LATIN="ABC"
for i,(q,opts,c) in enumerate(QUIZ):
    qar,_,qde=q.partition('|')
    qa=tts('AR',f"السؤال {i+1}. {qar}")
    tt=0.4; put(t+tt,qa); tt+=dur(qa)+0.4
    if qde:
        da=tts('B',qde); put(t+tt,da); tt+=dur(da)+0.6
    optT=[]
    for j,o in enumerate(opts):
        isde=all(ord(ch)<0x600 for ch in o)
        la=tts('AR',LET[j]); oa=tts('B' if isde else 'AR',o)
        put(t+tt,la); put(t+tt+dur(la)+0.1,oa)
        optT.append(round(tt,2)); tt+=dur(la)+0.1+dur(oa)+0.5
    cd0=tt+0.3
    for k in range(5): put(t+cd0+k, beep(660,150))
    tt=cd0+5.2
    ra=tts('AR',f"الإجابة الصحيحة: {LET[c]}.")
    put(t+tt,beep(1100,300)); put(t+tt+0.35,ra)
    ans=opts[c]; end=tt+0.35+dur(ra)+0.4
    if all(ord(ch)<0x600 for ch in ans):
        aa=tts('B',ans); put(t+end,aa); end+=dur(aa)
    end+=1.2
    card('quiz',end,idx=i,n=len(QUIZ),q=q,opts=opts,c=c,optT=optT,cd0=round(cd0,2),ans_t=round(tt,2))
# 6 OUTRO
ou=tts('AR',"شكرًا لمشاهدتك. تابع القناة حتى لا تفوتك الدروس القادمة، واكتب لنا في التعليقات أي موقف تريد أن نشرحه بالألمانية. وزُر موقعنا زايلِه زايلِه.")
chapters.append((round(t),"الخاتمة"))
card('outro',dur(ou)+2.5); put(t-dur(ou)-2.5+0.5,ou)
total=t
n=int(total*SR)+SR
mix=np.zeros(n,dtype=np.float32)
for at,a in events:
    s=int(at*SR); mix[s:s+len(a)]+=a
mix=np.clip(mix,-32000,32000).astype(np.int16)
open('mix.raw','wb').write(mix.tobytes())
subprocess.run(['ffmpeg','-y','-v','error','-f','s16le','-ar',str(SR),'-ac','1','-i','mix.raw','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-c:a','aac','-b:a','160k','audio.m4a'],check=True)
subprocess.run(['ffmpeg','-y','-v','error','-i','audio.m4a','audio.wav'],check=True)
json.dump(dict(fps=FPS,total=total,cards=cards,chapters=chapters),open('timeline.json','w'),ensure_ascii=False,indent=1)
print('total',total, 'min',total/60, chapters)
