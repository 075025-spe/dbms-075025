from pathlib import Path
import json,random,datetime as dt,collections,copy,shutil
root=Path(__file__).resolve().parent
def save(name,s):
 p=root/name
 p.parent.mkdir(exist_ok=True,parents=True)
 p.write_text(s,encoding='utf8')
def dump(x):return json.dumps(x,indent=2)
r=random.Random(75025)
stations=[dict(_id=f'S{i:02}',name=n) for i,n in enumerate(['Rajiv Chowk','Kashmere Gate','Hauz Khas','New Delhi','Mandi House','Central Secretariat','INA','Botanical Garden','Janakpuri West','Lajpat Nagar'],1)]
cats=['Phone','Wallet','Bag','Keys','Umbrella','Earbuds']
items=[]; claims=[]
start=dt.date(2026,7,1)
for i in range(1,1001):
 d=start+dt.timedelta(days=r.randrange(92))
 item=dict(_id=f'I{i:04}',stationId=r.choices(stations,[20,17,12,11,9,8,7,6,5,5])[0]['_id'],foundOn=str(d),category=r.choices(cats,[18,22,24,12,10,14])[0],details=dict(colour=r.choice(['Black','Blue','Brown','Grey','Red']),marks=r.randint(0,3)))
 items.append(item)
 for j in range(r.choices([0,1,2],[30,55,15])[0]):
  d+=dt.timedelta(days=r.randint(1,10))
  result='Approved' if r.random()<.65 else 'Rejected'
  claims.append(dict(_id=f'C{len(claims)+1:04}',itemId=item['_id'],claimedOn=str(d),decision=result))
  if result=='Approved':break
raw=copy.deepcopy(items)
for k,v in enumerate([{'category':None},{'category':' walLet '},{'foundOn':'2026-02-30'},{'stationId':'S99'},{'details':{'colour':'Black','marks':8}}]):
 for a in raw[k*5:k*5+5]:a.update(v if k!=1 else dict(category=' '+a['category'].swapcase()+' '))
for a in raw[25:30]:a['details']['marks']=str(a['details']['marks'])
raw+=raw[30:40]
for name,data in [('raw/items',raw),('clean/items',items),('clean/stations',stations),('clean/claims',claims)]:save('data/'+name+'.json',dump(data))
save('data/raw/stations.json',dump(stations));save('data/raw/claims.json',dump(claims))
save('data/source_register.json',dump(items[:30]))
def audit(rows):
 c=collections.Counter();seen=set()
 for a in rows:
  if a['_id'] in seen:c['Duplicate ID']+=1
  seen.add(a['_id'])
  if not a.get('category'):c['Missing category']+=1
  elif a['category'] not in cats:c['Category variant']+=1
  try:assert 0<=(dt.date.fromisoformat(a['foundOn'])-start).days<92
  except (ValueError,AssertionError):c['Invalid date']+=1
  if a['stationId'] not in ids:c['Unknown station']+=1
  m=a['details']['marks']
  if type(m)!=int:c['Wrong type']+=1
  elif not 0<=m<=3:c['Invalid marks']+=1
  assert a['details']['colour'] in ['Black','Blue','Brown','Grey','Red']
 return c
ids={a['_id'] for a in stations}
assert len(ids)==10 and all(a['name'] for a in stations)
before=audit(raw)
fixed={}
register={a['_id']:a for a in json.loads((root/'data/source_register.json').read_text())}
for a in raw:
 key=a['_id']
 if key in fixed:
  assert fixed[key]==a
  continue
 x=copy.deepcopy(a)
 if x.get('category'):x['category']=x['category'].strip().title()
 x['details']['marks']=int(x['details']['marks'])
 if audit([x]):x=register[key]
 fixed[key]=x
assert not audit(fixed.values()) and list(fixed.values())==items
won=set();last={};assert len({c['_id'] for c in claims})==len(claims)
for c in claims:
 k=c['itemId'];assert k in fixed and k not in won and c['decision'] in ['Approved','Rejected']
 assert 1<=(dt.date.fromisoformat(c['claimedOn'])-dt.date.fromisoformat(last.get(k,fixed[k]['foundOn']))).days<=10
 last[k]=c['claimedOn']
 if c['decision']=='Approved':won.add(k)
print(len(claims),len(won),len(last),before)

