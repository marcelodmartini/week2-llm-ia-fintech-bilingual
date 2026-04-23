# Semana 2 — Tool Runtime v1 para Fintech

## Structured Outputs + JSON Schema + Tool Calling

Este repo implementa la **Semana 2** del plan de estudio de IA moderna: **Structured outputs / JSON Schema / tool calling**, con foco en pasar de texto libre a **IA usable por software**.

La idea central es simple y muy poderosa:

> el modelo deja de ser solo un generador de texto y pasa a ser un componente que produce datos bajo contrato y solicita herramientas bajo control del runtime.

---

## Qué contiene este repo

### Teoría completa
- fundamentos de structured outputs
- JSON Schema explicado en profundidad
- extracción estructurada vs clasificación estructurada
- tool calling bien diseñado
- validación, retries, errores y policies
- diseño específico para casos fintech

### Práctica completa
- extractor estructurado
- clasificador estructurado
- selector de tools
- dispatcher con 3 tools fintech
- validación con Zod
- pipeline integrador punta a punta
- API HTTP simple para pruebas locales
- tests básicos

### Formato portfolio / GitHub
- README principal
- carpeta `docs/` con teoría y ejercicios
- diagramas Mermaid y ASCII
- `.github/workflows/ci.yml`
- ejemplos de inputs y outputs esperados
- código TypeScript listo para extender
- ejecución local sin dependencias externas usando `node --experimental-strip-types`

---

## Objetivo pedagógico de la semana

La semana 1 te enseñó a construir un runtime que habla con modelos.
La semana 2 te enseña a lograr que ese runtime produzca resultados:

- **parseables**,
- **validables**,
- **consumibles por backend**,
- y **seguros para flujos operativos**.

En fintech esto es fundamental, porque los sistemas no operan sobre “texto lindo”, sino sobre:

- intents,
- categorías,
- severidades,
- flags,
- montos,
- routing,
- argumentos de tools,
- y decisiones posteriores.

---

## Resultado esperado

Al terminar este repo deberías poder construir un **Tool Runtime v1** con:

- un extractor estructurado,
- un clasificador estructurado,
- 3 tools reales con contratos claros,
- validación de entradas y salidas,
- manejo básico de errores,
- y una primera arquitectura lista para integrarse con workflows mayores.

---

## Arquitectura general

```text
Usuario / Caso / API
        |
        v
 Prompt + Context Builder
        |
        v
      Modelo
   /      |      \
  /       |       \
 v        v        v
Extracción  Clasificación  Selección de tool
  |          |              |
  v          v              v
Validador  Validador     Validador de argumentos
  |          |              |
  +----------+--------------+
                 |
                 v
           Tool Dispatcher
                 |
                 v
            Tool Result
                 |
                 v
     Routing / Draft / Próximo paso
```

### Versión Mermaid

```mermaid
flowchart LR
    A[Mensaje del cliente] --> B[Prompt + Context Builder]
    B --> C[Modelo]
    C --> D[Structured Extraction]
    C --> E[Structured Classification]
    C --> F[Tool Selection]
    D --> G[Schema Validation]
    E --> H[Schema Validation]
    F --> I[Tool Args Validation]
    I --> J[Tool Dispatcher]
    J --> K[Tool Result]
    K --> L[Next Step / Draft / Routing]
```

---

## Estructura del repo

```text
week2-tool-runtime-fintech/
├─ README.md
├─ package.json
├─ tsconfig.json
├─ .env.example
├─ .gitignore
├─ .github/
│  └─ workflows/
│     └─ ci.yml
├─ docs/
│  ├─ 00-week-overview.md
│  ├─ 01-theory-foundations.md
│  ├─ 02-json-schema-deep-dive.md
│  ├─ 03-structured-extraction.md
│  ├─ 04-structured-classification.md
│  ├─ 05-tool-calling.md
│  ├─ 06-error-handling-validation.md
│  ├─ 07-fintech-cases.md
│  ├─ 08-exercises.md
│  ├─ 09-expected-outputs.md
│  ├─ 10-architecture.md
│  └─ 11-glossary.md
├─ src/
│  ├─ config.ts
│  ├─ types.ts
│  ├─ main.ts
│  ├─ http/
│  │  └─ server.ts
│  ├─ cases/
│  │  └─ sampleCases.ts
│  ├─ prompts/
│  │  ├─ extractionPrompt.ts
│  │  ├─ classificationPrompt.ts
│  │  └─ toolSelectionPrompt.ts
│  ├─ schemas/
│  │  ├─ extractionSchema.ts
│  │  ├─ classificationSchema.ts
│  │  └─ toolSchemas.ts
│  ├─ validators/
│  │  └─ schemaValidator.ts
│  ├─ runtime/
│  │  ├─ llmGateway.ts
│  │  ├─ fakeGateway.ts
│  │  ├─ openaiResponsesGateway.ts
│  │  ├─ bedrockConverseGateway.ts
│  │  ├─ extractor.ts
│  │  ├─ classifier.ts
│  │  ├─ toolChooser.ts
│  │  └─ casePipeline.ts
│  ├─ tools/
│  │  ├─ catalog.ts
│  │  ├─ handlers.ts
│  │  ├─ dispatcher.ts
│  │  └─ policy.ts
│  └─ utils/
│     ├─ logger.ts
│     ├─ retry.ts
│     └─ ids.ts
└─ tests/
   ├─ extraction.test.ts
   ├─ classification.test.ts
   └─ pipeline.test.ts
```

