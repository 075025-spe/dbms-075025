db.getSiblingDB("Banking_Analytics").Loans.aggregate([
  {
    "$group": {
      "_id": {
        "$substrBytes": [
          "$start_date",
          0,
          4
        ]
      },
      "loans": {
        "$sum": 1
      },
      "closed": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                "$loan_status",
                "closed"
              ]
            },
            1,
            0
          ]
        }
      }
    }
  },
  {
    "$set": {
      "pct": {
        "$round": [
          {
            "$multiply": [
              100,
              {
                "$divide": [
                  "$closed",
                  "$loans"
                ]
              }
            ]
          },
          2
        ]
      }
    }
  },
  {
    "$sort": {
      "_id": 1
    }
  }
]).toArray()