def top(rows):return sorted(rows,key=lambda a:a['_id'])[:5]
def project(a):return {k:a[k] for k in ['_id','category','stationId']}
counts=collections.Counter(a['stationId'] for a in items if a['_id'] not in won)
rank=sorted([dict(station=s['name'],openItems=counts[s['_id']]) for s in stations],key=lambda x:(-x['openItems'],x['station']))
join="{$lookup:{from:'Claims',localField:'_id',foreignField:'itemId',as:'attempts'}}"
qs=[
('How many items were logged?', 'Items.countDocuments({})',1000,'Each item counts once, even after several claims.'),
('Which phones were logged at Rajiv Chowk?', "Items.find({stationId:'S01',category:'Phone'},{category:1,stationId:1}).sort({_id:1}).limit(5).toArray()",top([project(a) for a in items if a['category']=='Phone' and a['stationId']=='S01']),'The projection keeps just the ID, category and station for the first five matches.'),
('Which five bags were logged most recently?', "Items.find({category:'Bag'},{foundOn:1}).sort({foundOn:-1,_id:1}).limit(5).toArray()",[dict(_id=a['_id'],foundOn=a['foundOn']) for a in sorted([a for a in items if a['category']=='Bag'],key=lambda a:a['foundOn'],reverse=True)[:5]],'The ID breaks ties when bags arrive on the same day.'),
('How many black items have at least two marks?', "Items.countDocuments({'details.colour':'Black','details.marks':{$gte:2}})",sum(a['details']['colour']=='Black' and a['details']['marks']>=2 for a in items),'Dot notation searches the embedded description.'),
('How many claims were approved?', "Claims.countDocuments({decision:'Approved'})",len(won),'Only one approval is allowed per item, so this also counts returned items under the simulation rules.'),
('How many items had no claim?', "Items.aggregate(["+join+",{$match:{attempts:{$size:0}}},{$count:'neverClaimed'}]).toArray()",[dict(neverClaimed=1000-len(last))],'An empty joined array means nobody submitted a claim.'),
('How many items had only unsuccessful claims?', "Items.aggregate(["+join+",{$match:{'attempts.0':{$exists:true},'attempts.decision':{$ne:'Approved'}}},{$count:'rejectedOnly'}]).toArray()",[dict(rejectedOnly=len(last)-len(won))],'Requiring at least one attempt excludes unclaimed items.'),
('Which stations have the largest open inventory?', "Items.aggregate([\n  "+join+",\n  {$match:{'attempts.decision':{$ne:'Approved'}}},\n  {$group:{_id:'$stationId',openItems:{$sum:1}}},\n  {$lookup:{from:'Stations',localField:'_id',foreignField:'_id',as:'site'}},\n  {$unwind:'$site'},{$project:{_id:0,station:'$site.name',openItems:1}},\n  {$sort:{openItems:-1,station:1}}\n]).toArray()",rank,'Count items before joining station names. Multiple rejected attempts never inflate storage needs.')]
assert sum(counts.values())==493
save('queries/01_setup.js',"""// Run once in mongosh. Stop if the database already contains collections.
{
 const target=db.getSiblingDB('MetroTrace_A1_075025')
 if(target.getCollectionNames().length) throw Error('Database already in use. Run queries only or select a fresh database.')
"""+''.join(" target.createCollection('"+n.title()+"')\n target."+n.title()+".insertMany("+json.dumps(rows)+")\n" for n,rows in [('stations',stations),('items',items),('claims',claims)])+" target.Claims.createIndex({itemId:1})\n print('Stations, items, claims')\n printjson([target.Stations.countDocuments({}),target.Items.countDocuments({}),target.Claims.countDocuments({})])\n}")
script="{\n const m=db.getSiblingDB('MetroTrace_A1_075025')\n"
out='# Expected results\n\nCalculated from the clean JSON using Python. Compare with the MongoDB shell after loading.\n'
for i,(q,code,res,why) in enumerate(qs,1):
 script+=f'\n // {q}\n print("Q{i}")\n printjson(m.{code})\n'
 out+=f'\n## {i}. {q}\n\n~~~js\ndb.{code}\n~~~\n\n~~~json\n{dump(res)}\n~~~\n\n{why}\n'
save('queries/02_queries.js',script+'}\n')
save('output/results.md',out)
save('documentation/generated_audit.md','''# Data quality audit

The raw dataset contains 1,792 rows. The clean database contains 1,782 documents. Stations (10) and claims (772) were unchanged. Items fell from 1,010 to 1,000. All defects were deliberately introduced for this exercise.

|Check|Before|After|Treatment|
|---|---:|---:|---|
'''+''.join(f'|{k}|{v}|0|{action}|\n' for (k,v),action in zip(before.items(),['Restore category from register','Trim spaces and restore title case','Recover original July to September date','Recover valid station ID','Restore original mark count','Convert numeric text to integer','Keep first identical row per ID']))+'''
The synthetic source register preserves the first 30 original item descriptions before corruption. It provides evidence for repairs where the value cannot be inferred. If the register were unavailable, the affected records would need manual review. Duplicate rows repeat I0031 through I0040. MongoDB requires unique _id values, so only the clean files are inserted.

Run python generate.py from Assignment_1 with Python 3.11 to reproduce the files and assertions. The script checks the repaired records against the original simulation, validates every station and claim link, checks claim sequence and prevents approvals followed by more claims. There were zero orphan claims or out-of-order claims before and after cleaning.
''')
print(rank[0])
sample=fixed[claims[0]['itemId']]
