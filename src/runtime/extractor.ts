import { extractionSystemPrompt } from "../prompts/extractionPrompt.ts";
import { extractionJsonSchema } from "../schemas/extractionSchema.ts";
import { validateExtractionOrThrow } from "../validators/schemaValidator.ts";
import type { LLMGateway } from "./llmGateway.ts";

export class StructuredExtractor {
  private llm: LLMGateway;

  constructor(llm: LLMGateway) {
    this.llm = llm;
  }

  async run(userInput: string) {
    const raw = await this.llm.generateStructured({
      systemPrompt: extractionSystemPrompt,
      userInput,
      schemaName: "fintech_extraction",
      jsonSchema: extractionJsonSchema as unknown as Record<string, unknown>,
    });

    return validateExtractionOrThrow(raw);
  }
}
