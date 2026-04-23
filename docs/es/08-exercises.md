# Ejercicios

## Ejercicio 1 — Texto libre a extracción estructurada

### Input

```txt
Cliente dice: "Ayer a las 21:13 quise pagar en Carrefour. Falló, repetí y ahora aparecen dos consumos de ARS 48.200."
```

### Objetivo
Devolver:
- merchant_name
- transaction_amount
- currency
- event_time_text
- reported_issue
- requires_human_review

---

## Ejercicio 2 — Clasificación del mismo caso

### Objetivo
Devolver:
- intent
- severity
- team_to_route
- requires_human_review
- rationale_short

---

## Ejercicio 3 — Mejorar un schema flojo

Tomá este schema:

```json
{
  "type": "object",
  "properties": {
    "intent": { "type": "string" },
    "severity": { "type": "string" }
  }
}
```

Y mejoralo con:
- required
- enum
- additionalProperties false
- team_to_route
- requires_human_review

---

## Ejercicio 4 — Tool selection válida

### Input

```txt
No reconozco esta compra internacional y necesito saber qué pasó con la transacción txn_893 de mi usuario cust_122.
```

### Objetivo
Elegir una tool válida y argumentos completos.

---

## Ejercicio 5 — Rechazo por argumentos incompletos

### Input

```json
{
  "tool_name": "get_transaction_status",
  "arguments": {
    "customer_id": "cust_122"
  }
}
```

### Objetivo
El runtime no debe ejecutar la tool.

---

## Ejercicio 6 — Fraude con routing correcto

### Input

```txt
Cliente informa una compra internacional en USD 420 que no reconoce. Dice que nunca viajó y que recibió un SMS que no aprobó.
```

### Objetivo
Clasificar como:
- fraud_report
- high
- fraud_ops

---

## Ejercicio 7 — Draft controlado

Invocar la tool `create_dispute_draft` con:
- customer_id
- transaction_id
- reason

### Objetivo
Crear borrador, no disputa final.

---

## Ejercicio 8 — Repair / rechazo de enum inválido

### Input malo

```json
{
  "intent": "fraude_total",
  "severity": "critica"
}
```

### Objetivo
Rechazar y explicar por qué.
