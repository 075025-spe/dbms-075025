# Transaction fields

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
