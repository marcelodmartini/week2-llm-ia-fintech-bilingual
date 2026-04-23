# Tool calling

## Core idea

The model can ask for a tool when it needs data or capabilities outside its immediate context.

## Correct flow

```text
model -> requests tool -> runtime validates -> system executes -> result returns to the flow
```

## What should not happen

- the model “simulates” a tool
- the backend executes without validation
- a sensitive tool is triggered with incomplete arguments

## Types of tools

### Read-only
Safer.

Examples:
- check transaction status
- check risk flags

### Draft / preparatory
Still safe if designed well.

Examples:
- create dispute draft
- prepare summary for back office

### Sensitive actions
Much more delicate.

Examples:
- block card
- release funds
- modify scoring
- execute reversals

## Recommendation for Week 2

Work almost entirely with:
- read-only
- draft

## Contract of a good tool

- clear name
- precise description
- formal input schema
- predictable output
- defined policy
- clear limits

## The 3 tools in this repo

1. `get_transaction_status`
2. `get_customer_risk_flags`
3. `create_dispute_draft`

## Useful policy

Always prefer:
1. query
2. validate
3. only then prepare an action
