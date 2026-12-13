// Run from Assignment_2 with mongosh --file queries/run.js
{
  const read = name => JSON.parse(require('fs').readFileSync(name,'utf8'))
  const target = db.getSiblingDB('BankPulse_A2_075025')
  const rows = read('data/clean/transactions.json')
  const p = read('queries/pipelines.json')
  const control = read('output/control.json')
  const check = ok => { if (!ok) throw Error('Reconciliation failed. Check source and database.') }
  const t = target.Transactions
  if (!target.getCollectionNames().includes('Transactions')) {
    target.createCollection('Transactions')
    t.createIndex({transaction_id:1},{unique:true})
    t.insertMany(rows)
  }
  check(t.countDocuments({})===control.total)
  check(t.countDocuments({status:'failed'})===control.failed)
  const out = {}
  for (const [k,stages] of Object.entries(p)) {
    out[k]=t.aggregate(stages).toArray()
    print(k)
    printjson(out[k])
  }
  const sum=(list,key)=>list.reduce((s,x)=>s+Number(x[key]),0)
  check(!out.duplicates.length && sum(out.channels,'attempts')===control.total)
  check(sum(out.channels,'failed')===control.failed && sum(out.channels,'pending')===control.pending)
  for(const k of ['withdrawals','paise']){
    check(sum(out.months,k)===control[k] && Number(out.control[0][k])===control[k])
  }
  print('All controls passed')
}
