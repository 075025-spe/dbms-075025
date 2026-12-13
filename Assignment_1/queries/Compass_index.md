# MetroTrace | Saved query index

The Compass names start with MetroTrace and the two-digit number below. The scripts implement the same business questions. Compass uses aggregation stages for some shell operations.

|Compass number|Operation|Reference|
|---|---|---|
|01 to 04|Phones at S01, marked black items, approved and rejected claims|[Favorite filters](06_compass_favorites.js)|
|05 to 06|Projection and date sort|[Basic examples](05_basics.js)|
|07 to 13|Total items, phones at S01, recent bags, black items with marks, no claims, rejected only, station inventory|[Q1 to Q4 and Q6 to Q8](02_queries.js)|
|14 to 18|Duplicate tags, category, marks, discovery date, station reference|[Checks 2 to 6](03_validation.js)|
|19|Approved claim count|[Q5](02_queries.js)|
|20 to 23|Orphan claims, decisions, repeated approvals, timing|[Checks 7 to 10](03_validation.js)|
|24|Missing station names|[Check 1](03_validation.js)|
|25 to 27|Station count, five stations, claim count|[Compass evidence](../output/README.md#compass-screenshots)|
|28 to 29|First five phones and five phones at Rajiv Chowk|[Basic examples](05_basics.js)|

~~~js
db.Stations.countDocuments({})
db.Stations.find().limit(5)
db.Claims.countDocuments({})
~~~
