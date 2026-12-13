# Query – Assignment 1: MetroTrace Lost and Found Management System

## 1. Overview

The scripts target MetroTrace_A1_075025. The live run used manually imported collections. The setup script is for a fresh database only.

## 2. Query Contents

### Database and Collection Creation

[01_setup.js](01_setup.js) creates the stations, items and claims collections in `MetroTrace_A1_075025`. It stops if the database already contains collections.

### Data Insertion

The setup script inserts the validated documents and creates an index on `Claims.itemId`. Check that the printed counts are 10, 1,000 and 772 respectively.

### Basic Queries

Queries 1–5 in [02_queries.js](02_queries.js) count items, list phones at Rajiv Chowk, sort bags by date, filter embedded descriptions and count approvals.

### Relationship Queries

Queries 6–8 use `$lookup` to find items with no attempts, items with only rejected attempts and open inventory by station.

### Execution in Compass

For an existing import, paste each complete script directly into the embedded shell. Begin with [five examples](05_basics.js), then run [the main queries](02_queries.js) and [ten checks](03_validation.js). The script selects the assignment database explicitly. Empty arrays from validation mean zero violations when the expected collections are populated.

[04_verify.js](04_verify.js) is an optional comparison script that prints its findings. The live results were checked manually against the Python baseline.

For a fresh database use standalone mongosh from the Assignment_1 folder. Run `load("queries/01_setup.js")` once. Alternatively, create Stations, Items and Claims manually and import the matching lowercase files from data/clean. Use only one setup method.

## 3. Purpose

The queries demonstrate how filters, projections, sorting, counts and joins answer questions about the same inventory.

## 4. Outcome

Compare each result with the [expected output](../output/results.md). The number of items with no approved claim should equal the combined totals from Q6 and Q7.

[Assignment overview](../README.md) | [Next stage · Interpreting query results](../output/README.md)

**Assignment:** 1 – MetroTrace Lost and Found Management System  
**Student:** Harsh Sharma  
**Roll Number:** 075025


## Compass favorites

[Four saved filters](06_compass_favorites.js) reproduce the criteria in My Queries. The script prints totals and previews five documents per filter.

|Favorite|Collection|Matches|
|---|---|---:|
|01 Phones at Rajiv Chowk|Items|35|
|02 Black items with at least two marks|Items|109|
|03 Approved claims|Claims|507|
|04 Rejected claims|Claims|265|

Favorite 04 counts attempts. Q7 in 02_queries.js counts 212 distinct items with no successful claim and at least one attempt.


[All 29 Compass entries](Compass_index.md)
