# Raw input

10,001 transaction rows plus a reference list of 1,200 synthetic account IDs. Preserve input order to reproduce the [exclusion log](../../output/exclusions.json). Row numbers start at one.

| Row | Problem | Treatment |
|---:|---|---|
| 20 | T0000020, negative INR 500 | Exclude because direction is represented by type |
| 30 | T0000030, 31/13/2025 | Exclude because no valid month can be inferred |
| 10,001 | T0000001 repeats row 1 exactly | Keep first occurrence |

The invalid date belongs to a successful ATM withdrawal of INR 47,614.60. Assigning it to a guessed month would distort the second analysis.
