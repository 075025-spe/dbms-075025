# Database Management Systems

**Harsh Sharma** · Enrollment No. **075025**

## Submission guide

| Work | Decision | Evidence |
|---|---|---|
| [Assignment 1 · MetroTrace](Assignment_1/) | Where should staff review unreturned items first? | [Results](Assignment_1/output/results.md) |
| [Assignment 2 · BankPulse](Assignment_2/) | Which channel needs investigation and which month has the highest daily ATM demand? | [Pipelines](Assignment_2/queries/pipelines.json) · [Results](Assignment_2/output/) |
| [Group Project · Banking Analytics](Group_Project/) | Which branches should pilot a joint customer review? | [Dashboard gallery](Group_Project/Gallery.md) · [Presentation](Group_Project/Banking_Analytics.pptx) · [Ownership](Group_Project/TEAM.md) |

Each folder contains setup instructions and validation evidence. Both banking analyses use simulated records.

## [Assignment 1 · MongoDB Basics & Data Preparation](./Assignment_1/)

### MetroTrace — Delhi Metro lost and found

Which station has the most items still waiting to be returned? MetroTrace uses synthetic records from 10 Delhi Metro stations to explore this question. The results describe the simulated dataset only.

**Rajiv Chowk had the most unreturned items (99)**, followed by Kashmere Gate (69) and New Delhi (68). [View the station results](./Assignment_1/output/11_Open_inventory_by_station.jpg)

### How the records connect

| Collection | Documents | What one document represents |
| --- | ---: | --- |
| Stations | 10 | A station identified by its code |
| Items | 1,000 | A found item linked to a station through `stationId`, with colour and marks embedded in `details` |
| Claims | 772 | A claim linked to an item through `itemId`, with its date and decision |

An item can have several claims. To count each item once, the query groups claims by item and checks for an approval. Of the 1,000 items, **507** had an approved claim, **212** had only rejected claims and **281** had no claim. That left **493** items unreturned. [View the claim breakdown](./Assignment_1/output/10_Claim_outcomes.jpg)

### Explore the assignment

| Step | Files |
| --- | --- |
| 1. Generate the synthetic records | [Python generator](./Assignment_1/generate.py) · [Raw data](./Assignment_1/data/raw/) |
| 2. Review the schema and cleaning decisions | [Documentation](./Assignment_1/documentation/) · [Clean JSON](./Assignment_1/data/clean/) |
| 3. Run the MongoDB queries | [Query files](./Assignment_1/queries/) · [Validation results](./Assignment_1/output/12_Validation_checks.jpg) |
| 4. Inspect the results | [MongoDB Compass screenshots and outputs](./Assignment_1/output/) |

**Tools** · Python · MongoDB · MongoDB Compass · mongosh

## [Assignment 2 · Two Business Problems](Assignment_2/)

### BankPulse — Retail banking operations

Which payment channel should the bank investigate first? How much cash should it plan to supply to ATMs each day? BankPulse uses **9,998 simulated transactions from 2025** to answer both questions.

### What the queries show

| Business question | Finding | Recommended action |
|---|---|---|
| Which channel had the highest failure rate? | UPI had 88 failures in 1,946 attempts (4.52%). Branches recorded 90 failures in 2,050 attempts (4.39%). | Investigate UPI reliability and review the larger number of branch cases before changing staffing. |
| Which month had the highest daily ATM demand? | February averaged ₹93,600.08 per calendar day. July had the highest monthly total. | Use February to test daily cash capacity and July to plan monthly funding. |

The cleaning checks removed one negative amount, one invalid date and one duplicate from 10,001 rows. The remaining records include **9,443 successful, 381 failed and 174 pending attempts**. The ATM analysis counts only the 656 successful withdrawals.

![BankPulse dashboard showing failure rates and daily ATM demand](Assignment_2/dashboard/BankPulse.png)

### Explore Assignment 2

| Step | Files |
|---|---|
| 1. Understand the dataset | [Source and scope](Assignment_2/documentation/Dataset_description.md) · [Data dictionary](Assignment_2/documentation/Data_dictionary.md) |
| 2. Check the preparation | [Cleaning log](Assignment_2/documentation/Cleaning_validation_log.md) · [Clean data](Assignment_2/data/clean/) |
| 3. Run and verify the analysis | [MongoDB queries](Assignment_2/queries/) · [Python verification](Assignment_2/verify.py) |
| 4. Inspect the findings | [Channel reliability](Assignment_2/documentation/Channel_reliability.md) · [ATM planning](Assignment_2/documentation/ATM_cash_planning.md) · [Result screenshots](Assignment_2/output/Reports.md) · [Dashboard](Assignment_2/dashboard/) |

**Tools** · Python · MongoDB · mongosh · HTML

## [Group Project · Banking Analytics](Group_Project/)

### Branch Priority — Where should the bank pilot a joint review?

**Jaipur Central and Mumbai Fort each have nine qualifying cases.** A pilot at both branches would cover 18 of 60 cases (30%). The group recommends checking customer IDs before outreach because one customer can appear at multiple branches.

The analysis links 1,000 customers, 1,200 accounts, 300 loans and 9,998 transaction attempts across 10 branches. A customer and branch qualify as one case when at least two distinct signals appear together. The signals are an inactive account balance, unverified KYC, a loan under review and a failed payment that passes the date checks. Repeated failures count as one signal.

![Branch Priority dashboard showing joint review cases by branch](Group_Project/dashboard/Dashboard.png)

### Group members and responsibilities


| Member | Roll number | Area | Problems | Presentation responsibility |
|---|---|---|---|---|
| Harsh Sharma | 075025 | Transactions | T1, T2 | Channel failures and daily ATM cash demand |
| Sambhav Mittal | 075039 | Accounts | A1, A2 | Inactive balances and multi-branch account holders |
| Suyash Raj Sitlani | 075046 | Loans | L1, L2 | Loan review backlog and closure share by cohort |
| Piyush Deswal | 075036 | Customers | C1, C2 | KYC follow-up and new customers |
| Manjeet Kumar | 075031 | Branches | B1 | Branch servicing load |
| Whole group | All five | Branch Priority | G1 | Select branches for a joint review using the two-signal rule |

### Explore the Group Project

| Step | Files |
|---|---|
| 1. Review the questions and owners | [Decision index](Group_Project/documentation/Problem_statements.md) · [Group members](Group_Project/TEAM.md) |
| 2. Inspect the data | [Data model](Group_Project/Data_Model.md) · [Cleaning log](Group_Project/documentation/Cleaning_log.md) · [Validation checks](Group_Project/Checks.md) |
| 3. Reproduce the findings | [Query guide](Group_Project/Query_Guide.md) · [MongoDB scripts](Group_Project/queries/) · [Execution results](Group_Project/output/) |
| 4. Explore the dashboard | [Dashboard preview](Group_Project/dashboard/) · [All ten charts](Group_Project/Gallery.md) |
| 5. Review the recommendation | [Report](Group_Project/report.md) · [Presentation](Group_Project/Banking_Analytics.pptx) · [Presentation guide](Group_Project/VIVA.md) |

**Tools** · MongoDB · mongosh · Python · HTML · Redis (optional)
