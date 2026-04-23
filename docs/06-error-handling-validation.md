# Errores, retries y validación

## Validación obligatoria

### Capa 1
Validar output del modelo.

### Capa 2
Validar argumentos de tools.

### Capa 3
Validar output de tools si se van a consumir automáticamente.

---

## Errores típicos

### 1. JSON inválido
El modelo mezcla texto y JSON.

**Tratamiento:** retry controlado o rechazo.

### 2. Schema mismatch
Falta un campo requerido o un enum no coincide.

**Tratamiento:** rechazo, log, retry limitado.

### 3. Tool call incompleto
Falta `transaction_id` o `customer_id`.

**Tratamiento:** no ejecutar.

### 4. Clasificación correcta en forma, mala en semántica
Ejemplo: `fraud_report` enviado a `support_ops`.

**Tratamiento:** validación cruzada o reglas de negocio.

---

## Retry strategy mínima

### Reintentar sí
- timeout
- JSON roto
- error transitorio

### No reintentar automáticamente
- actions con side effects
- acciones sensibles
- operaciones no idempotentes

---

## Idempotencia

Si una tool crea algo, idealmente debe aceptar:
- `request_id`
- `idempotency_key`
- o deduplicación propia

En este repo la tool de disputa es un draft, justamente para mantener bajo el riesgo.

---

## Principio de seguridad

> Fail closed.

Si no estás seguro, no ejecutás.
