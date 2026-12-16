# BankPulse | Retail banking operations

[Dashboard](dashboard/) · [MongoDB result screenshots](output/Reports.md) · [Data dictionary](documentation/Data_dictionary.md) · [Cleaning log](documentation/Cleaning_validation_log.md)

**Assignment 2 · Two business problems analysed with queries**  
Harsh Sharma · 075025 · Database Management Systems · Individual submission

[Data and source](data/) · [Methods](documentation/) · [Run the queries](queries/) · [Full results](output/)

Across **9,998 simulated transactions in 2025**, the operational priority changes with the measure used. A service manager comparing failure rates and a cash planner comparing daily withdrawals need different denominators.

## 01 · Where should the service team investigate first?

![Failure rates across five channels](output/channels.svg)

UPI recorded **88 failures in 1,946 attempts (4.52%)**. Branches had two more failures but also handled 104 more attempts. Review UPI first for relative reliability and branches first for the volume of cases. The small gap warrants a check before changing staffing.

## 02 · Which month put the most pressure on ATM cash supply?

![Successful ATM withdrawal value per calendar day](output/months.svg)

February averaged **INR 93,600.08 per day**. July had the largest monthly total, but spread it over three more days. Use February as a stress scenario for replenishment planning and July for monthly funding estimates.

## What the evidence supports

The records were generated for coursework. Random outcomes can produce apparent leaders. These comparisons illustrate how to choose metrics and verify pipelines. They cannot establish real bank performance or forecast demand.

| Stage | Evidence |
|---|---|
| Source and cleaning | [Raw input](data/raw/) · [Clean sample and counts](data/clean/) · [Excluded rows](output/exclusions.json) |
| Analysis | [Decision criteria and limitations](documentation/) · [MongoDB pipelines](queries/pipelines.json) |
| Verification | [MongoDB 9.0.8 output](output/mongodb.json) · [Python controls](output/control.json) · [Reconciliation](output/) |

Run the [verification script](verify.py) to reproduce the cleaned dataset and check the totals against the MongoDB results.


**AI disclosure** — ChatGPT assisted with documentation, submission preparation and verification checks.
