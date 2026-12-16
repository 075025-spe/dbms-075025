# 1. Channel reliability

**Stakeholder:** digital service operations manager. **Decision:** choose the first channel for a failure review. Population includes every attempt, across all types. The channel and status fields identify the group and outcome. Transaction ID ensures unique counting.

1. Group by channel before filtering outcomes so successful and pending attempts stay in the denominator. Conditional sums count failed and pending attempts.
2. Calculate 100 × failed attempts / all attempts. Pending is unresolved, so it contributes only to the denominator. This measures the observed failure share at extraction.
3. Sort by unrounded percentage descending, then channel name. Include all five channels. Each has at least 1,936 attempts, so no small group requires a cutoff. No arbitrary minimum or significance claim is used.

The overall share is 381 / 9,998 = 3.81%. UPI exceeds branches by only 0.13 percentage points. Excluding pending cases gives 88 / 1,915 = 4.60% for UPI and 90 / 2,016 = 4.46% for branches. The order persists. Inspect failure reasons and repeat the comparison over time before allocating resources. No error codes or retry identifiers are available.



[2025 dashboard](../dashboard/) · [Execution reports](../output/Reports.md)
