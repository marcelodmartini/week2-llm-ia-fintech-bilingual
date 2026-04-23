# Clasificación estructurada

## Definición

Clasificar es asignar significado operativo a un caso.

## Diferencia con extracción

### Extracción
Responde: **qué información hay en el texto**.

### Clasificación
Responde: **qué debemos hacer con este caso**.

## Taxonomía sugerida para arrancar

- `duplicate_charge`
- `fraud_report`
- `transfer_not_received`
- `kyc_issue`
- `debt_inquiry`
- `other`

## Campos mínimos de clasificación

- `intent`
- `severity`
- `team_to_route`
- `requires_human_review`
- `rationale_short`

## Criterio de severidad

### Low
- duda simple
- sin impacto monetario inmediato
- bajo riesgo de escalamiento

### Medium
- problema monetario o operativo relevante
- requiere revisión humana o validación
- impacto moderado

### High
- posible fraude
- fondos retenidos con urgencia alta
- compromiso de cuenta o seguridad
- reclamos sensibles o reputacionales

## Team to route

- `support_ops`
- `fraud_ops`
- `payments_ops`
- `collections_ops`
- `kyc_ops`

## Errores típicos

- mandar fraude a support_ops
- clasificar todo como high
- usar rationale demasiado largo
- inventar confirmaciones no validadas
