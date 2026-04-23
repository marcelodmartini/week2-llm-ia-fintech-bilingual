# JSON Schema en profundidad

## Qué es

JSON Schema es un estándar para describir cómo debe verse un objeto JSON.

## Para qué sirve en IA

Sirve como contrato entre el modelo y tu software.

## Componentes básicos

### `type`
Define el tipo del nodo.

- string
- number
- integer
- boolean
- object
- array

### `properties`
Define los campos del objeto.

### `required`
Define qué campos son obligatorios.

### `enum`
Acota valores posibles. Muy útil para:

- severidad
- intent
- team_to_route
- moneda

### `additionalProperties`
Si es `false`, rechazás campos extra.

## Ejemplo recomendado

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

## Malas prácticas

### Schema demasiado abierto

```json
{
  "type": "object",
  "properties": {
    "intent": { "type": "string" }
  }
}
```

Problemas:
- faltan campos obligatorios
- no hay enums
- acepta cualquier cosa
- es difícil automatizarlo con seguridad

## Reglas prácticas para fintech

1. Empezá chico
2. Usá enums cuando el set es conocido
3. Prohibí campos extra cuando importa control
4. No mezcles responsabilidades distintas en el mismo schema
5. Preferí ausencia antes que invento

## JSON Schema vs Zod

### JSON Schema
Lo usás como contrato conceptual y, según proveedor, también como contrato del modelo.

### Zod
Lo usás app-side para validación robusta en TypeScript.

## Patrón recomendado

- JSON Schema: contrato de interacción con el modelo
- Zod: validación fuerte en runtime del backend
