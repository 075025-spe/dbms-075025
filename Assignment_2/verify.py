from pathlib import Path
import datetime,json,collections,calendar
p=Path(__file__).resolve().parent
def get(n):return json.loads((p/n).read_text())
raw=get('data/raw/transactions.json')
ids=get('data/raw/account_ids.json')
assert len(ids)==len(set(ids))==1200
seen={}; bad=[]; rows=[]
for i,r in enumerate(raw,1):
    errors=[]
    assert set(r)==set('transaction_id account_id transaction_date transaction_type amount_inr channel status'.split())
    assert all(type(x)==str and x.strip() for k,x in r.items() if k!='amount_inr')
    key=r['transaction_id']
    if key in seen:
        assert seen[key]==r
        errors.append('exact duplicate')
    seen[key]=r
    assert r['account_id'] in ids
    assert r['channel'] in ['ATM','UPI','internet_banking','branch','mobile_app']
    assert r['status'] in ['pending','success','failed']
    assert r['transaction_type'] in ['withdrawal','transfer','deposit']
    a=r['amount_inr']
    assert type(a) in (int,float) and a==round(a,2)
    if not 100<=a<=75000:errors.append('amount outside range')
    try:
        d=datetime.date.fromisoformat(r['transaction_date'])
        assert d.year==2025 and d.isoformat()==r['transaction_date']
    except ValueError:errors.append('invalid date')
    if errors:bad.append(dict(row=i,reason=errors,record=r))
    else:rows.append(r)
assert len(raw)==10001 and len(rows)==9998 and len(bad)==3
def save(n,x):
    f=p/n;f.parent.mkdir(exist_ok=True,parents=True);f.write_text(json.dumps(x,indent=2))
save('data/clean/transactions.json',rows)
save('output/exclusions.json',bad)
def cents(r):return round(r['amount_inr']*100)
def atm(r):return r['transaction_type']=='withdrawal' and r['channel']=='ATM' and r['status']=='success'
checks=dict(total=len(rows),failed=sum(r['status']=='failed' for r in rows),pending=sum(r['status']=='pending' for r in rows),withdrawals=sum(map(atm,rows)),paise=sum(cents(r) for r in rows if atm(r)))
save('output/control.json',checks)
print(checks)
