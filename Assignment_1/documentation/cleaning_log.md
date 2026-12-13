# Data quality audit

The raw dataset contains 1,792 rows. The clean database contains 1,782 documents. Stations (10) and claims (772) were unchanged. Items fell from 1,010 to 1,000. All defects were deliberately introduced for this exercise.

|Check|Before|After|Treatment|
|---|---:|---:|---|
|Missing category|5|0|Restore category from register|
|Category variant|5|0|Trim spaces and restore title case|
|Invalid date|5|0|Recover original July to September date|
|Unknown station|5|0|Recover valid station ID|
|Invalid marks|5|0|Restore original mark count|
|Wrong type|5|0|Convert numeric text to integer|
|Duplicate ID|10|0|Keep first identical row per ID|

The synthetic source register preserves the first 30 original item descriptions before corruption. It provides evidence for repairs where the value cannot be inferred. If the register were unavailable, the affected records would need manual review. Duplicate rows repeat I0031 through I0040. MongoDB requires unique _id values, so only the clean files are inserted.

Run python generate.py from Assignment_1 with Python 3.11 to reproduce the files and assertions. The script checks the repaired records against the original simulation, validates every station and claim link, checks claim sequence and prevents approvals followed by more claims. There were zero orphan claims or out-of-order claims before and after cleaning.

## Row-level evidence

[All 40 affected rows](changes.csv) are listed in raw file order, starting at 1. Quotation marks distinguish numeric strings from integers. [MongoDB checks](../queries/03_validation.js) provide a second check after import.
