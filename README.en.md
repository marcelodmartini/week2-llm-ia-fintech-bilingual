# Week 2 — Tool Runtime v1 for Fintech

## Structured Outputs + JSON Schema + Tool Calling

This repository implements **Week 2** of the modern AI study plan: **structured outputs / JSON Schema / tool calling**, with a focus on moving from free text to **software-consumable AI**.

The central idea is simple and powerful:

> the model stops being only a text generator and becomes a component that produces data under contract and requests tools under runtime control.

---

## What this repository contains

### Full theory
- foundations of structured outputs
- JSON Schema explained in depth
- structured extraction vs structured classification
- well-designed tool calling
- validation, retries, errors, and policies
- fintech-specific design

### Full practice
- structured extractor
- structured classifier
- tool selector
- dispatcher with 3 fintech tools
- validation with Zod
- end-to-end integrated pipeline
- simple local HTTP API for testing
- basic tests

### Portfolio / GitHub format
- main README
- `docs/` folder with theory and exercises
- Mermaid and ASCII diagrams
- `.github/workflows/ci.yml`
- examples of expected inputs and outputs
- TypeScript code ready to extend
- local execution without external dependencies using `node --experimental-strip-types`

---

## Teaching goal of the week

Week 1 taught you how to build a runtime that talks to models.  
Week 2 teaches you how to make that runtime produce results that are:

- **parsable**,
- **validatable**,
- **backend-consumable**,
- and **safe for operational flows**.

In fintech this matters because systems do not operate on “nice-looking text,” but on:

- intents,
- categories,
- severities,
- flags,
- amounts,
- routing,
- tool arguments,
- and downstream decisions.

---

## Expected outcome

By the end of this repo you should be able to build a **Tool Runtime v1** with:

- a structured extractor,
- a structured classifier,
- 3 real tools with clear contracts,
- input and output validation,
- basic error handling,
- and a first architecture ready to integrate with larger workflows.

---

## General architecture

```text
User / Case / API
        |
        v
 Prompt + Context Builder
        |
        v
      Model
   /      |        /       |        v        v        v
Extraction  Classification  Tool Selection
  |          |              |
  v          v              v
Validator  Validator     Argument Validator
  |          |              |
  +----------+--------------+
                 |
                 v
           Tool Dispatcher
                 |
                 v
            Tool Result
                 |
                 v
     Routing / Draft / Next Step
```

### Mermaid version

```mermaid
flowchart LR
    A[Customer message] --> B[Prompt + Context Builder]
    B --> C[Model]
    C --> D[Structured Extraction]
    C --> E[Structured Classification]
    C --> F[Tool Selection]
    D --> G[Schema Validation]
    E --> H[Schema Validation]
    F --> I[Tool Args Validation]
    I --> J[Tool Dispatcher]
    J --> K[Tool Result]
    K --> L[Next Step / Draft / Routing]
```

---

## Repository structure

```text
week2-tool-runtime-fintech/
├─ README.md
├─ package.json
├─ tsconfig.json
├─ .env.example
├─ .gitignore
├─ .github/
│  └─ workflows/
│     └─ ci.yml
├─ docs/
│  ├─ 00-week-overview.md
│  ├─ 01-theory-foundations.md
│  ├─ 02-json-schema-deep-dive.md
│  ├─ 03-structured-extraction.md
│  ├─ 04-structured-classification.md
│  ├─ 05-tool-calling.md
│  ├─ 06-error-handling-validation.md
│  ├─ 07-fintech-cases.md
│  ├─ 08-exercises.md
│  ├─ 09-expected-outputs.md
│  ├─ 10-architecture.md
│  └─ 11-glossary.md
├─ src/
│  ├─ config.ts
│  ├─ types.ts
│  ├─ main.ts
│  ├─ http/
│  │  └─ server.ts
│  ├─ cases/
│  │  └─ sampleCases.ts
│  ├─ prompts/
│  │  ├─ extractionPrompt.ts
│  │  ├─ classificationPrompt.ts
│  │  └─ toolSelectionPrompt.ts
│  ├─ schemas/
│  │  ├─ extractionSchema.ts
│  │  ├─ classificationSchema.ts
│  │  └─ toolSchemas.ts
│  ├─ validators/
│  │  └─ schemaValidator.ts
│  ├─ runtime/
│  │  ├─ llmGateway.ts
│  │  ├─ fakeGateway.ts
│  │  ├─ openaiResponsesGateway.ts
│  │  ├─ bedrockConverseGateway.ts
│  │  ├─ extractor.ts
│  │  ├─ classifier.ts
│  │  ├─ toolChooser.ts
│  │  └─ casePipeline.ts
│  ├─ tools/
│  │  ├─ catalog.ts
│  │  ├─ handlers.ts
│  │  ├─ dispatcher.ts
│  │  └─ policy.ts
│  └─ utils/
│     ├─ logger.ts
│     ├─ retry.ts
│     └─ ids.ts
└─ tests/
   ├─ extraction.test.ts
   ├─ classification.test.ts
   └─ pipeline.test.ts
```

---

## Quickstart

### 1. Install dependencies

```bash
npm install
```

### 2. Run local demo with the fake gateway

```bash
npm run dev
```

### 3. Start local HTTP API

```bash
npm run dev:server
```

### 4. Run tests

```bash
npm test
```

---

## Default mode

The repository runs **out of the box** using `FakeLLMGateway`, with no external credentials.

That lets you:
- study the architecture,
- run the full pipeline,
- validate schemas,
- and understand the flow without depending on a real provider.

---

## Optional real integrations

The repository includes:

- a **runnable OpenAI Responses API adapter** using `fetch`
- a **productizable placeholder adapter for Bedrock** ready to complete with the AWS SDK or your company internal layer
- **documentation and contracts** so the jump to a real provider stays clean

The default mode remains `fake`, because it is the most didactic and the only one that runs without credentials.

---

## Scripts

```bash
npm run dev           # CLI demo with sample cases
npm run dev:server    # local HTTP API
npm run test          # basic tests
npm run typecheck     # type checking
```
