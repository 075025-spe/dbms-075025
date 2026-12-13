# Source and data dictionary

Source: the student's existing retail banking teaching archive, `retail_banking_mongodb_assignment (11).zip`, specifically its raw transactions and account keys. The bundled [Python generator](../scripts/generate_data.py) uses seed 42. Its export step is restricted to these two inputs. Run it from Assignment_2 with `python scripts/generate_data.py` to write a separate reproduced folder.

**Permission and provenance.** Locally generated synthetic coursework records. The archive contains no explicit redistribution licence. No third-party licence or Kaggle attribution is claimed. Confirm rights to publish the original generator before public redistribution. Names, phone numbers and account balances are excluded.

One row represents one simulated attempt between 1 January and 31 December 2025 inclusive. A single account may make many attempts. There are 1,200 distinct reference keys. The account registry supports key checks only. Account opening dates and real terminal availability are outside this analysis.

| Required field | Type | Definition and valid domain |
|---|---|---|
| transaction_id | string | Unique attempt key, T plus seven digits |
| account_id | string | A plus six digits, references account_ids.json |
| transaction_date | string | Calendar day in YYYY-MM-DD format, 2025 |
| transaction_type | string | deposit, withdrawal or transfer |
| amount_inr | number | Requested INR 100–75,000, at most two decimal places |
| channel | string | ATM, UPI, branch, mobile_app or internet_banking |
| status | string | success, failed or pending at observation |

The generator samples dates and channels uniformly. Deposit, withdrawal and transfer weights are 35%, 35% and 30%. Status weights are 94%, 4% and 2% for success, failure and pending. Channel and type are independent, so some combinations may be unrealistic. Status has no built-in channel effect.

## Quality checklist

[verify.py](../verify.py) checks required keys, blank strings, numeric type, precision, bounds, calendar dates, allowed spellings, duplicate IDs and account membership. Unrecognised values stop the run. The three known issues are logged separately. No missing fields, orphan keys, inconsistent types or category variants were detected. See [before](raw/) and [after](clean/).
