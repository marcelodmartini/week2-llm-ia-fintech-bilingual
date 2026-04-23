import type { FunctionToolDefinition, ToolSelectionResult } from "../types.ts";

export interface GenerateStructuredParams {
  systemPrompt: string;
  userInput: string;
  schemaName: string;
  jsonSchema: Record<string, unknown>;
}

export interface ChooseToolParams {
  systemPrompt: string;
  userInput: string;
  tools: FunctionToolDefinition[];
  toolChoice?: "auto" | "required" | "none";
}

export interface LLMGateway {
  generateStructured<T>(params: GenerateStructuredParams): Promise<T>;
  chooseTool(params: ChooseToolParams): Promise<ToolSelectionResult>;
}
