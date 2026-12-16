# 2. ATM cash planning

**Stakeholder:** cash logistics manager. **Decision:** select a high-demand month for a replenishment stress test. Population includes successful ATM withdrawals only. Channel, type and status identify eligible records. Date and amount determine monthly value.

1. Match all three conditions before grouping. Deposits, transfers and unsuccessful attempts do not represent cash dispensed under this model.
2. Group validated ISO dates by year-month. Round each amount to integer paise before summing to avoid fractional currency errors. Also count withdrawals.
3. Construct the first day of each month and measure the days to the next month in UTC. Divide total paise by 100 and then by calendar days, including days with no activity.
4. Rank all 12 months by unrounded INR per day, breaking ties by month. Calendar exposure is known for the full period. No transaction-count cutoff is needed for this descriptive comparison.

July totalled INR 2,723,421.11 over 31 days. February totalled INR 2,620,802.20 over 28 days. A monthly total answers a funding question, whereas a daily average describes replenishment pressure. Test the February scenario against terminal-level daily peaks and cash capacity before scheduling deliveries. Terminal IDs, stockouts and refill times are unavailable. One simulated year cannot establish seasonality.


[2025 dashboard](../dashboard/) · [Execution reports](../output/Reports.md)
