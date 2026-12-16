# MongoDB execution reports

These browser screenshots show reports generated from a fresh MongoDB 9.0.8 run on isolated local copies of the cleaned collections. Each report shows the stage sequence and returned rows. Values display up to two decimals. The JSON preserves full precision. All results matched the saved outputs, treating the order of signals within a set as immaterial.

[Full execution results](execution.json) · [Pipeline definitions](../queries/pipelines.json)

[Existing reconciliation notes](README.md) · [Dashboard](../dashboard/)

## status · Transaction status

![Transaction status](status.png)

## channels · Failure rate by channel

![Failure rate by channel](channels.png)

## months · Daily ATM cash requirement

![Daily ATM cash requirement](months.png)

## control · ATM withdrawal reconciliation

![ATM withdrawal reconciliation](control.png)

## duplicates · Repeated transaction IDs

![Repeated transaction IDs](duplicates.png)
