# Bedrock reference

Este documento deja una referencia de cómo pensar la integración real con Amazon Bedrock para esta semana.

## API recomendada

Para conversaciones y tool use, la API más cómoda es **Converse / ConverseStream**.

## Qué vas a mapear desde este repo

- `generateStructured()`
- `chooseTool()`
- tool catalog -> `toolConfig.tools`
- argumentos -> `toolUse.input`

## Patrón general

1. mandar mensaje + system
2. incluir `toolConfig` si querés tool use
3. si la respuesta corta con `tool_use`, extraer solicitud
4. ejecutar tool en tu sistema
5. devolver `toolResult`
6. continuar conversación si hace falta

## Por qué el repo no trae AWS SDK operativo por defecto

Porque en la práctica Bedrock suele requerir además:
- permisos IAM correctos
- elección específica de modelo
- guardrails
- timeouts y quotas
- trazabilidad corporativa

Entonces, para enseñanza, se deja el contrato limpio y el pipeline completo, pero el adaptador queda como placeholder productizable.
