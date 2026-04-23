# JSON Schema in depth

## What it is

JSON Schema is a standard for describing what a JSON object should look like.

## Why it matters in AI

It acts as a contract between the model and your software.

## Basic components

### `type`
Defines the node type.

- string
- number
- integer
- boolean
- object
- array

### `properties`
Defines the object fields.

### `required`
Defines mandatory fields.

### `enum`
Constrains allowed values. Very useful for:

- severity
- intent
- team_to_route
- currency

### `additionalProperties`
If set to `false`, extra fields are rejected.

## Recommended example

```json
{
  "type": "object",
  "additionalProperties": false,
  "properties": {
    "intent": {
      "type": "string",
      "enum": ["duplicate_charge", "fraud_report", "other"]
    },
    "severity": {
      "type": "string",
      "enum": ["low", "medium", "high"]
    },
    "requires_human_review": {
      "type": "boolean"
    }
  },
  "required": ["intent", "severity", "requires_human_review"]
}
```

## Bad practices

### Schema that is too open

```json
{
  "type": "object",
  "properties": {
    "intent": { "type": "string" }
  }
}
```

Problems:
- mandatory fields are missing
- there are no enums
- it accepts anything
- it is hard to automate safely

## Practical rules for fintech

1. Start small
2. Use enums when the set is known
3. Forbid extra fields when control matters
4. Do not mix unrelated responsibilities in one schema
5. Prefer absence over invention

## JSON Schema vs Zod

### JSON Schema
Use it as the conceptual contract and, depending on the provider, also as the model contract.

### Zod
Use it app-side for strong runtime validation in TypeScript.

## Recommended pattern

- JSON Schema: interaction contract with the model
- Zod: strong validation in backend runtime
