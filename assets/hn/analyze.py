"""Run python analyze.py with numpy and scikit-learn installed."""
import csv
from pathlib import Path
from collections import defaultdict, Counter
import numpy as np
from sklearn.linear_model import LogisticRegression
root=Path(__file__).resolve().parent
authors=defaultdict(set)
for r in csv.DictReader((root/'participation.csv').open()):
    authors[r['author']].add(int(r['thread_year']))
print('Years per author',Counter(map(len,authors.values())))
rows=list(csv.DictReader((root/'forecasts.csv').open()))
def analyze(rows):
    def col(name,kind=int):
        return np.array([kind(r[name]) for r in rows])
    event=col('event_id',str)
    year=col('year')
    vote=col('forecast')
    hit=col('correct')
    actual=col('outcome')
    rank=col('rank_fraction',float)
    prior=col('prior_years')>0
    length=col('characters')
    assert np.array_equal(hit,vote==actual)
    def show(name,values):
        if len(values): print(name, int(sum(values)), '/',len(values),round(np.mean(values),4))
    show('All',hit)
    for name,mask in [('First half',rank<.5),('Second half',rank>=.5),('Prior participant',prior),('New',~prior),('Yes',vote==1),('No',vote==0)]:
        show(name,hit[mask])
    top,majorities,agree,dissent,equal,split=[],[],[],[],[],[]
    for key in dict.fromkeys(event):
        mask=event==key
        rate=vote[mask].mean()
        top.append(hit[mask][rank[mask].argmin()])
        equal.append(hit[mask].mean())
        if rate!=.5:
            majorities.append(int((rate>.5)==actual[mask][0]))
            if 0<rate<1:
                split.append(majorities[-1])
                agree.extend(hit[mask & (vote==(rate>.5))])
                dissent.extend(hit[mask & (vote!=(rate>.5))])
    print('Mean accuracy, equal event weights',np.mean(equal))
    for name,values in [('Highest ranked',top),('Majority',majorities),('Contested majority',split),('Majority voters',agree),('Minority voters',dissent)]:show(name,values)
    features=np.c_[np.log(length)/2,prior,vote]
    keep=year>=2023
    preds={'constant':np.full(len(hit),.5),'training mean':np.zeros(len(hit)),'metadata':np.zeros(len(hit)),'metadata + yes/no':np.zeros(len(hit)),'no event':1-vote}
    for yr in sorted(set(year[keep])):
        train=year<yr
        test=year==yr
        preds['training mean'][test]=hit[train].mean()
        for name,n in [('metadata',2),('metadata + yes/no',3)]:
            model=LogisticRegression(C=1,solver='lbfgs').fit(features[train,:n],hit[train])
            preds[name][test]=model.predict_proba(features[test,:n])[:,1]
    for name,probs in preds.items():
        err=(probs-hit)**2
        print(name,'Brier by claim and by event',round(err[keep].mean(),4),round(np.mean([err[event==e].mean() for e in set(event[keep])]),4))
analyze(rows)
print('Omitting Taiwan 2023')
analyze([r for r in rows if r['event_id']!='taiwan23'])
# December 1 close in preceding two years, in USD (StatMuse).
prices={2019:7424.29,2020:19010.01,2022:16967.13,2023:38750.70,2024:97287.14}
for key,target in [('btc100',100000),('btc70',69000),('btc50down',50000),('btc150',150000)]:
    subset=[r for r in rows if r['event_id']==key]
    yr=int(subset[0]['year'])
    start=prices[yr-1]
    end=start**2/prices[yr-2]
    print(key,'projected',round(end),'trend',int(min(start,end)<=target<=max(start,end)),'majority',int(np.mean([int(r['forecast']) for r in subset])>.5),'actual',subset[0]['outcome'])
# Original 2022 elections keep their fixed dates. Count underlying milestones once.
delays={'btc100':3,'ukraine':0,'apple':2,'johnsonExit':0,'macron':0,'GOPHouse':0,'GOPSenate':float('inf'),'starshipLaunch':1}
print('2021-22 event occurrence by grace period', [sum(d<=n for d in delays.values()) for n in range(4)])
