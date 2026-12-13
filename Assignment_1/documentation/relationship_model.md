# Relationship model

~~~mermaid
erDiagram
    STATIONS ||--o{ ITEMS : logs
    ITEMS ||--o{ CLAIMS : receives
~~~

The simulation permits at most two claims per item. Only the first successful attempt closes the case.

## Join keys


|Parent|Child reference|Relationship|
|---|---|---|
|Stations._id|Items.stationId|One station logs many items. Each item has one station.|
|Items._id|Claims.itemId|An item has zero to two attempts in this simulation. Each claim covers one item.|

The description is embedded because colour and marks belong to one item and are searched together. A reference keeps the station name in one place. Separate claims preserve a rejected attempt even if a later claimant succeeds. Approval is treated as handover. Open status is derived from the absence of an approval, avoiding contradictory status fields.

## Linked example

~~~json
{
  "station": {
    "_id": "S08",
    "name": "Botanical Garden"
  },
  "item": {
    "_id": "I0001",
    "stationId": "S08",
    "foundOn": "2026-08-04",
    "category": "Keys",
    "details": {
      "colour": "Black",
      "marks": 0
    }
  },
  "claim": {
    "_id": "C0001",
    "itemId": "I0001",
    "claimedOn": "2026-08-09",
    "decision": "Rejected"
  }
}
~~~


## A two-claim example

Tag **I0019** was logged at Hauz Khas on 2026-09-26. The desk rejected C0016 on 2026-10-01 and approved C0017 on 2026-10-03. Filtering for rejected claims alone would put this returned item back on the open list.
