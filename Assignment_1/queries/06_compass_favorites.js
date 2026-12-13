// MetroTrace | Saved Compass filters. Run this block in the embedded shell.
{
 const m = db.getSiblingDB('MetroTrace_A1_075025')
 const filters = [
  ['MetroTrace 01 - Phones at Rajiv Chowk', m.Items, {stationId:'S01',category:'Phone'}],
  ['MetroTrace 02 - Black items with two or more marks', m.Items, {'details.colour':'Black','details.marks':{$gte:2}}],
  ['MetroTrace 03 - Approved claims', m.Claims, {decision:'Approved'}],
  ['MetroTrace 04 - Rejected claims', m.Claims, {decision:'Rejected'}]
 ]
 for (const [name,collection,filter] of filters) {
  print(name)
  printjson(filter)
  print(collection.countDocuments(filter))
  printjson(collection.find(filter).limit(5).toArray())
 }
}
