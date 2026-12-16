# Dataset and scope

Source: the student's existing retail banking teaching archive, `retail_banking_mongodb_assignment (11).zip`, specifically its raw transactions and account keys. The bundled [Python generator](../scripts/generate_data.py) uses seed 42. Its export step is restricted to these two inputs. Run it from Assignment_2 with `python scripts/generate_data.py` to write a separate reproduced folder.

**Permission and provenance.** Locally generated synthetic coursework records. The archive contains no explicit redistribution licence. No third-party licence or Kaggle attribution is claimed. Confirm rights to publish the original generator before public redistribution. Names, phone numbers and account balances are excluded.

One row represents one simulated attempt between 1 January and 31 December 2025 inclusive. A single account may make many attempts. There are 1,200 distinct reference keys. The account registry supports key checks only. Account opening dates and real terminal availability are outside this analysis.
