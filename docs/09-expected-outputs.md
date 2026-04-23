# Outputs esperados

## Extracción esperada — cargo duplicado

```json
{
  "merchant_name": "Carrefour",
  "transaction_amount": 48200,
  "currency": "ARS",
  "event_time_text": "ayer 21:13",
  "reported_issue": "duplicate_charge",
  "customer_emotion": "frustrated",
  "requires_human_review": true
}
```

## Clasificación esperada — cargo duplicado

```json
{
  "intent": "duplicate_charge",
  "severity": "medium",
  "team_to_route": "payments_ops",
  "requires_human_review": true,
  "rationale_short": "Caso monetario con posible duplicidad de consumo."
}
```

## Clasificación esperada — fraude

```json
{
  "intent": "fraud_report",
  "severity": "high",
  "team_to_route": "fraud_ops",
  "requires_human_review": true,
  "rationale_short": "Consumo no reconocido con señales de posible fraude."
}
```

## Tool selection esperada

```json
{
  "tool_name": "get_transaction_status",
  "arguments": {
    "transaction_id": "txn_001",
    "customer_id": "cust_001"
  }
}
```

## Tool result esperado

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
