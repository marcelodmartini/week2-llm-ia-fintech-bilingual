# Bedrock reference

This document provides a reference for how to think about a real integration with Amazon Bedrock for this week.

## Recommended API

For conversations and tool use, the most convenient API is **Converse / ConverseStream**.

## What you will map from this repository

- `generateStructured()`
- `chooseTool()`
- tool catalog -> `toolConfig.tools`
- arguments -> `toolUse.input`

## General pattern

1. send message + system
2. include `toolConfig` if you want tool use
3. if the response stops with `tool_use`, extract the request
4. execute the tool in your system
5. return `toolResult`
6. continue the conversation if needed

## Why the repository does not include a working AWS SDK adapter by default

Because in practice Bedrock usually also requires:
- correct IAM permissions
- a specific model choice
- guardrails
- timeouts and quotas
- enterprise traceability

So, for teaching, the clean contract and the full pipeline are included, while the adapter remains a productizable placeholder.
