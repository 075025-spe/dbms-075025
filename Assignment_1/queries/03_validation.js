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
  print(name)
  printjson(collection.aggregate([...stages,{$count:'violations'}]).toArray())
 }
}
