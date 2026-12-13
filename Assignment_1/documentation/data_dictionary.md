# Data dictionary


All fields are required. Nulls, blank strings and missing keys are invalid. No claim is represented by the absence of a linked document. Dates are ISO calendar strings in local Indian time, so fixed-width values sort chronologically.

|Collection and field|Type|Meaning and allowed values|
|---|---|---|
|Stations._id|string|Unique station code S01 through S10|
|Stations.name|string|Station label from the ten names in stations.json|
|Items._id|string|Unique property tag I0001 through I1000|
|Items.stationId|string|Existing station code where logged|
|Items.foundOn|string|Date logged, 2026-07-01 through 2026-09-30 inclusive|
|Items.category|string|Phone, Wallet, Bag, Keys, Umbrella or Earbuds|
|Items.details|object|Physical description with both fields below|
|details.colour|string|Black, Blue, Brown, Grey or Red|
|details.marks|integer|Count of identifying marks, 0 to 3|
|Claims._id|string|Unique attempt code C0001 through C0772|
|Claims.itemId|string|Existing property tag|
|Claims.claimedOn|string|YYYY-MM-DD, 1 to 10 days after logging or the previous attempt, by 2026-10-20|
|Claims.decision|string|Approved or Rejected. Approval ends the sequence.|

## Storage choices

The identifiers are strings so leading zeroes survive import. Calendar dates have day precision. Numeric comparisons for marks require integers. An absent claim is represented by zero linked records, never a placeholder claim.
