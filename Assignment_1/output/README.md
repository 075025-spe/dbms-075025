# MetroTrace | MongoDB Compass results

**Harsh Sharma · 075025 · Assignment 1**  
13 December 2026 · Database `MetroTrace_A1_075025`

## 1. Overview

These tables transcribe the live Compass shell results. The [Python baseline](results.md) contains the full query examples and expected output. The live run grouped claim outcomes in one aggregation to check the two separate counts in the baseline.

## 2. Collection counts and query results

|Collection|Documents|
|---|---:|
|Stations|10|
|Items|1,000|
|Claims|772|

|Shell demonstration|Observed result|
|---|---|
|First five stations|Rajiv Chowk, Kashmere Gate, Hauz Khas, New Delhi, Mandi House|
|Phone filter|I0007, I0008, I0010, I0014, I0018|
|Projection|I0001 and I0002 were Keys at S08. I0003 was a Wallet at S07. The output excluded details.|
|Descending date|All five latest records were dated 30 September 2026. Tied dates can return in any order without a second sort field.|
|Phones at S01|I0018, I0035, I0064, I0074, I0127|
|Latest bags, tied by ascending ID|I0087, I0864, I0041, I0281, I0195|
|Black objects with at least two marks|109|
|Approved claims|507|

## 3. Relationship queries

~~~js
db.Items.aggregate([
  {$lookup:{from:'Claims',localField:'_id',foreignField:'itemId',as:'attempts'}},
  {$group:{_id:{$cond:[
    {$in:['Approved','$attempts.decision']}, 'Returned',
    {$cond:[{$eq:[{$size:'$attempts'},0]},'No claim','Rejected only']}
  ]},items:{$sum:1}}}
])
~~~

|Outcome|Items|
|---|---:|
|No claim|281|
|Rejected only|212|
|Returned|507|

The [station breakdown](station_summary.csv) agrees with the live open counts at all ten desks. Rajiv Chowk had 99, Kashmere Gate 69 and New Delhi 68. Together they held 236 of 493 open items.

## 4. Validation

|Check|Violations|
|---|---:|
|Missing or blank station names|0|
|Duplicate item tags after import|0|
|Unknown or missing categories|0|
|Incorrect mark type or range|0|
|Invalid or out-of-period discovery dates|0|
|Items without a matching station|0|
|Claims without a matching item|0|
|Invalid decisions|0|
|Repeated approvals for one item|0|
|Claim on or before discovery|0|

The live reference checks compared IDs with the distinct parent keys. The [validation script](../queries/03_validation.js) uses equivalent joins. The [raw cleaning log](../documentation/cleaning_log.md) explains why the ten duplicated source rows do not appear in the imported collection.

[Assignment report](../documentation/assignment_report.md) · [Project overview](../README.md)


## Compass screenshots

These 13 captures show the live MetroTrace database. The shell displays a limited sample for longer result sets. Full aggregation commands are in [the query script](../queries/02_queries.js).

1. [Database overview](01_Database_overview.jpg)
2. [Collection counts](02_Collection_counts.jpg)
3. [Station records](03_Station_records.jpg)
4. [Embedded item details](04_Embedded_item_details.jpg)
5. [Claim decisions](05_Claim_decisions.jpg)
6. [Phone filter](06_Phone_filter.jpg)
7. [Field projection](07_Field_projection.jpg)
8. [Phones at Rajiv Chowk](08_Phones_at_Rajiv_Chowk.jpg)
9. [Counts and latest bags](09_Counts_and_latest_bags.jpg)
10. [Claim outcomes](10_Claim_outcomes.jpg)
11. [Open inventory by station](11_Open_inventory_by_station.jpg)
12. [Validation checks](12_Validation_checks.jpg)
13. [Saved queries](13_Saved_queries.jpg)
