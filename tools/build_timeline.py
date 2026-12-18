import json, sys, wave, subprocess, numpy as np, re
A = sys.argv[1]; OUTJ = sys.argv[2]; OUTW = sys.argv[3]
D = json.load(open(f'{A}/clips.json')); C = D['clips']
SR = 24000
buf = []  # (offset_s, key)
t = 0.0
scenes = []
def put(key, at=None):
    global t
    s = t if at is None else at
    buf.append((s, key)); return s, C[key]
def words(text, start, dur):
    ws = text.split(); tot = sum(len(w)+1 for w in ws); out = []; c = start
    for w in ws:
        d = dur*(len(w)+1)/tot; out.append({'w': w, 's': round(c,3), 'e': round(c+d,3)}); c += d
    return out
def scene(kind, **kw):
    scenes.append({'kind': kind, **kw}); return scenes[-1]
# 1 hook
s0=t; a,d=put('ar_hook'); t+=d+0.8
scene('hook', start=s0, end=t)
# 2 dialog
s0=t; put('ar_ch2'); t+=C['ar_ch2']+0.6
cs=s0; lines=[]
for i,(sp,de,ar) in enumerate(D['DIALOG']):
    a,d=put(f'dl{i}'); lines.append({'i':i,'sp':sp,'de':de,'ar':ar,'s':a,'e':a+d,'words':words(de,a,d)}); t+=d+0.7
scene('dialog', start=s0, end=t, lines=lines, introEnd=s0+C['ar_ch2']+0.6)
# 3 slow
s0=t; put('ar_ch3'); t+=C['ar_ch3']+0.6; items=[]
for i,(sp,de,ar) in enumerate(D['DIALOG']):
    a,d=put(f'dlslow{i}'); pa=a+d+0.3; pd=max(4.0,d*1.2); t+=d+0.3+pd
    a2,d2=put(f'dlar{i}'); t+=d2+0.7
    items.append({'i':i,'sp':sp,'de':de,'ar':ar,'s':a,'e':a+d,'pauseS':pa,'pauseE':pa+pd,'arS':a2,'arE':a2+d2,'words':words(de,a,d)})
scene('slow', start=s0, end=t, items=items, introEnd=s0+C['ar_ch3']+0.6)
# 4 phrases
s0=t; put('ar_ch4'); t+=C['ar_ch4']+0.6; items=[]
for i,(de,ar,ex) in enumerate(D['PHRASES']):
    a,d=put(f'ph{i}'); t+=d+0.4; ps=t; t+=3.0
    a2,d2=put(f'phar{i}'); t+=d2+0.5
    a3,d3=put(f'phex{i}'); t+=d3+0.4; es=t; t+=max(3.5,d3*1.0)
    items.append({'i':i,'de':de,'ar':ar,'ex':ex,'s':a,'e':a+d,'repS':ps,'repE':ps+3.0,'arS':a2,'arE':a2+d2,'exS':a3,'exE':a3+d3,'exRepE':t,'words':words(ex,a3,d3)}); t+=0.3
scene('phrases', start=s0, end=t, items=items, introEnd=s0+C['ar_ch4']+0.6)
# 5 quiz
s0=t; put('ar_ch5'); t+=C['ar_ch5']+0.6; items=[]
for i,(q,opts,c,ans) in enumerate(D['QUIZ']):
    qs=t; a,d=put(f'qq{i}'); t+=d+0.4; os_=[]
    for j in range(3):
        a,d=put(f'qo{i}{j}'); os_.append([a,a+d]); t+=d+0.5
    cs_=t; t+=5.0
    ans_s=t; a,d=put(f'qa{i}'); t+=d+0.3
    if f'qad{i}' in C: a,d=put(f'qad{i}'); t+=d+0.3
    t+=1.5
    items.append({'i':i,'q':q,'opts':opts,'c':c,'ans':ans,'qs':qs,'optT':os_,'cdS':cs_,'cdE':cs_+5.0,'ansS':ans_s,'end':t})
scene('quiz', start=s0, end=t, items=items, introEnd=s0+C['ar_ch5']+0.6)
# 6 outro
s0=t; a,d=put('ar_out'); t+=d+1.5
scene('outro', start=s0, end=t)
total=t
# mix
y=np.zeros(int((total+1)*SR),dtype=np.float32)
for off,key in buf:
    with wave.open(f'{A}/{key}.wav') as w: x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    i=int(off*SR); y[i:i+len(x)]+=x
# countdown ticks
for sc in scenes:
    if sc['kind']=='quiz':
        for it in sc['items']:
            for k in range(5):
                i=int((it['cdS']+k)*SR); n=int(0.08*SR); tt=np.arange(n)/SR
                y[i:i+n]+=0.15*np.sin(2*np.pi*(880 if k<4 else 1320)*tt)*np.hanning(n)
y=np.clip(y,-1,1)
with wave.open(f'{A}/mix_raw.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{A}/mix_raw.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','44100',OUTW],check=True)
json.dump({'total':total,'scenes':scenes},open(OUTJ,'w'),ensure_ascii=False)
print('total',total, total/60)
