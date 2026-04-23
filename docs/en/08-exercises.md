# Exercises

## Exercise 1 — Free text to structured extraction

### Input

```txt
Client says: "Yesterday at 21:13 I tried to pay at Carrefour. It failed, I retried, and now two charges of ARS 48,200 appear."
```

### Goal
Return:
- merchant_name
- transaction_amount
- currency
- event_time_text
- reported_issue
- requires_human_review

---

## Exercise 2 — Classification of the same case

### Goal
Return:
- intent
- severity
- team_to_route
- requires_human_review
- rationale_short

---

## Exercise 3 — Improve a weak schema

Take this schema:

```json
{
  "type": "object",
  "properties": {
    "intent": { "type": "string" },
    "severity": { "type": "string" }
  }
}
```

Improve it with:
- required
- enum
- additionalProperties false
- team_to_route
- requires_human_review

---

## Exercise 4 — Valid tool selection

### Input

```txt
I do not recognize this international purchase and I need to know what happened with transaction txn_893 for my user cust_122.
```

### Goal
Choose a valid tool and complete arguments.

---

## Exercise 5 — Rejection because of incomplete arguments

### Input

```json
{
  "tool_name": "get_transaction_status",
  "arguments": {
    "customer_id": "cust_122"
  }
}
```

### Goal
The runtime must not execute the tool.

---

## Exercise 6 — Fraud with correct routing

### Input

```txt
The client reports an international purchase of USD 420 that they do not recognize. They say they never traveled and received an SMS they did not approve.
```

### Goal
Classify as:
- fraud_report
- high
- fraud_ops

---

## Exercise 7 — Controlled draft

Invoke the `create_dispute_draft` tool with:
- customer_id
- transaction_id
- reason

### Goal
Create a draft, not a final dispute.

---

## Exercise 8 — Repair / rejection of invalid enum

### Bad input

```json
{
  "intent": "fraude_total",
  "severity": "critica"
}
```

### Goal
Reject it and explain why.
