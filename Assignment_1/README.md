# MetroTrace | Delhi Metro lost and found

[View all 13 MongoDB Compass screenshots](output/README.md#compass-screenshots)

**Assignment 1 · MongoDB Basics & Data Preparation**  
Harsh Sharma · 075025 · Individual submission

[Assignment report](documentation/assignment_report.md) · [Relationship model](documentation/relationship_model.md) · [Data dictionary](documentation/data_dictionary.md) · [Cleaning log](documentation/cleaning_log.md) · [Query results](output/results.md)

|Items logged|Returned|Still in storage|No claim|Rejected only|
|---:|---:|---:|---:|---:|
|1,000|507|493|281|212|

## 1. Project overview

A passenger loses a bag. Someone claims it and fails verification. A second person later proves ownership. The desk has handled two claims but returned only one bag. MetroTrace tracks the item separately from each attempt.

This is a **synthetic academic simulation** using real station names. All events and outcomes are fictional. No passenger information or official operator records are used.

## 2. Business problem

Which desks still hold the most property at the close of 20 October 2026? Counting rejected claims alone can double-count a bag or overlook items nobody claimed.

## 3. Objectives

Track each item, retain claim history, repair input errors before insertion and distinguish unclaimed items from items with failed claims.

## 4. Tools and generation rules

Python 3.11 generates JSON with seed 75025. MongoDB stores the records. The scripts run in mongosh, including the shell in Compass.

- Each item gets a sequential tag and a uniformly sampled date in July through September 2026. Station weights in S01 to S10 order are 20, 17, 12, 11, 9, 8, 7, 6, 5 and 5 percent.
- Phone, Wallet, Bag, Keys, Umbrella and Earbuds have weights of 18, 22, 24, 12, 10 and 14 percent. Colours and mark counts are sampled uniformly.
- Planned attempts are zero, one or two with probabilities of 30%, 55% and 15%. Each attempt occurs 1 to 10 days later. A 65% approval probability applies independently until the first approval ends the sequence.
- The generator introduces controlled defects after saving the original values for recovery. These assumptions illustrate database operations and cannot estimate actual passenger behaviour.

## 5. Database design

MetroTrace_A1_075025 contains 10 stations, 1,000 items and 772 claims. One item document represents one physical object. One claim represents one verification attempt.

See the [linked examples, relationships and dictionary](documentation/relationship_model.md).

## 6. Reproduce the Compass run

Connect to the server containing `MetroTrace_A1_075025`. This run used manual JSON import into `Stations`, `Items` and `Claims`. The capital letters matter. Skip setup when the three collections already exist.

Open the embedded shell and paste the contents of [the queries](queries/02_queries.js) followed by [validation](queries/03_validation.js), one file at a time. This Compass version does not support load(). For a fresh database see the [setup guide](queries/README.md).

[Live Compass observations](output/README.md) · [Five introductory queries](queries/05_basics.js)

## 7. Cleaning and validation

[Audit and corrective actions](documentation/cleaning_log.md) cover 10 duplicate rows and 30 field repairs. The generator verifies the cleaned data before building the setup script.

## 8. Repository guide

|Location|Contents|
|---|---|
|[data](data)|Raw and clean JSON arrays and recovery register|
|[documentation](documentation)|Schema, dictionary and cleaning evidence|
|[queries](queries)|Creation, insertion and eight queries|
|[output](output/results.md)|Expected output and interpretation for each query|
|[generate.py](generate.py)|Reproducible generation and validation code|

## 9. Findings

Of the 1,000 items, 507 were returned, 281 received no claim and 212 received only rejected claims. Together the last two groups account for all 493 open items. The 772 attempts include 265 rejections. Using 265 as the number of items with only failed claims would overstate that group by 53.

## 10. Recommendation

Rajiv Chowk holds 99 of the 493 open items in this simulation. Start the physical stock check there. Use a separate follow-up list for the 212 items with failed attempts because they already have a claim history. Station volumes were weighted during generation, so the ranking alone cannot establish which desk performs best.

## Stage guides

1. [Dataset creation](data/README.md)
2. [Raw data inspection](data/raw/README.md)
3. [Validated collections](data/clean/README.md)
4. [Database design and validation](documentation/README.md)
5. [Running the MongoDB scripts](queries/README.md)
6. [Interpreting query results](output/README.md)

## Student Details

**Assignment:** 1 – MetroTrace Lost and Found Management System  
**Student:** Harsh Sharma  
**Roll Number:** 075025


**AI disclosure** — ChatGPT assisted with documentation, submission preparation and verification checks.
