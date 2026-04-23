# Errors, retries, and validation

## Mandatory validation

### Layer 1
Validate model output.

### Layer 2
Validate tool arguments.

### Layer 3
Validate tool outputs if they are going to be consumed automatically.

---

## Typical errors

### 1. Invalid JSON
The model mixes text and JSON.

**Handling:** controlled retry or rejection.

### 2. Schema mismatch
A required field is missing or an enum value does not match.

**Handling:** rejection, logging, limited retry.

### 3. Incomplete tool call
`transaction_id` or `customer_id` is missing.

**Handling:** do not execute.

### 4. Classification that is formally valid but semantically wrong
Example: `fraud_report` routed to `support_ops`.

**Handling:** cross-validation or business rules.

---

## Minimal retry strategy

### Retry when
- timeout
- broken JSON
- transient error

### Do not retry automatically when
- the flow has side effects
- the action is sensitive
- the operation is not idempotent

---

## Idempotency

If a tool creates something, ideally it should accept:
- `request_id`
- `idempotency_key`
- or have its own deduplication

In this repository the dispute tool creates a draft precisely to keep risk low.

---

## Security principle

> Fail closed.

If you are not sure, do not execute.
