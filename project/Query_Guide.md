# MongoDB query order

[run.js](run.js) creates missing team collections, enforces unique keys on new collections and runs [the pipeline manifest](pipelines.json). The separate .js files are read-only commands for an existing Banking_Analytics database in Compass. Paste the entire command into mongosh. For Aggregations text mode paste only the array into its source collection. For the separate team copy substitute Banking_Team_075025. No credentials are included.

1. A1 and queue filter non-active accounts before ranking. A2 groups active accounts by holder before computing branch diversity.
2. B1 looks up the branch name for every loan then counts reviews conditionally to retain offices with no reviews. L1 groups by start year before division.
3. C1 counts both KYC categories before calculating the percentage. C2 derives mutually exclusive tenure labels before grouping.
4. T1 preserves all channel attempts until computing failed shares. T2 filters successful ATM withdrawals, groups by month, computes actual calendar days and normalises paise to INR per day.
5. pairs and G1 combine four independent signal streams using $unionWith. Add distinct signals per branch–customer pair with $addToSet. Require a second element, then group by branch and join the office name. This avoids multiplying transactions by loans. Only G1 depends on all five collections.

All reported rates have adequate descriptive volume for the declared rule in the report. The supplied dataset passes each rule. Reapply the floors before ranking a changed dataset.
