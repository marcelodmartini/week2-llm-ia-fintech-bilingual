# Semana 2 — visión completa

## Objetivo

La Semana 2 trata de pasar de un modelo que responde con texto a un modelo que produce resultados consumibles por software.

Eso significa trabajar con:

- **structured outputs**
- **JSON Schema**
- **tool calling**
- **validación**
- **manejo de errores**

## Traducción práctica

### Antes

```txt
"Parece un cargo duplicado y habría que revisarlo"
```

### Después

```json
{
  "intent": "duplicate_charge",
  "severity": "medium",
  "team_to_route": "payments_ops",
  "requires_human_review": true
}
```

## Qué cambia mentalmente

El modelo deja de ser “alguien que habla” y pasa a ser “una pieza dentro del sistema”.

## Qué vas a construir

Un **Tool Runtime v1** que incluye:

- extractor estructurado
- clasificador estructurado
- selector de tool
- dispatcher
- 3 tools fintech
- validadores
- pipeline integrado

## Resultado profesional

Cuando dominás esta semana ya podés diseñar componentes de IA que:

- clasifican tickets
- extraen entidades
- seleccionan capacidades externas
- preparan workflows
- dejan contratos claros entre IA y backend
