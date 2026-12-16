# Transaction validation

Run `python verify.py` from Assignment_2 with Python 3.11. The script checks the 10,001 input rows and reconciles the 9,998 retained transactions against the analysis.

| Raw row | Exception | Treatment |
|---|---|---|
| 20 | Negative INR 500 | Exclude because the amount violates the valid range |
| 30 | 31/13/2025 | Exclude because the intended date is unknown |
| 10,001 | Exact repeat | Retain the first occurrence only |

[Excluded records](../output/exclusions.json) · [Duplicate check after cleaning](../output/duplicates.png)



[verify.py](../verify.py) checks required keys, blank strings, numeric type, precision, bounds, calendar dates, allowed spellings, duplicate IDs and account membership. Unrecognised values stop the run. The three known issues are logged separately. No missing fields, orphan keys, inconsistent types or category variants were detected. See [before](../data/raw/) and [after](../data/clean/).
