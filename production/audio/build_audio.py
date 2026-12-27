# -*- coding: utf-8 -*-
import sys,os,json,wave,subprocess,hashlib,warnings
warnings.filterwarnings("ignore")
import numpy as np
sys.path.insert(0,'/tmp/w/build')
from content import *
from piper import PiperVoice, SynthesisConfig
V='/tmp/w/voices/'
voices={'A':PiperVoice.load(V+'de_DE-thorsten-high.onnx'),'B':PiperVoice.load(V+'de_DE-kerstin-low.onnx'),'AR':PiperVoice.load(V+'ar_JO-kareem-medium.onnx')}
os.makedirs('/tmp/w/clips',exist_ok=True)
SR=24000
cache={}
def clip(voice,text,slow=1.0):
    key=hashlib.md5(f"{voice}|{text}|{slow}".encode()).hexdigest()
    if key in cache: return cache[key]
    raw=f'/tmp/w/clips/{key}.raw.wav'; out=f'/tmp/w/clips/{key}.wav'
    if not os.path.exists(out):
        w=wave.open(raw,'wb')
        cfg=SynthesisConfig(length_scale=(1.0*slow) if voice!='AR' else 1.05*slow)
        voices[voice].synthesize_wav(text,w,cfg); w.close()
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',raw,'-af',
          'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse',
          '-ar',str(SR),'-ac','1',out],check=True)
    with wave.open(out) as r:
        a=np.frombuffer(r.readframes(r.getnframes()),dtype=np.int16).astype(np.float32)/32768
    # per-voice gain match (rough)
    a=a/ (np.sqrt(np.mean(a**2))+1e-9)*0.12
    a=np.clip(a,-0.98,0.98)
    cache[key]=a; return a
buf=[]; t=0.0
def silence(s):
    global t
    buf.append(np.zeros(int(s*SR),dtype=np.float32)); t+=s
def say(voice,text,slow=1.0):
    global t
    a=clip(voice,text,slow); st=t; buf.append(a); t+=len(a)/SR
    return {'t':round(st,3),'d':round(len(a)/SR,3),'text':text,'voice':voice}
scenes=[]
def scene(kind,**kw):
    s={'kind':kind,'start':round(t,3),**kw}; scenes.append(s); return s
def end(s): s['end']=round(t,3)
AR_LET=['أ','ب','ج']; LET=['A','B','C']
# hook
s=scene('hook'); s['items']=[]
silence(0.4)
for x in HOOK_AR:
    s['items'].append(say('AR',x)); silence(0.5)
end(s)
# dialogue
s=scene('chapter',n=1,title='المحادثة كاملة',sub='Das ganze Gespräch'); s['items']=[say('AR',INTRO_DIALOG)]; silence(0.8); end(s)
s=scene('dialogue'); s['items']=[]
for i,(sp,de,ar) in enumerate(DIALOGUE):
    it=say(sp,de); it.update(ar=ar,sp=sp,i=i); s['items'].append(it); silence(0.6)
end(s)
# slow
s=scene('chapter',n=2,title='الوضع البطيء – ردّد معي',sub='Langsam sprechen'); s['items']=[say('AR',INTRO_SLOW)]; silence(0.8); end(s)
s=scene('slow'); s['items']=[]
for k,i in enumerate(SLOW_IDX):
    sp,de,ar=DIALOGUE[i]
    it=say(sp,de,slow=1.45); it.update(ar=ar,sp=sp,k=k,total=len(SLOW_IDX))
    p0=t; silence(max(3.0,it['d']*0.9)); it['pause_t']=round(p0,3); it['pause_d']=round(t-p0,3); silence(0.3)
    s['items'].append(it)
end(s)
# phrases
s=scene('chapter',n=3,title='عبارات مهمة',sub='Wichtige Wörter & Sätze'); s['items']=[say('AR',INTRO_PHR)]; silence(0.8); end(s)
s=scene('phrases'); s['items']=[]
for k,(de,ar,note,ex) in enumerate(PHRASES):
    it={'k':k,'total':len(PHRASES),'de':de,'ar':ar,'note':note,'ex':ex,'t':round(t,3)}
    it['de_clip']=say('A',de); silence(0.5)
    it['ar_clip']=say('AR',ar+(' '+note if note else '')); silence(0.5)
    it['ex_clip']=say('B',ex); silence(0.9)
    it['d']=round(t-it['t'],3); s['items'].append(it)
end(s)
# quiz
s=scene('chapter',n=4,title='اختبار سريع',sub='Quiz'); s['items']=[say('AR',INTRO_QUIZ)]; silence(0.8); end(s)
s=scene('quiz'); s['items']=[]
ORD=['الأول','الثاني','الثالث','الرابع','الخامس']
for k,(q,prompt,opts,ans) in enumerate(QUIZ):
    it={'k':k,'total':len(QUIZ),'q':q,'prompt':prompt,'opts':[o[1] for o in opts],'ans':ans,'t':round(t,3)}
    it['q_clip']=say('AR',f"السؤال {ORD[k]}. {q}"); silence(0.4)
    if prompt: it['p_clip']=say('A',prompt); silence(0.5)
    it['opt_clips']=[]
    for j,(lg,tx) in enumerate(opts):
        say('AR',f"الخيار {AR_LET[j]}"); silence(0.15)
        c=say('A' if lg=='de' else 'AR',tx); it['opt_clips'].append(c); silence(0.45)
    it['count_t']=round(t,3); silence(5.0); it['count_d']=5.0
    it['ans_t']=round(t,3)
    say('AR',f"الإجابة الصحيحة: {AR_LET[ans]}"); silence(0.3)
    lg,tx=opts[ans]; it['ans_clip']=say('A' if lg=='de' else 'AR',tx); silence(1.2)
    it['d']=round(t-it['t'],3); s['items'].append(it)
end(s)
# outro
s=scene('outro'); silence(0.3); s['items']=[say('AR',OUTRO_AR)]; silence(2.5); end(s)
total=t
audio=np.concatenate(buf)
tmp='/tmp/w/master_raw.wav'
w=wave.open(tmp,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((audio*32767).astype(np.int16).tobytes()); w.close()
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','44100','-b:a','160k','/tmp/w/rem/public_master.mp3'],check=True)
os.makedirs('/tmp/w/rem/public',exist_ok=True)
os.replace('/tmp/w/rem/public_master.mp3','/tmp/w/rem/public/master.mp3')
json.dump({'total':round(total,3),'scenes':scenes},open('/tmp/w/rem/timeline.json','w'),ensure_ascii=False,indent=1)
print('total',total, total/60)
for sc in scenes: print(sc['kind'],sc['start'],sc['end'])
