import type {
  FunctionToolDefinition,
  ToolSelectionResult,
} from "../types.ts";
import type {
  ChooseToolParams,
  GenerateStructuredParams,
  LLMGateway,
} from "./llmGateway.ts";

interface OpenAIResponsesGatewayOptions {
  apiKey: string;
  model: string;
  baseUrl?: string;
}

export class OpenAIResponsesGateway implements LLMGateway {
  private readonly apiKey: string;
  private readonly model: string;
  private readonly baseUrl: string;

  constructor(options: OpenAIResponsesGatewayOptions) {
    this.apiKey = options.apiKey;
    this.model = options.model;
    this.baseUrl = options.baseUrl || "https://api.openai.com/v1";
  }

  async generateStructured<T>(params: GenerateStructuredParams): Promise<T> {
    const payload = {
      model: this.model,
      instructions: params.systemPrompt,
      input: params.userInput,
      store: false,
      text: {
        format: {
          type: "json_schema",
          name: params.schemaName,
          schema: params.jsonSchema,
          strict: true,
        },
      },
    };

    const response = await fetch(`${this.baseUrl}/responses`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`OpenAI error ${response.status}: ${await response.text()}`);
    }

    const json = (await response.json()) as Record<string, unknown>;
    const text = this.extractOutputText(json);
    return JSON.parse(text) as T;
  }

  async chooseTool(params: ChooseToolParams): Promise<ToolSelectionResult> {
    const tools = params.tools.map((tool) => this.toOpenAIFunctionTool(tool));

    const payload = {
      model: this.model,
      instructions: params.systemPrompt,
      input: params.userInput,
      store: false,
      tools,
      tool_choice: params.toolChoice || "required",
    };

    const response = await fetch(`${this.baseUrl}/responses`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`OpenAI error ${response.status}: ${await response.text()}`);
    }

    const json = (await response.json()) as Record<string, unknown>;
    const functionCall = this.extractFunctionCall(json);
    return {
      tool_name: functionCall.name as ToolSelectionResult["tool_name"],
      arguments: JSON.parse(functionCall.arguments),
    };
  }

  private toOpenAIFunctionTool(tool: FunctionToolDefinition) {
    return {
      type: "function",
      name: tool.name,
      description: tool.description,
      parameters: tool.parameters,
      strict: tool.strict ?? true,
    };
  }

  private extractOutputText(json: Record<string, unknown>): string {
    if (typeof json.output_text === "string") {
      return json.output_text;
    }

    const output = Array.isArray(json.output) ? json.output : [];
    for (const item of output) {
      if (typeof item !== "object" || item === null) continue;
      const content = Array.isArray((item as { content?: unknown[] }).content)
        ? (item as { content: unknown[] }).content
        : [];
      for (const chunk of content) {
        if (typeof chunk !== "object" || chunk === null) continue;
        const text = (chunk as { text?: unknown }).text;
        if (typeof text === "string") return text;
      }
    }

    throw new Error("No se pudo extraer output_text desde Responses API");
  }

  private extractFunctionCall(json: Record<string, unknown>): {
    name: string;
    arguments: string;
  } {
    const output = Array.isArray(json.output) ? json.output : [];
    for (const item of output) {
      if (typeof item !== "object" || item === null) continue;
      const maybeItem = item as { type?: unknown; name?: unknown; arguments?: unknown };
      if (
        maybeItem.type === "function_call" &&
        typeof maybeItem.name === "string" &&
        typeof maybeItem.arguments === "string"
      ) {
        return { name: maybeItem.name, arguments: maybeItem.arguments };
      }
    }

    throw new Error("No se encontró function_call en la respuesta de OpenAI");
  }
}
