# Fundamentos teóricos

## 1. Structured output

Un structured output es una salida del modelo diseñada para ajustarse a una estructura formal. Normalmente es JSON o un objeto con campos conocidos.

### Por qué importa

Porque el software no opera bien sobre texto ambiguo, pero sí sobre estructuras validadas.

### Ventajas

- parseo más robusto
- menor ambigüedad
- mejor integración con backend
- mejor automatización
- trazabilidad más clara

### Límite importante

Structured output **no garantiza verdad**. Garantiza forma. La semántica sigue necesitando:

- buenos prompts
- buen contexto
- validación app-side
- reglas de negocio

---

## 2. Extracción estructurada

La extracción estructurada toma texto libre y lo convierte en campos.

### Ejemplo

Texto:

> “Ayer a las 21:13 intenté pagar en Carrefour, falló, repetí y ahora veo dos consumos de ARS 48.200.”

Salida:

```json
{
  "merchant_name": "Carrefour",
  "transaction_amount": 48200,
  "currency": "ARS",
  "event_time_text": "ayer 21:13",
  "reported_issue": "duplicate_charge",
  "requires_human_review": true
}
```

---

## 3. Clasificación estructurada

La clasificación no busca “qué campos hay”, sino “qué significa operativamente este caso”.

### Ejemplo

```json
{
  "intent": "duplicate_charge",
  "severity": "medium",
  "team_to_route": "payments_ops",
  "requires_human_review": true,
  "rationale_short": "Caso monetario con posible duplicidad."
}
```

---

## 4. Tool calling

Tool calling significa permitir que el modelo pida usar una herramienta.

### Patrón correcto

1. el modelo sugiere una tool
2. el runtime valida los argumentos
3. el sistema ejecuta la tool real
4. el flujo decide qué hacer con el resultado

### Patrón incorrecto

- el modelo “imagina” que ejecutó algo
- el sistema ejecuta sin validar
- una tool sensible corre con datos incompletos

---

## 5. Validation first

La validación es obligatoria en tres lugares:

1. output del modelo
2. argumentos de tools
3. outputs de tools

### Regla de oro

Nada entra a una capa posterior si no pasó la capa anterior.

---

## 6. Fintech mindset

En fintech la IA debe ser útil, pero también:

- acotada
- auditable
- segura
- explícita con incertidumbre
- limitada por políticas

### Primeras tareas ideales

- resumir tickets
- clasificar casos
- extraer campos
- sugerir routing
- preparar drafts

### Tareas que todavía no conviene automatizar a ciegas

- bloquear tarjetas
- revertir fondos
- aprobar operaciones
- alterar scoring
- cambiar estados regulatorios
