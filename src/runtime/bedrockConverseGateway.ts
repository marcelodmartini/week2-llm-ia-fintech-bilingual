import type {
  FunctionToolDefinition,
  ToolSelectionResult,
} from "../types.ts";
import type {
  ChooseToolParams,
  GenerateStructuredParams,
  LLMGateway,
} from "./llmGateway.ts";

/**
 * Placeholder productizable para Bedrock.
 *
 * La integración real suele requerir:
 * - AWS SDK v3 o cliente interno
 * - autenticación IAM/SigV4
 * - selección de modelo compatible con Converse / tool use
 * - timeouts, tracing y guardrails corporativos
 *
 * Este archivo existe para mantener la arquitectura del repo completa,
 * pero por defecto el proyecto corre con FakeLLMGateway o OpenAIResponsesGateway.
 */
export class BedrockConverseGateway implements LLMGateway {
  constructor(_: { region: string; modelId: string }) {}

  async generateStructured<T>(_: GenerateStructuredParams): Promise<T> {
    throw new Error(
      "BedrockConverseGateway es un placeholder en este repo. Ver docs y reemplazar por AWS SDK en tu entorno.",
    );
  }

  async chooseTool(_: ChooseToolParams): Promise<ToolSelectionResult> {
    throw new Error(
      "BedrockConverseGateway es un placeholder en este repo. Ver docs y reemplazar por AWS SDK en tu entorno.",
    );
  }
}
