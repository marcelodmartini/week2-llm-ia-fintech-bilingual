# Week 2 — Full overview

## Objective

Week 2 is about moving from a model that answers with text to a model that produces software-consumable results.

That means working with:

- **structured outputs**
- **JSON Schema**
- **tool calling**
- **validation**
- **error handling**

## Practical translation

### Before

```txt
"It looks like a duplicate charge and it should probably be reviewed"
```

### After

```json
{
  "intent": "duplicate_charge",
  "severity": "medium",
  "team_to_route": "payments_ops",
  "requires_human_review": true
}
```

## The mental shift

The model stops being “someone who talks” and becomes “a component inside the system.”

## What you are going to build

A **Tool Runtime v1** that includes:

- structured extractor
- structured classifier
- tool selector
- dispatcher
- 3 fintech tools
- validators
- integrated pipeline

## Professional result

Once you master this week, you can design AI components that:

- classify tickets,
- extract entities,
- select external capabilities,
- prepare workflows,
- and leave clear contracts between AI and backend.
