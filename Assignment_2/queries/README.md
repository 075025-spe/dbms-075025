# Run the analysis

Use Python 3.11 and MongoDB 5.0+ with mongosh. From the Assignment_2 directory, with a local MongoDB server running, execute

~~~sh
python verify.py
mongosh "mongodb://localhost:27017" --file queries/run.js
~~~

The first command rebuilds the clean file, exclusions and independent controls. The second creates BankPulse_A2_075025.Transactions only if absent. An existing collection is read without replacement. Use a fresh database for an exact replay. Banking_Analytics is untouched.

For Compass, select Transactions in the new database or the existing Banking_Analytics database after confirming the same cleaned records. In Aggregations text mode paste one array from [pipelines.json](pipelines.json) at a time. Use channels for problem 1 and months for problem 2. The status, control and duplicates arrays are cross-checks.

### Read-only checks in the Compass shell

~~~js
const t = db.getSiblingDB("Banking_Analytics").Transactions
t.countDocuments({})
t.countDocuments({status:"failed"})
t.find({channel:"UPI",status:"failed"},{_id:0,transaction_id:1,amount_inr:1}).sort({transaction_id:1}).limit(5)
t.countDocuments({channel:"ATM",transaction_type:"withdrawal",status:"success"})
~~~

Expected counts are 9,998, 381 and 656. The sample lists the first five failed UPI attempts by ID. [Results](../output/)
