import json,re
from datetime import datetime,timedelta
from statistics import mean,median
S='/tmp/claude-0/-home-claude-zeilezeile-videos/ec8609c5-be43-5792-a0e5-f1de3798a2ce/scratchpad'
P=lambda s: datetime.fromisoformat(s.replace('Z','+00:00'))
NOW=P('2026-12-19T10:20:00Z')
rows=json.load(open(f'{S}/posts_flat.json'))
data=[]
def sent_of(t):
    m=re.search(r'([A-ZÄÖÜ][^?.!—]*[?.!])',t.replace('هل تعرف معنى ','').replace('؟',''))
    return m.group(1).strip() if m else t[:40]
for r in rows:
    t=r['text']
    if r['ch']=='tiktok' and r['id']=='6b1cc0215c13f61aaae3794a': sent='Ich verstehe das nicht'
    else: sent=sent_of(t) if t else None
    if not sent or 'video'!=r.get('atype'): continue
    if r['via']=='network' and r['ch']!='tiktok': continue   # untexted network reposts / non-short
    typ='interactive' if ('A أو B' in t) else 'regular'
    views=r.get('views') if r['ch']!='facebook' else r.get('impressions')
    if views is None: continue
    eng=(r.get('reactions',0) or 0)+(r.get('comments',0) or 0)+(r.get('shares',0) or 0)+(r.get('saves',0) or 0)
    due=P(r['due']); mupd=P(r['mupd']) if r.get('mupd') else NOW
    data.append(dict(ch=r['ch'],sent=sent,type=typ,due=r['due'],ist=(due+timedelta(hours=3)).strftime('%m-%d %H:%M'),
        views=views,reach=r.get('reach'),likes=r.get('reactions',0),comments=r.get('comments',0),shares=r.get('shares',0),
        eng=eng,er=round(100*eng/views,2) if views else None,avgwatch=r.get('averageTimeWatched'),age_h=round((mupd-due).total_seconds()/3600,1)))
for y in json.load(open(f'{S}/youtube.json')):
    due=P(y[1])
    data.append(dict(ch='youtube',sent=y[3],type=y[2],due=y[1],ist=(due+timedelta(hours=3)).strftime('%m-%d %H:%M'),views=y[4],reach=None,
        likes=y[5],comments=y[6],shares=0,eng=y[5]+y[6],er=round(100*(y[5]+y[6])/y[4],2) if y[4] else None,avgwatch=None,age_h=round((NOW-due).total_seconds()/3600,1)))
json.dump(data,open(f'{S}/dataset.json','w'),ensure_ascii=False,indent=1)
mature=[d for d in data if d['age_h']>=24]
out={}
for ch in ['facebook','instagram','tiktok','youtube']:
    print(f'\n===== {ch} =====')
    for d in sorted([d for d in data if d['ch']==ch],key=lambda d:d['due']):
        print(f"{d['ist']} {d['type'][:5]} {d['sent'][:30]:30} v={d['views']:>6} l={d['likes']:>4} c={d['comments']:>2} s={d['shares']:>3} er={d['er']} aw={d['avgwatch']} age={d['age_h']}{' *' if d['age_h']<24 else ''}")
    o={}
    for typ in ['regular','interactive']:
        m=[d for d in mature if d['ch']==ch and d['type']==typ]
        # exclude 12-11 outliers for fb/ig? keep, tiktok 12-11 is old style
        if not m: continue
        o[typ]=dict(n=len(m),views_med=median(d['views'] for d in m),views_mean=round(mean(d['views'] for d in m)),
            er_mean=round(mean(d['er'] for d in m if d['er'] is not None),2),comments=sum(d['comments'] for d in m),
            comments_per_post=round(sum(d['comments'] for d in m)/len(m),2),
            avgwatch=round(mean(d['avgwatch'] for d in m if d['avgwatch'] is not None),2) if any(d['avgwatch'] for d in m) else None)
        print(typ,o[typ])
    out[ch]=o
# first half vs second half (mature, 12-12..12-14 vs 12-15..12-17)
print('\n=== trend inside period (median views) ===')
for ch in ['facebook','instagram','tiktok','youtube']:
    for typ in ['regular','interactive']:
        a=[d['views'] for d in mature if d['ch']==ch and d['type']==typ and '2026-12-12'<=d['due'][:10]<='2026-12-14']
        b=[d['views'] for d in mature if d['ch']==ch and d['type']==typ and '2026-12-15'<=d['due'][:10]<='2026-12-17']
        if a and b: print(ch,typ,'12-14:',median(a),'-> 15-17:',median(b))
# sentence ranking across platforms: per-platform view index = views / platform-type median
print('\n=== sentence index (views / platform median, mature, 12-12+) ===')
from collections import defaultdict
idx=defaultdict(list)
for ch in ['facebook','instagram','tiktok','youtube']:
    m=[d for d in mature if d['ch']==ch and d['due']>='2026-12-12']
    med=median(d['views'] for d in m)
    for d in m: idx[(d['sent'],d['type'])].append((ch,round(d['views']/med,2)))
rank=sorted(((round(mean(v for _,v in L),2),k,L) for k,L in idx.items()),reverse=True)
for s,k,L in rank: print(s,k,L)
json.dump(dict(summary=out,rank=[(s,k[0],k[1]) for s,k,L in rank]),open(f'{S}/summary.json','w'),ensure_ascii=False,indent=1)
