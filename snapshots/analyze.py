# ZeileZeile shorts analysis. usage: python3 analyze.py <workdir> <now-iso-utc> [prev_dataset.json]
import json,re,sys,difflib
from datetime import datetime,timedelta
from statistics import mean,median
from collections import defaultdict
S=sys.argv[1]; P=lambda s: datetime.fromisoformat(s.replace('Z','+00:00')); NOW=P(sys.argv[2])
PREV=json.load(open(sys.argv[3])) if len(sys.argv)>3 else []
rows=json.load(open(f'{S}/posts_flat.json'))
def sent_of(t):
    m=re.search(r'([A-ZÄÖÜ][^?.!—\n]*[?.!])',t.replace('هل تعرف معنى ','').replace('؟',''))
    return m.group(1).strip() if m else t[:40]
data=[]
for r in rows:
    t=r['text'] or ''
    if r['ch']=='tiktok' and r['id']=='6b1cc0215c13f61aaae3794a': sent='Ich verstehe das nicht'
    else: sent=sent_of(t) if t else None
    if not sent or r.get('atype')!='video': continue
    if r['via']=='network' and r['ch']!='tiktok': continue
    typ='interactive' if ('A أو B' in t) else 'regular'
    views=r.get('views') if r['ch']!='facebook' else r.get('impressions')
    if views is None: continue
    eng=sum((r.get(k) or 0) for k in ['reactions','comments','shares','saves'])
    due=P(r['due']); mupd=P(r['mupd']) if r.get('mupd') else NOW
    data.append(dict(ch=r['ch'],sent=sent,type=typ,due=r['due'],ist=(due+timedelta(hours=3)).strftime('%m-%d %H:%M'),
        slot=(due+timedelta(hours=3)).strftime('%H:%M'),views=views,reach=r.get('reach'),likes=r.get('reactions') or 0,comments=r.get('comments') or 0,
        shares=r.get('shares') or 0,saves=r.get('saves') or 0,eng=eng,er=round(100*eng/views,2) if views else None,
        avgwatch=r.get('averageTimeWatched'),age_h=round((mupd-due).total_seconds()/3600,1)))
for y in json.load(open(f'{S}/youtube.json')):
    due=P(y[1])
    data.append(dict(ch='youtube',sent=y[3],type=y[2],due=y[1],ist=(due+timedelta(hours=3)).strftime('%m-%d %H:%M'),slot=(due+timedelta(hours=3)).strftime('%H:%M'),
        views=y[4],reach=None,likes=y[5],comments=y[6],shares=0,saves=0,eng=y[5]+y[6],er=round(100*(y[5]+y[6])/y[4],2) if y[4] else None,
        avgwatch=None,age_h=round((NOW-due).total_seconds()/3600,1)))
json.dump(data,open(f'{S}/dataset.json','w'),ensure_ascii=False,indent=1)
mature=[d for d in data if d['age_h']>=24]
CH=['facebook','instagram','tiktok','youtube']
out=dict(generated=NOW.isoformat(),platforms={},slots={},trend_vs_prev={},period_trend={},rank=[],new_posts_since_prev=[])
for ch in CH:
    print(f'\n===== {ch} =====')
    for d in sorted([d for d in data if d['ch']==ch],key=lambda d:d['due']):
        print(f"{d['ist']} {d['type'][:5]} {d['sent'][:32]:32} v={d['views']:>6} l={d['likes']:>4} c={d['comments']:>2} s={d['shares']:>3} er={d['er']} aw={d['avgwatch']} age={d['age_h']}{' *' if d['age_h']<24 else ''}")
    o={}
    for typ in ['regular','interactive']:
        m=[d for d in mature if d['ch']==ch and d['type']==typ and d['due']>='2026-12-12']
        if not m: continue
        aw=[d['avgwatch'] for d in m if d['avgwatch'] is not None]
        o[typ]=dict(n=len(m),views_med=median(d['views'] for d in m),views_mean=round(mean(d['views'] for d in m)),views_sum=sum(d['views'] for d in m),
            er_mean=round(mean(d['er'] for d in m if d['er'] is not None),2) if any(d['er'] is not None for d in m) else None,
            comments=sum(d['comments'] for d in m),comments_per_post=round(sum(d['comments'] for d in m)/len(m),2),
            avgwatch=round(mean(aw),2) if aw else None)
        print(typ,o[typ])
    out['platforms'][ch]=o
    sl=defaultdict(list)
    for d in mature:
        if d['ch']==ch and d['due']>='2026-12-12': sl[(d['slot'],d['type'])].append(d['views'])
    out['slots'][ch]={f'{k[0]} {k[1]}':dict(n=len(v),med=median(v)) for k,v in sl.items()}
    print('slots',out['slots'][ch])
# trend vs previous snapshot
print('\n=== vs previous snapshot ===')
pk={(p['ch'],p['due'][:16]):p for p in PREV}
for ch in CH:
    grow=[];
    for d in data:
        p=pk.get((d['ch'],d['due'][:16]))
        if d['ch']==ch and p: grow.append(d['views']-p['views'])
    newp=[d for d in data if d['ch']==ch and (d['ch'],d['due'][:16]) not in pk and d['age_h']>=24]
    prevmed={t:median([p['views'] for p in PREV if p['ch']==ch and p['type']==t and p.get('age_h',0)>=24 and p['due']>='2026-12-12'] or [0]) for t in ['regular','interactive']}
    newmed={t:(median([d['views'] for d in newp if d['type']==t]) if [d for d in newp if d['type']==t] else None) for t in ['regular','interactive']}
    out['trend_vs_prev'][ch]=dict(views_added_on_old_posts=sum(grow),prev_mature_median=prevmed,new_mature_posts_median=newmed,new_n=len(newp))
    print(ch,out['trend_vs_prev'][ch])
    for d in newp: out['new_posts_since_prev'].append((ch,d['ist'],d['type'],d['sent'],d['views'],d['comments']))
# sentence index
idx=defaultdict(list)
for ch in CH:
    m=[d for d in mature if d['ch']==ch and d['due']>='2026-12-12']
    for typ in ['regular','interactive']:
        mm=[d for d in m if d['type']==typ]
        if not mm: continue
        med=median(d['views'] for d in mm) or 1
        for d in mm: idx[(d['sent'],d['type'])].append((ch,round(d['views']/med,2)))
rank=sorted(((round(mean(v for _,v in L),2),k,L) for k,L in idx.items()),reverse=True)
print('\n=== sentence index (views / platform-type median) ===')
for s,k,L in rank: print(s,k,L)
out['rank']=[(s,k[0],k[1],L) for s,k,L in rank]
json.dump(out,open(f'{S}/summary.json','w'),ensure_ascii=False,indent=1)
