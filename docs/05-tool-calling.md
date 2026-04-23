# Tool calling

## Idea principal

El modelo puede pedir una herramienta cuando necesita datos o capacidades fuera de su contexto inmediato.

## Flujo correcto

```text
modelo -> solicita tool -> runtime valida -> sistema ejecuta -> resultado vuelve al flujo
```

## Qué no debe pasar

- que el modelo “simule” una tool
- que el backend ejecute sin validar
- que una tool sensible se dispare con argumentos incompletos

## Tipos de tools

### Read-only
Más seguras.

Ejemplos:
- consultar estado de transacción
- consultar flags de riesgo

### Draft / preparatorias
Todavía seguras si están bien diseñadas.

Ejemplos:
- crear borrador de disputa
- preparar resumen para backoffice

### Acciones sensibles
Mucho más delicadas.

Ejemplos:
- bloquear tarjeta
- liberar fondos
- modificar scoring
- ejecutar reversos

## Recomendación para Semana 2

Trabajar casi todo con:
- read-only
- draft

## Contrato de una tool buena

- nombre claro
- descripción precisa
- input schema formal
- output predecible
- política definida
- límites claros

## Las 3 tools del repo

1. `get_transaction_status`
2. `get_customer_risk_flags`
3. `create_dispute_draft`

## Política útil

Preferí siempre:
1. consultar
2. validar
3. recién después preparar acción
