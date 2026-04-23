# Theoretical foundations

## 1. Structured output

A structured output is a model response designed to fit a formal structure. It is usually JSON or an object with known fields.

### Why it matters

Because software does not operate well on ambiguous text, but it does operate well on validated structures.

### Advantages

- more robust parsing
- lower ambiguity
- better backend integration
- better automation
- clearer traceability

### Important limitation

Structured output **does not guarantee truth**. It guarantees form. Semantics still require:

- good prompts
- good context
- app-side validation
- business rules

---

## 2. Structured extraction

Structured extraction takes free text and turns it into fields.

### Example

Text:

> "Yesterday at 21:13 I tried to pay at Carrefour, it failed, I retried, and now I see two ARS 48,200 charges."

Output:

```json
{
  "merchant_name": "Carrefour",
  "transaction_amount": 48200,
  "currency": "ARS",
  "event_time_text": "yesterday 21:13",
  "reported_issue": "duplicate_charge",
  "requires_human_review": true
}
```

---

## 3. Structured classification

Classification does not ask “which fields are in the text,” but rather “what does this case mean operationally?”

### Example

```json
{
  "intent": "duplicate_charge",
  "severity": "medium",
  "team_to_route": "payments_ops",
  "requires_human_review": true,
  "rationale_short": "Monetary case with possible duplication."
}
```

---

## 4. Tool calling

Tool calling means allowing the model to ask for a tool.

### Correct pattern

1. the model suggests a tool
2. the runtime validates the arguments
3. the system executes the real tool
4. the flow decides what to do with the result

### Incorrect pattern

- the model “imagines” it executed something
- the system executes without validation
- a sensitive tool runs with incomplete data

---

## 5. Validation first

Validation is mandatory in three places:

1. model output
2. tool arguments
3. tool outputs

### Golden rule

Nothing enters a later layer unless it passed the previous one.

---

## 6. Fintech mindset

In fintech, AI must be useful, but also:

- bounded,
- auditable,
- safe,
- explicit about uncertainty,
- and limited by policy.

### Ideal first tasks

- summarize tickets
- classify cases
- extract fields
- suggest routing
- prepare drafts

### Tasks that still should not be automated blindly

- blocking cards
- reversing funds
- approving operations
- altering scoring
- changing regulatory states
