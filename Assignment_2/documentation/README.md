# Decision notes and pipeline design

Both analyses use the full 2025 calendar year. [View exact stages](../queries/pipelines.json) · [Check every result](../output/)

## 1. Channel reliability

**Stakeholder:** digital service operations manager. **Decision:** choose the first channel for a failure review. Population includes every attempt, across all types. The channel and status fields identify the group and outcome. Transaction ID ensures unique counting.

1. Group by channel before filtering outcomes so successful and pending attempts stay in the denominator. Conditional sums count failed and pending attempts.
2. Calculate 100 × failed attempts / all attempts. Pending is unresolved, so it contributes only to the denominator. This measures the observed failure share at extraction.
3. Sort by unrounded percentage descending, then channel name. Include all five channels. Each has at least 1,936 attempts, so no small group requires a cutoff. No arbitrary minimum or significance claim is used.

The overall share is 381 / 9,998 = 3.81%. UPI exceeds branches by only 0.13 percentage points. Excluding pending cases gives 88 / 1,915 = 4.60% for UPI and 90 / 2,016 = 4.46% for branches. The order persists. Inspect failure reasons and repeat the comparison over time before allocating resources. No error codes or retry identifiers are available.

## 2. ATM cash planning

**Stakeholder:** cash logistics manager. **Decision:** select a high-demand month for a replenishment stress test. Population includes successful ATM withdrawals only. Channel, type and status identify eligible records. Date and amount determine monthly value.

1. Match all three conditions before grouping. Deposits, transfers and unsuccessful attempts do not represent cash dispensed under this model.
2. Group validated ISO dates by year-month. Round each amount to integer paise before summing to avoid fractional currency errors. Also count withdrawals.
3. Construct the first day of each month and measure the days to the next month in UTC. Divide total paise by 100 and then by calendar days, including days with no activity.
4. Rank all 12 months by unrounded INR per day, breaking ties by month. Calendar exposure is known for the full period. No transaction-count cutoff is needed for this descriptive comparison.

July totalled INR 2,723,421.11 over 31 days. February totalled INR 2,620,802.20 over 28 days. A monthly total answers a funding question, whereas a daily average describes replenishment pressure. Test the February scenario against terminal-level daily peaks and cash capacity before scheduling deliveries. Terminal IDs, stockouts and refill times are unavailable. One simulated year cannot establish seasonality.
