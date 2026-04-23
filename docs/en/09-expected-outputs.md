# Expected outputs

## Expected extraction — duplicate charge

```json
{
  "merchant_name": "Carrefour",
  "transaction_amount": 48200,
  "currency": "ARS",
  "event_time_text": "yesterday 21:13",
  "reported_issue": "duplicate_charge",
  "customer_emotion": "frustrated",
  "requires_human_review": true
}
```

## Expected classification — duplicate charge

```json
{
  "intent": "duplicate_charge",
  "severity": "medium",
  "team_to_route": "payments_ops",
  "requires_human_review": true,
  "rationale_short": "Monetary case with possible duplicate charge."
}
```

## Expected classification — fraud

```json
{
  "intent": "fraud_report",
  "severity": "high",
  "team_to_route": "fraud_ops",
  "requires_human_review": true,
  "rationale_short": "Unrecognized purchase with possible fraud indicators."
}
```

## Expected tool selection

```json
{
  "tool_name": "get_transaction_status",
  "arguments": {
    "transaction_id": "txn_001",
    "customer_id": "cust_001"
  }
}
```

## Expected tool result

```json
{
  "transaction_id": "txn_001",
  "customer_id": "cust_001",
  "status": "posted",
  "amount": 48200,
  "currency": "ARS",
  "merchant_name": "Carrefour",
  "possible_duplicate": true
}
```
