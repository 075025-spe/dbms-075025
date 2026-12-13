# Results and reconciliation

[MongoDB output](mongodb.json) · [Independent Python totals](control.json) · [Cleaning evidence](exclusions.json)

## 1. Failure share by channel

| Channel | Attempts | Failed | Pending | Failure share |
|---|---:|---:|---:|---:|
| UPI | 1,946 | 88 | 31 | 4.52% |
| branch | 2,050 | 90 | 34 | 4.39% |
| internet_banking | 2,039 | 75 | 36 | 3.68% |
| mobile_app | 2,027 | 70 | 45 | 3.45% |
| ATM | 1,936 | 58 | 28 | 3.00% |

The five groups sum to 9,998 attempts. The independent status pipeline gives 9,443 successful + 381 failed + 174 pending = 9,998. The duplicate pipeline returned an empty array.

## 2. Successful ATM withdrawals

| Month | Withdrawals | Total INR | Days | INR per day |
|---|---:|---:|---:|---:|
| 2025-02 | 73 | 2,620,802.20 | 28 | 93,600.08 |
| 2025-07 | 65 | 2,723,421.11 | 31 | 87,852.29 |
| 2025-10 | 65 | 2,469,796.48 | 31 | 79,670.85 |
| 2025-11 | 58 | 2,240,328.86 | 30 | 74,677.63 |
| 2025-05 | 60 | 2,284,334.23 | 31 | 73,688.20 |
| 2025-12 | 55 | 2,114,421.75 | 31 | 68,207.15 |
| 2025-01 | 49 | 1,966,468.97 | 31 | 63,434.48 |
| 2025-08 | 50 | 1,889,739.13 | 31 | 60,959.33 |
| 2025-09 | 52 | 1,754,982.08 | 30 | 58,499.40 |
| 2025-04 | 52 | 1,688,080.04 | 30 | 56,269.33 |
| 2025-03 | 39 | 1,516,385.47 | 31 | 48,915.66 |
| 2025-06 | 38 | 1,374,910.94 | 30 | 45,830.36 |

All 12 months cover 365 days. Summing monthly totals gives 656 withdrawals worth INR 24,643,671.26. Both the direct MongoDB control and the independent scan of cleaned rows give 2,464,367,126 paise. The difference is zero. Daily averages are rounded only for display.

[Interpret the results](../documentation/) · [Reproduce the analysis](../queries/)
