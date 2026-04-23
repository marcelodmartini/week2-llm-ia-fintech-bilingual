# Structured extraction

## Definition

Extraction means reading free text and converting it into useful fields.

## In fintech, what is worth extracting first

- merchant
- amount
- currency
- textual time
- reported issue type
- customer emotion
- need for human review

## Real example

Text:

> "I don't know whether it was fraud or whether the merchant charged me twice. It happened yesterday at 21:13 in Carrefour for ARS 48,200."

Possible extraction:

```json
{
  "merchant_name": "Carrefour",
  "transaction_amount": 48200,
  "currency": "ARS",
  "event_time_text": "yesterday 21:13",
  "reported_issue": "duplicate_charge",
  "customer_emotion": "anxious",
  "requires_human_review": true
}
```

## What NOT to do

- invent a transaction_id
- invent a customer_id
- infer currency without evidence
- turn suspicion into confirmation

## Recommended prompt design

- ask for JSON only
- explicitly say not to invent
- instruct the model to omit missing fields
- force a primary issue

## Criterion for `requires_human_review`

Usually `true` if the case involves:

- money
- operational uncertainty
- possible fraud
- a claim
- debt
- blocking or strong customer impact