---

## Quickstart

### 1. Instalar dependencias

```bash
npm install
```

### 2. Ejecutar demo local con gateway fake

```bash
npm run dev
```

### 3. Levantar API HTTP local

```bash
npm run dev:server
```

### 4. Correr tests

```bash
npm test
```

---

## Modo por defecto

El repo corre **out-of-the-box** usando `FakeLLMGateway`, sin credenciales externas.

Eso te permite:
- estudiar la arquitectura,
- correr el pipeline completo,
- validar schemas,
- y entender el flujo sin depender de un proveedor real.

---

## Integraciones reales opcionales

El repo incluye:

- **adaptador runnable para OpenAI Responses API** usando `fetch`
- **adaptador placeholder para Bedrock** listo para completar con AWS SDK o capa interna de tu empresa
- **documentación y contratos** para que el salto a proveedor real sea limpio

El modo default sigue siendo `fake`, porque es el más didáctico y el único que corre sin credenciales.

---

## Scripts

```bash
npm run dev           # demo CLI con casos sample
npm run dev:server    # API HTTP local
npm run test          # tests básicos
npm run typecheck     # chequeo de tipos
```

---

## Los 3 casos fintech incluidos

### Caso 1 — Cargo duplicado
Permite practicar:
- extracción
- clasificación
- consulta de transacción
- posible borrador de disputa

### Caso 2 — Posible fraude internacional
Permite practicar:
- severidad alta
- routing a fraud ops
- consulta de flags de riesgo

### Caso 3 — Consulta de deuda / cobranzas
Permite practicar:
- clasificación operativa
- tono de cobranza no agresivo
- uso controlado de drafts

---

## Qué aprender mirando el código

### Structured extraction
Convierte texto no estructurado en campos útiles.

### Structured classification
Convierte un caso en una categoría operativa.

### Tool calling
Le permite al modelo pedir herramientas con argumentos estructurados.

### Validation first
Nada se consume sin pasar por validación.

### Fail closed
Si falta un argumento crítico, la tool no se ejecuta.

---

## Orden sugerido de estudio

1. `docs/00-week-overview.md`
2. `docs/01-theory-foundations.md`
3. `docs/02-json-schema-deep-dive.md`
4. `docs/03-structured-extraction.md`
5. `docs/04-structured-classification.md`
6. `docs/05-tool-calling.md`
7. `docs/06-error-handling-validation.md`
8. `docs/07-fintech-cases.md`
9. `docs/08-exercises.md`
10. `src/` completo
11. `tests/`

---

## Qué deberías poder explicar al final

- qué diferencia hay entre texto libre y output estructurado
- qué diferencia hay entre extracción y clasificación
- qué es JSON Schema y para qué sirve
- qué es tool calling y por qué no debe ejecutarse a ciegas
- por qué la validación es obligatoria
- cómo diseñar tools seguras en fintech
- cómo conectar la semana 2 con la semana 1

---

## Checklist final de salida

- [ ] sé usar JSON Schema con modelos
- [ ] sé diseñar tools pequeñas y claras
- [ ] sé validar outputs antes de consumirlos
- [ ] sé distinguir respuesta libre vs estructurada
- [ ] tengo al menos 3 tools funcionales
- [ ] tengo extractor estructurado funcionando
- [ ] tengo clasificador estructurado funcionando
- [ ] entiendo retries y validación
- [ ] puedo explicar el pipeline punta a punta

---

## Próximo paso natural

La continuación lógica de este repo es la **Semana 3**:

- prompt caching
- conversation state
- memoria corta y larga
- compaction / summarization

---

## Idea central para recordar

> Structured output mejora la forma de la respuesta.
> La validación y las reglas de negocio son lo que la vuelven usable y segura.
