# Fintech practice cases

## Case 1 — Duplicate charge

Text:

> “Yesterday at 21:13 I tried to pay at Carrefour, it failed once, I retried, and now I see two charges for ARS 48,200.”

### What to practice
- extraction
- classification
- transaction lookup

---

## Case 2 — Possible international fraud

Text:

> “I do not recognize an international purchase of USD 420. I never traveled. I received a validation SMS that I did not approve.”

### What to practice
- high severity
- fraud ops routing
- risk flags

---

## Case 3 — Transfer not received

Text:

> “I transferred money 40 minutes ago and the recipient still does not see it credited.”

### What to practice
- payments
- operational incidents
- medium priority

---

## Case 4 — KYC

Text:

> “I uploaded my documents three times and my account is still pending validation.”

### What to practice
- classification
- routing to `kyc_ops`

---

## Case 5 — Debt / collections

Text:

> “I have an overdue debt from 18 days ago and I need to know whether I was already escalated or whether there is a payment plan.”

### What to practice
- respectful tone
- `collections_ops`
- do not invent refinancing options
