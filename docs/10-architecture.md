# Arquitectura detallada

## Vista lógica

```mermaid
flowchart TD
    A[Input del usuario] --> B[Extractor]
    A --> C[Clasificador]
    A --> D[Selector de tool]
    B --> E[Schema validation]
    C --> F[Schema validation]
    D --> G[Args validation]
    G --> H[Tool dispatcher]
    H --> I[Tool result]
    E --> J[Pipeline output]
    F --> J
    I --> J
```

## Vista operacional

```text
Input de caso
    |
    +--> extracción -> validación
    |
    +--> clasificación -> validación
    |
    +--> selección de tool -> validación de argumentos -> ejecución -> resultado
    |
    +--> consolidación de salida
```

## Responsabilidades por componente

### LLMGateway
Abstracción del proveedor.

### Extractor
Pide y valida extracción.

### Classifier
Pide y valida clasificación.

### ToolChooser
Pide selección de herramienta.

### ToolDispatcher
Ejecuta handlers reales.

### Policy
Controla qué está permitido ejecutar.

## Principios de diseño

- contratos claros
- validación temprana
- read-only primero
- fallar cerrado
- separación entre IA y side effects


## Nota sobre proveedores

Para aprendizaje, el pipeline corre con `FakeLLMGateway`.
El adaptador OpenAI está implementado con `fetch` sobre Responses API.
El adaptador Bedrock se deja como placeholder productizable para completar con AWS SDK, porque en producción normalmente también vas a querer agregar autenticación, observabilidad, timeouts y guardrails internos.
