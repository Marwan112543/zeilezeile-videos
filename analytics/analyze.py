"""ZeileZeile short-video analysis. Usage: python3 analyze.py <buffer_sent.csv> <yt.csv> <out_prefix>"""
import sys, re, pandas as pd, numpy as np
pd.set_option('display.width', 250); pd.set_option('display.max_columns', 30); pd.set_option('display.max_colwidth', 40)
RUN = '2026-12-16 13:17'
b = pd.read_csv(sys.argv[1]); y = pd.read_csv(sys.argv[2]); out = sys.argv[3]

# --- Buffer: keep feed reels only (drop stories = rows with Replies metric, drop text-only posts)
b = b[b['Replies'].isna() & (b['asset'] == 'video')].copy()
b['sent'] = pd.to_datetime('2026-' + b['ist'])            # Istanbul time
b['mupd_ist'] = pd.to_datetime(b['mupd']) + pd.Timedelta(hours=3)
b['age_h'] = (b['mupd_ist'] - b['sent']).dt.total_seconds() / 3600
def typ(t):
    t = str(t)
    if 'اكتب' in t or 'ما معنى' in t: return 'interactive'
    if 'ردّدها' in t or '—' in t: return 'regular'
    return None
b['type'] = b['text'].map(typ)
# Dec 11 posts were published natively (no caption in Buffer): infer type from slot, sentence from TikTok/YouTube same day
slot = {('facebook', '15'): 'regular', ('facebook', '23'): 'interactive', ('instagram', '18'): 'regular', ('instagram', '09'): 'interactive'}
b = b[~(b['text'].isna() & (b['sent'] >= '2026-12-12'))].copy()   # later native posts w/o caption = not part of the series
m = b['type'].isna()
b.loc[m, 'type'] = [slot.get((c, h)) for c, h in zip(b.loc[m, 'ch'], b.loc[m, 'sent'].dt.strftime('%H'))]
b = b[b['type'].notna()].copy()
def sent_of(t, typ_, day):
    t = str(t)
    mm = re.search(r'معنى (Ich .+?)؟', t) or re.search(r'^(?:🇩🇪\s*)?([A-ZÄÖÜ][^—؟?.]+)', t)
    if mm: return mm.group(1).strip().rstrip('.')
    return {'regular': 'Ich bin unterwegs', 'interactive': 'Ich verstehe das nicht'}[typ_] + ' (11/12, مستنتج)'
b['sentence'] = [sent_of(t, ty, d) for t, ty, d in zip(b['text'], b['type'], b['sent'])]

# main reach metric per platform: IG Views, TikTok Video Views, FB Reach (FB API gives no video views)
b['views'] = np.select([b.ch == 'instagram', b.ch == 'tiktok', b.ch == 'facebook'], [b['Views'], b['Video Views'], b['Reach']])
b['eng'] = b[['Reactions', 'Comments', 'Shares', 'Saves']].fillna(0).sum(axis=1)
b['eng_rate_%'] = (100 * b['eng'] / b['views'].replace(0, np.nan)).round(2)
b['platform'] = b['ch']
B = b[['platform', 'type', 'sent', 'sentence', 'views', 'Reactions', 'Comments', 'Shares', 'Saves', 'eng', 'eng_rate_%', 'Avg. Watch Time (sec)', 'age_h', 'via']].rename(columns={'Avg. Watch Time (sec)': 'avg_watch_s'})

# --- YouTube shorts since 11 Dec (drop long videos > 60 s), public only
y = y[(y['dur'] <= 60)].copy()
y['sent'] = pd.to_datetime(y['pub']) + pd.Timedelta(hours=3)
y = y[(y['sent'] >= '2026-12-11') & (y['priv'] == 'public')].copy()
y['type'] = np.where(y['title'].str.contains('ما معنا|ماذا تعني'), 'interactive', 'regular')
y['sentence'] = y['title'].str.replace(r'^اختبار الألمانية \| ماذا تعني ', '', regex=True).str.split(r' — | ما معناها|؟ \|', regex=True).str[0].str.strip().str.rstrip('.?؟')
y['age_h'] = (pd.Timestamp(RUN) - y['sent']).dt.total_seconds() / 3600
Y = pd.DataFrame(dict(platform='youtube', type=y['type'], sent=y['sent'], sentence=y['sentence'], views=y['views'], Reactions=y['likes'], Comments=y['comments'], eng=y['likes'] + y['comments'], age_h=y['age_h'], via='zapier'))
Y['eng_rate_%'] = (100 * Y['eng'] / Y['views'].replace(0, np.nan)).round(2)
A = pd.concat([B, Y], ignore_index=True).sort_values(['platform', 'sent'])
A['sentence'] = A['sentence'].str.strip().str.rstrip('.?؟ ').str.replace('’', "'")
A['slot'] = A['sent'].dt.strftime('%H:%M').str[:2] + ':' + A['sent'].dt.strftime('%M').map(lambda x: '30' if int(x) >= 25 else '00')
A['mature'] = A['age_h'] >= 24
A.to_csv(out + '_posts.csv', index=False)
print('=== ALL POSTS'); print(A.drop(columns=['via']).to_string(index=False))

print('\n=== REGULAR vs INTERACTIVE (posts aged >=24h; median / mean views; FB = reach)')
M = A[A.mature]
s = M.groupby(['platform', 'type', 'slot']).agg(n=('views', 'size'), med_views=('views', 'median'), mean_views=('views', 'mean'),
     med_views_no11=('views', lambda v: v[M.loc[v.index, 'sent'] >= '2026-12-12'].median()),
     comments=('Comments', 'sum'), med_eng_rate=('eng_rate_%', 'median')).round(1)
print(s.to_string()); s.to_csv(out + '_summary.csv')

print('\n=== SENTENCE SCORE (views / platform-type median, mean across platforms; mature posts)')
M = M.copy(); M['sentence'] = M['sentence'].str.replace(' (11/12, مستنتج)', '', regex=False); M['rel'] = M['views'] / M.groupby(['platform', 'type'])['views'].transform('median')
sc = M.groupby(['sentence', 'type']).agg(score=('rel', 'mean'), platforms=('rel', 'size'), total_views=('views', 'sum')).sort_values('score', ascending=False).round(2)
print(sc.to_string())

print('\n=== TREND: 12-13 Dec vs 14-15 Dec (median views, all ages — newer posts have had less time)')
A['half'] = np.where(A['sent'] < '2026-12-12', '11', np.where(A['sent'] < '2026-12-14', '12-13', '14-15'))
print(A[A['sent'] < '2026-12-16'].pivot_table(index=['platform', 'type'], columns='half', values='views', aggfunc='median').round(0).to_string())
