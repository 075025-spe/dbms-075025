// Compact examples for the Compass shell
{
 const m=db.getSiblingDB('MetroTrace_A1_075025')
 printjson(m.Stations.find().limit(5).toArray())
 printjson(m.Items.find({category:'Phone'},{details:0}).limit(3).toArray())
 printjson(m.Items.find({},{_id:1,category:1,foundOn:1,stationId:1}).limit(3).toArray())
 printjson(m.Items.find({},{category:1,foundOn:1}).sort({foundOn:-1}).limit(4).toArray())
 printjson(m.Items.find({stationId:'S01',category:'Phone'},{details:0}).limit(3).toArray())
}
