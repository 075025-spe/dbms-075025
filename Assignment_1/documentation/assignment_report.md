# MetroTrace | Delhi Metro lost and found

**Database Management Systems · Assignment 1**  
Harsh Sharma · 075025

## 1. Introduction

At the close of 20 October 2026, how many objects should each station still have in storage? A rejected claim is evidence of an unsuccessful attempt. It cannot establish whether the item is still on the shelf.

Tag **I0019** was logged at Hauz Khas on 2026-09-26. The desk rejected C0016 on 2026-10-01 and approved C0017 on 2026-10-03. Filtering for rejected claims alone would put this returned item back on the open list.

## 2. Objectives

- Reconstruct custody from individual property tags and claim histories.
- Detect bad input before it changes station totals.
- Produce a stock count that can be reconciled against all 1,000 property tags.

## 3. Dataset description

This synthetic exercise uses ten real station names and fictional events. The generator uses seed 75025 and weights station and category selection. Each tag receives zero to two planned attempts. The first approval ends the sequence. The [generation rules](../README.md) specify the probabilities.

|Collection|Documents|Unit of observation|
|---|---:|---|
|Stations|10|One station desk|
|Items|1,000|One physical object|
|Claims|772|One verification attempt|

## 4. Database structure

The database is named `MetroTrace_A1_075025`. A tag holds its colour and number of identifying marks together. The desk can search the description without loading claim records. The separate claims collection preserves each decision. The [dictionary](data_dictionary.md) lists allowed values and missing-value rules.

## 5. MongoDB operations

The [setup script](../queries/01_setup.js) creates three collections, inserts validated documents and indexes the claim reference. The [eight queries](../queries/02_queries.js) answer the following questions. The [live Compass results](../output/README.md) agree with the Python baseline. The database was populated manually. The setup script is supplied for reproduction on a fresh database.

|Query|Operation|Verified result|
|---|---|---|
|Q1|Count all tags|1,000 objects|
|Q2|Filter phones at Rajiv Chowk and project three fields|First five matching tags, starting with I0018|
|Q3|Sort bags by date and then tag|Latest five, starting on 2026-09-29|
|Q4|Filter embedded colour and marks|109 black objects with two or more marks|
|Q5|Count approvals|507 handovers|
|Q6|Join items with an empty claim history|281 objects|
|Q7|Require an attempt and exclude any approval|212 objects|
|Q8|Group outstanding tags by station|493 objects across ten stations|

[Commands and complete expected results](../output/results.md)

## 6. Relationships between collections

An item references its station through `stationId`. Claims reference a property tag through `itemId`. Q8 joins attempts into an array for each item. It excludes any array containing an approval before grouping the remaining items. Counting individual attempts instead would count some tags twice. See the [diagram and linked documents](relationship_model.md).

## 7. Data validation

The raw file contained 1,010 item rows. Comparing the full repeated rows with their originals confirmed ten exact duplicates. The other 30 affected records were corrected in place. The [cleaning log](cleaning_log.md) and [row-level register](changes.csv) show the repairs.

Of 772 attempts, 265 were rejected. Only 212 items had exclusively rejected attempts. The difference of 53 comes from repeat attempts. A reconciliation by tag gives **281 + 212 + 507 = 1,000**.

## 8. Business relevance

|Station|Logged|No claim|Rejected only|Approved|Open|
|---|---:|---:|---:|---:|---:|
|Rajiv Chowk|217|54|45|118|99|
|Kashmere Gate|143|38|31|74|69|
|New Delhi|124|37|31|56|68|
|Hauz Khas|123|35|28|60|63|
|INA|89|28|15|46|43|
|Mandi House|83|25|17|41|42|
|Central Secretariat|79|22|18|39|40|
|Janakpuri West|51|21|12|18|33|
|Botanical Garden|45|13|5|27|18|
|Lajpat Nagar|46|8|10|28|18|
|**All desks**|**1,000**|**281**|**212**|**507**|**493**|

Start the physical check at Rajiv Chowk, Kashmere Gate and New Delhi. Together they account for 236 of 493 open items (47.9%). Separate tags awaiting a first approach from those with a prior verification attempt. Station selection was weighted, so these totals cannot establish real station performance.

## 9. Conclusion

The simulated desks should hold 493 objects. This count assumes approval and physical handover happen together. A real implementation should record collection time separately so that approved items awaiting pickup remain visible in stock.
