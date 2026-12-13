# Expected results

Calculated from the clean JSON using Python. Compare with the MongoDB shell after loading.

## 1. How many items were logged?

~~~js
db.Items.countDocuments({})
~~~

~~~json
1000
~~~

Each item counts once, even after several claims.

## 2. Which phones were logged at Rajiv Chowk?

~~~js
db.Items.find({stationId:'S01',category:'Phone'},{category:1,stationId:1}).sort({_id:1}).limit(5).toArray()
~~~

~~~json
[
  {
    "_id": "I0018",
    "category": "Phone",
    "stationId": "S01"
  },
  {
    "_id": "I0035",
    "category": "Phone",
    "stationId": "S01"
  },
  {
    "_id": "I0064",
    "category": "Phone",
    "stationId": "S01"
  },
  {
    "_id": "I0074",
    "category": "Phone",
    "stationId": "S01"
  },
  {
    "_id": "I0127",
    "category": "Phone",
    "stationId": "S01"
  }
]
~~~

The projection keeps just the ID, category and station for the first five matches.

## 3. Which five bags were logged most recently?

~~~js
db.Items.find({category:'Bag'},{foundOn:1}).sort({foundOn:-1,_id:1}).limit(5).toArray()
~~~

~~~json
[
  {
    "_id": "I0087",
    "foundOn": "2026-09-29"
  },
  {
    "_id": "I0864",
    "foundOn": "2026-09-29"
  },
  {
    "_id": "I0041",
    "foundOn": "2026-09-28"
  },
  {
    "_id": "I0281",
    "foundOn": "2026-09-28"
  },
  {
    "_id": "I0195",
    "foundOn": "2026-09-27"
  }
]
~~~

The ID breaks ties when bags arrive on the same day.

## 4. How many black items have at least two marks?

~~~js
db.Items.countDocuments({'details.colour':'Black','details.marks':{$gte:2}})
~~~

~~~json
109
~~~

Dot notation searches the embedded description.

## 5. How many claims were approved?

~~~js
db.Claims.countDocuments({decision:'Approved'})
~~~

~~~json
507
~~~

Only one approval is allowed per item, so this also counts returned items under the simulation rules.

## 6. How many items had no claim?

~~~js
db.Items.aggregate([{$lookup:{from:'Claims',localField:'_id',foreignField:'itemId',as:'attempts'}},{$match:{attempts:{$size:0}}},{$count:'neverClaimed'}]).toArray()
~~~

~~~json
[
  {
    "neverClaimed": 281
  }
]
~~~

An empty joined array means nobody submitted a claim.

## 7. How many items had only unsuccessful claims?

~~~js
db.Items.aggregate([{$lookup:{from:'Claims',localField:'_id',foreignField:'itemId',as:'attempts'}},{$match:{'attempts.0':{$exists:true},'attempts.decision':{$ne:'Approved'}}},{$count:'rejectedOnly'}]).toArray()
~~~

~~~json
[
  {
    "rejectedOnly": 212
  }
]
~~~

Requiring at least one attempt excludes unclaimed items.

## 8. Which stations have the largest open inventory?

~~~js
db.Items.aggregate([
  {$lookup:{from:'Claims',localField:'_id',foreignField:'itemId',as:'attempts'}},
  {$match:{'attempts.decision':{$ne:'Approved'}}},
  {$group:{_id:'$stationId',openItems:{$sum:1}}},
  {$lookup:{from:'Stations',localField:'_id',foreignField:'_id',as:'site'}},
  {$unwind:'$site'},{$project:{_id:0,station:'$site.name',openItems:1}},
  {$sort:{openItems:-1,station:1}}
]).toArray()
~~~

~~~json
[
  {
    "station": "Rajiv Chowk",
    "openItems": 99
  },
  {
    "station": "Kashmere Gate",
    "openItems": 69
  },
  {
    "station": "New Delhi",
    "openItems": 68
  },
  {
    "station": "Hauz Khas",
    "openItems": 63
  },
  {
    "station": "INA",
    "openItems": 43
  },
  {
    "station": "Mandi House",
    "openItems": 42
  },
  {
    "station": "Central Secretariat",
    "openItems": 40
  },
  {
    "station": "Janakpuri West",
    "openItems": 33
  },
  {
    "station": "Botanical Garden",
    "openItems": 18
  },
  {
    "station": "Lajpat Nagar",
    "openItems": 18
  }
]
~~~

Count items before joining station names. Multiple rejected attempts never inflate storage needs.
