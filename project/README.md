# Banking Analytics | Retail operations review

[Dashboard preview](dashboard/) · [MongoDB result screenshots](output/) · [Standalone queries](queries/) · [Documentation](documentation/)

**BDMA team project** · [Course brief](https://adityadua.com/BDMA/assignments.html#project) · Synthetic teaching data

**Pilot coordinated reviews in Jaipur Central and Mumbai Fort.** Each has nine qualifying cases. Together they cover 30% of the 60 customer–branch pairs. A separate lending review should start at Pune Camp, which holds seven of 25 loans under review.

[Dashboard file](Dashboard.html) · [Presentation](Banking_Analytics.pptx) · [Business report](report.md) · [Model and quality](Data_Model.md) · [Pipeline instructions](Query_Guide.md) · [Reconciliation](Checks.md) · [Presentation guide](VIVA.md) · [Team register](TEAM.md)

![Joint review dashboard](G1.png)

## Open and reproduce

[Download the interactive dashboard](https://github.com/075025-spe/dbms-075025/raw/refs/heads/main/project/Dashboard.html) or [browse the chart gallery](Gallery.md).

1. Download the repository and open project/Dashboard.html in Chrome or Edge. The page includes the verified MongoDB snapshot and needs no network. GitHub's file preview displays HTML source. The [fallback gallery](Gallery.md) provides one screenshot per decision.
2. From the project directory run the commands below with Python 3.11, a running local MongoDB 5.0+ server and mongosh. Python uses only the standard library. The generator recreates the five source files with seed 42. Validation regenerates cleaned files and compares the supplied results with independent calculations. The mongosh step uses a separate database, Banking_Team_075025. The last step rechecks the MongoDB run against the audited reference and rebuilds the HTML. If that database already holds different data, use a fresh local instance. No existing collection is dropped.

~~~sh
python generate.py
python validate.py
mongosh --file run.js
python dashboard.py
~~~

3. To run the Redis pattern, start a local Redis server on port 6379 or run the following with Docker Compose. Skip the first command if Redis is already running.

~~~sh
docker compose up -d
python dashboard.py --redis
~~~

Open [the local dashboard](http://127.0.0.1:8075/) on the demonstration computer. The application validates MongoDB aggregates, writes one 24-hour Redis snapshot and reads it through /snapshot. The header identifies Redis or fallback mode. Restart the script to refresh. Only run against a local development cache. Use Ctrl+C to stop the server. Redis deployment requires separate testing on the presentation machine.

4. Download [Dashboard.html](Dashboard.html) and open the saved file in a browser. The dashboard runs offline. Select a problem to view its chart and source figures. See [all nine screenshots](Gallery.md) if scripts are blocked.

## Team

The roster follows the Group 1 banking presentation. This proposed division of responsibilities needs team confirmation.

| Member | Roll number | Problems | Presentation responsibility |
|---|---|---|---|
| Harsh Sharma | 075025 | A1, A2 | Reconcile inactive balances and group active accounts by holder |
| Sambhav Mittal | 075039 | B1 | Explain the branch review queue and the Pune result |
| Suyash Raj Sitlani | 075046 | L1 | Compare loan cohorts and explain differences in observation time |
| Piyush Deswal | 075036 | C1, C2 | Explain the KYC denominator and tenure bands |
| Manjeet Kumar | 075031 | T1, T2 | Reconcile attempted payments and daily ATM demand |
| Whole group | All five | G1 | Explain the two-signal rule and the pilot decision |

The course brief specifies teams of three or four. Confirm the five-person arrangement with the instructor before LMS submission.

## Decision index

| ID | Proposed owner | Business question | Query | Chart | Finding |
|---|---|---|---|---|---|
| G1 | Whole group | Which branches should pilot a joint review? | [Run](G1.js) | [View](G1.png) | Jaipur Central and Mumbai Fort tie with 9 cases each |
| A1 | Harsh Sharma 075025 | Where should Operations reconcile balances first? | [Run](A1.js) | [View](A1.png) | Jaipur Central holds ₹26.23 lakh across 13 flagged accounts |
| A2 | Harsh Sharma 075025 | Who needs one relationship manager across branches? | [Run](A2.js) | [View](A2.png) | C00335 holds ₹12.70 lakh across five branches |
| B1 | Sambhav Mittal 075039 | Where is the largest loan review backlog? | [Run](B1.js) | [View](B1.png) | Pune Camp has 7 of the 25 open reviews |
| L1 | Suyash Raj Sitlani 075046 | Which origination cohort merits a closure audit? | [Run](L1.js) | [View](L1.png) | 22 of 61 loans from 2024 are marked closed |
| C1 | Piyush Deswal 075036 | Where should KYC follow-ups begin? | [Run](C1.js) | [View](C1.png) | Hyderabad leads by count, Delhi by rate |
| C2 | Piyush Deswal 075036 | Which city needs the most onboarding support? | [Run](C2.js) | [View](C2.png) | Hyderabad has 16 new customers out of 125 |
| T1 | Manjeet Kumar 075031 | Which channel needs a reliability review? | [Run](T1.js) | [View](T1.png) | UPI has the highest failure share at 4.52% |
| T2 | Manjeet Kumar 075031 | Which month needs the highest daily ATM cash supply? | [Run](T2.js) | [View](T2.png) | February averaged ₹93,600 a day |

## Reading the figures

The 13 December 2026 portfolio snapshot covers 1,200 accounts, 1,000 customers, 300 loans and 10 branches. Transactions cover calendar 2025. One lakh equals INR 100,000. For T1, 381 failures divided by 9,998 attempts gives 3.81%. For G1, only 298 failures pass the account and customer date checks. Repeated failures count as one signal per customer and branch.

The joint review measures the number of cases where two teams can act together. An office with a large loan balance can still have few overlapping cases. Compare case counts with exposure before assigning staff. During a pilot, measure verified closures per staff hour and duplicate contacts.

## Scope and disclosure

The student-supplied retail banking simulation also supports the individual BankPulse assignment. T1 and T2 revisit that analysis. The group adds account, loan and customer decisions and a new cross-collection case definition. Confirm reuse expectations with the instructor. Read the [limitations](Data_Model.md) before drawing conclusions.

AI disclosure: ChatGPT assisted with problem framing, coding, validation, dashboard design, slides and drafting the interpretation.
