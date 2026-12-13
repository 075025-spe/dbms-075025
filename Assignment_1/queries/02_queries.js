{
 const m=db.getSiblingDB('MetroTrace_A1_075025')

 // How many items were logged?
 print("Q1")
 printjson(m.Items.countDocuments({}))

 // Which phones were logged at Rajiv Chowk?
 print("Q2")
 printjson(m.Items.find({stationId:'S01',category:'Phone'},{category:1,stationId:1}).sort({_id:1}).limit(5).toArray())

 // Which five bags were logged most recently?
 print("Q3")
 printjson(m.Items.find({category:'Bag'},{foundOn:1}).sort({foundOn:-1,_id:1}).limit(5).toArray())

 // How many black items have at least two marks?
 print("Q4")
 printjson(m.Items.countDocuments({'details.colour':'Black','details.marks':{$gte:2}}))

 // How many claims were approved?
 print("Q5")
 printjson(m.Claims.countDocuments({decision:'Approved'}))

 // How many items had no claim?
 print("Q6")
 printjson(m.Items.aggregate([{$lookup:{from:'Claims',localField:'_id',foreignField:'itemId',as:'attempts'}},{$match:{attempts:{$size:0}}},{$count:'neverClaimed'}]).toArray())

 // How many items had only unsuccessful claims?
 print("Q7")
 printjson(m.Items.aggregate([{$lookup:{from:'Claims',localField:'_id',foreignField:'itemId',as:'attempts'}},{$match:{'attempts.0':{$exists:true},'attempts.decision':{$ne:'Approved'}}},{$count:'rejectedOnly'}]).toArray())

 // Which stations have the largest open inventory?
 print("Q8")
 printjson(m.Items.aggregate([
  {$lookup:{from:'Claims',localField:'_id',foreignField:'itemId',as:'attempts'}},
  {$match:{'attempts.decision':{$ne:'Approved'}}},
  {$group:{_id:'$stationId',openItems:{$sum:1}}},
  {$lookup:{from:'Stations',localField:'_id',foreignField:'_id',as:'site'}},
  {$unwind:'$site'},{$project:{_id:0,station:'$site.name',openItems:1}},
  {$sort:{openItems:-1,station:1}}
]).toArray())
}
