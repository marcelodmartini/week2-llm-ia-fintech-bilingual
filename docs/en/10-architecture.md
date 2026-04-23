# Detailed architecture

## Logical view

```mermaid
flowchart TD
    A[User input] --> B[Extractor]
    A --> C[Classifier]
    A --> D[Tool selector]
    B --> E[Schema validation]
    C --> F[Schema validation]
    D --> G[Arguments validation]
    G --> H[Tool dispatcher]
    H --> I[Tool result]
    E --> J[Pipeline output]
    F --> J
    I --> J
```

## Operational view

```text
Case input
    |
    +--> extraction -> validation
    |
    +--> classification -> validation
    |
    +--> tool selection -> argument validation -> execution -> result
    |
    +--> output consolidation
```

## Responsibilities by component

### LLMGateway
Provider abstraction.

### Extractor
Requests and validates extraction.

### Classifier
Requests and validates classification.

### ToolChooser
Requests tool selection.

### ToolDispatcher
Executes real handlers.

### Policy
Controls what is allowed to execute.

## Design principles

- clear contracts
- early validation
- read-only first
- fail closed
- separation between AI and side effects

## Note about providers

For learning purposes, the pipeline runs with `FakeLLMGateway`.
The OpenAI adapter is implemented with `fetch` over the Responses API.
The Bedrock adapter is left as a productizable placeholder to complete with the AWS SDK, because in production you will usually also want authentication, observability, timeouts, and internal guardrails.
