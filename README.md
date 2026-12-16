# Database Management Systems

**Harsh Sharma** · Enrollment No. **075025**

## Submission guide

| Work | Decision | Evidence |
|---|---|---|
| [Assignment 1 · MetroTrace](Assignment_1/) | Where should staff review unreturned items first? | [Results](Assignment_1/output/results.md) |
| [Assignment 2 · BankPulse](Assignment_2/) | Which channel needs investigation and which month has the highest daily ATM demand? | [Pipelines](Assignment_2/queries/pipelines.json) · [Results](Assignment_2/output/) |
| [Team project · Banking Analytics](project/) | Which branches should pilot a joint customer review? | [Dashboard gallery](project/Gallery.md) · [Presentation](project/Banking_Analytics.pptx) · [Ownership](project/TEAM.md) |

Each folder contains setup instructions and validation evidence. Both banking analyses use simulated records. ChatGPT assisted with code, verification and documentation.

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
