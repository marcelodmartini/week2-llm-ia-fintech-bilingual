# Extracción estructurada

## Definición

Extraer significa leer texto libre y convertirlo en campos útiles.

## En fintech, qué conviene extraer primero

- comercio
- monto
- moneda
- tiempo textual
- tipo de problema reportado
- emoción del cliente
- necesidad de revisión humana

## Ejemplo real

Texto:

> “No sé si fue fraude o si el comercio me cobró dos veces. Ayer a las 21:13 pasó en Carrefour por ARS 48.200.”

Posible extracción:

```json
{
  "merchant_name": "Carrefour",
  "transaction_amount": 48200,
  "currency": "ARS",
  "event_time_text": "ayer 21:13",
  "reported_issue": "duplicate_charge",
  "customer_emotion": "anxious",
  "requires_human_review": true
}
```

## Qué NO hacer

- inventar transaction_id
- inventar customer_id
- inferir moneda sin base
- transformar sospecha en confirmación

## Diseño de prompt recomendado

- pedir solo JSON
- decir explícitamente que no invente
- instruir a omitir campos ausentes
- forzar un problema principal

## Criterio para `requires_human_review`

Generalmente `true` si el caso implica:

- dinero
- incertidumbre operativa
- posible fraude
- reclamo
- deuda
- bloqueo o impacto fuerte al cliente
