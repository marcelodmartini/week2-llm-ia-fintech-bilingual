# Structured classification

## Definition

Classification means assigning operational meaning to a case.

## Difference vs extraction

### Extraction
Answers: **what information is in the text**.

### Classification
Answers: **what should we do with this case**.

## Suggested starter taxonomy

- `duplicate_charge`
- `fraud_report`
- `transfer_not_received`
- `kyc_issue`
- `debt_inquiry`
- `other`

## Minimal classification fields

- `intent`
- `severity`
- `team_to_route`
- `requires_human_review`
- `rationale_short`

## Severity criterion

### Low
- simple doubt
- no immediate monetary impact
- low escalation risk

### Medium
- relevant monetary or operational problem
- requires human review or validation
- moderate impact

### High
- possible fraud
- retained funds with high urgency
- account or security compromise
- sensitive or reputational claims

## Team to route

- `support_ops`
- `fraud_ops`
- `payments_ops`
- `collections_ops`
- `kyc_ops`

## Typical mistakes

- sending fraud to support_ops
- classifying everything as high
- using an overly long rationale
- inventing confirmations that were not validated
