// Run after setup from mongosh. Prints a comparison without writing to the database.
{

 const m=db.getSiblingDB('MetroTrace_A1_075025')
 const actual=[]
 const checks={}
 let label=''
 function record(x){label=x}
 function capture(x){if(/^Q[1-8]$/.test(label)) actual.push(x); else checks[label]=x}
{
 const m=db.getSiblingDB('MetroTrace_A1_075025')

 // How many items were logged?
 record("Q1")
 capture(m.Items.countDocuments({}))

 // Which phones were logged at Rajiv Chowk?
 record("Q2")
 capture(m.Items.find({stationId:'S01',category:'Phone'},{category:1,stationId:1}).sort({_id:1}).limit(5).toArray())

 // Which five bags were logged most recently?
 record("Q3")
 capture(m.Items.find({category:'Bag'},{foundOn:1}).sort({foundOn:-1,_id:1}).limit(5).toArray())

 // How many black items have at least two marks?
 record("Q4")
 capture(m.Items.countDocuments({'details.colour':'Black','details.marks':{$gte:2}}))

 // How many claims were approved?
 record("Q5")
 capture(m.Claims.countDocuments({decision:'Approved'}))

 // How many items had no claim?
 record("Q6")
 capture(m.Items.aggregate([{$lookup:{from:'Claims',localField:'_id',foreignField:'itemId',as:'attempts'}},{$match:{attempts:{$size:0}}},{$count:'neverClaimed'}]).toArray())

 // How many items had only unsuccessful claims?
 record("Q7")
 capture(m.Items.aggregate([{$lookup:{from:'Claims',localField:'_id',foreignField:'itemId',as:'attempts'}},{$match:{'attempts.0':{$exists:true},'attempts.decision':{$ne:'Approved'}}},{$count:'rejectedOnly'}]).toArray())

 // Which stations have the largest open inventory?
 record("Q8")
 capture(m.Items.aggregate([
  {$lookup:{from:'Claims',localField:'_id',foreignField:'itemId',as:'attempts'}},
  {$match:{'attempts.decision':{$ne:'Approved'}}},
  {$group:{_id:'$stationId',openItems:{$sum:1}}},
  {$lookup:{from:'Stations',localField:'_id',foreignField:'_id',as:'site'}},
  {$unwind:'$site'},{$project:{_id:0,station:'$site.name',openItems:1}},
  {$sort:{openItems:-1,station:1}}
]).toArray())
}
{
 const m=db.getSiblingDB('MetroTrace_A1_075025')
 const checks=[
  ['Invalid station name',m.Stations,[{$match:{name:{$in:[null,'']}}}]],
  ['Duplicate property tag',m.Items,[{$group:{_id:'$_id',n:{$sum:1}}},{$match:{n:{$gt:1}}}]],
  ['Missing or unknown category',m.Items,[{$match:{category:{$nin:['Phone','Wallet','Bag','Keys','Umbrella','Earbuds']}}}]],
  ['Invalid marks',m.Items,[{$match:{$or:[{'details.marks':{$not:{$type:'int'}}},{'details.marks':{$lt:0}},{'details.marks':{$gt:3}}]}}]],
  ['Invalid discovery date',m.Items,[{$project:{day:{$dateFromString:{dateString:'$foundOn',format:'%Y-%m-%d',onError:null,onNull:null}},foundOn:1}},{$match:{$or:[{day:null},{foundOn:{$lt:'2026-07-01'}},{foundOn:{$gt:'2026-09-30'}}]}}]],
  ['Unknown station',m.Items,[{$lookup:{from:'Stations',localField:'stationId',foreignField:'_id',as:'station'}},{$match:{station:{$size:0}}}]],
  ['Orphan claim',m.Claims,[{$lookup:{from:'Items',localField:'itemId',foreignField:'_id',as:'item'}},{$match:{item:{$size:0}}}]],
  ['Invalid decision',m.Claims,[{$match:{decision:{$nin:['Approved','Rejected']}}}]],
  ['Multiple approvals',m.Claims,[{$match:{decision:'Approved'}},{$group:{_id:'$itemId',n:{$sum:1}}},{$match:{n:{$gt:1}}}]],
  ['Claim before or on discovery date',m.Claims,[{$lookup:{from:'Items',localField:'itemId',foreignField:'_id',as:'item'}},{$unwind:'$item'},{$match:{$expr:{$lte:['$claimedOn','$item.foundOn']}}}]]
 ]
 for(const [name,collection,stages] of checks){
  record(name)
  capture(collection.aggregate([...stages,{$count:'violations'}]).toArray())
 }
}

 const expected=[1000, [{"_id": "I0018", "category": "Phone", "stationId": "S01"}, {"_id": "I0035", "category": "Phone", "stationId": "S01"}, {"_id": "I0064", "category": "Phone", "stationId": "S01"}, {"_id": "I0074", "category": "Phone", "stationId": "S01"}, {"_id": "I0127", "category": "Phone", "stationId": "S01"}], [{"_id": "I0087", "foundOn": "2026-09-29"}, {"_id": "I0864", "foundOn": "2026-09-29"}, {"_id": "I0041", "foundOn": "2026-09-28"}, {"_id": "I0281", "foundOn": "2026-09-28"}, {"_id": "I0195", "foundOn": "2026-09-27"}], 109, 507, [{"neverClaimed": 281}], [{"rejectedOnly": 212}], [{"station": "Rajiv Chowk", "openItems": 99}, {"station": "Kashmere Gate", "openItems": 69}, {"station": "New Delhi", "openItems": 68}, {"station": "Hauz Khas", "openItems": 63}, {"station": "INA", "openItems": 43}, {"station": "Mandi House", "openItems": 42}, {"station": "Central Secretariat", "openItems": 40}, {"station": "Janakpuri West", "openItems": 33}, {"station": "Botanical Garden", "openItems": 18}, {"station": "Lajpat Nagar", "openItems": 18}]]
 function normalize(x){
  if(Array.isArray(x))return x.map(normalize)
  if(x && typeof x==='object')return Object.fromEntries(Object.keys(x).sort().map(k=>[k,normalize(x[k])]))
  return x
 }
 const plain=JSON.parse(JSON.stringify(actual))
 const matches=expected.map((v,i)=>JSON.stringify(normalize(v))===JSON.stringify(normalize(plain[i])))
 const counts=[m.Stations.countDocuments({}),m.Items.countDocuments({}),m.Claims.countDocuments({})]
 const pass=String(counts)==='10,1000,772' && matches.every(Boolean) && Object.keys(checks).length===10 && Object.values(checks).every(x=>x.length===0)
 const run={time:new Date(),database:m.getName(),server:m.version(),counts,actual,checks,matches,pass}
 printjson(run)
}
