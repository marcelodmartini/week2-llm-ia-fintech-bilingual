import { classificationSystemPrompt } from "../prompts/classificationPrompt.ts";
import { classificationJsonSchema } from "../schemas/classificationSchema.ts";
import { validateClassificationOrThrow } from "../validators/schemaValidator.ts";
import type { LLMGateway } from "./llmGateway.ts";

export class StructuredClassifier {
  private llm: LLMGateway;

  constructor(llm: LLMGateway) {
    this.llm = llm;
  }

  async run(userInput: string) {
    const raw = await this.llm.generateStructured({
      systemPrompt: classificationSystemPrompt,
      userInput,
      schemaName: "fintech_classification",
      jsonSchema: classificationJsonSchema as unknown as Record<string, unknown>,
    });

    return validateClassificationOrThrow(raw);
  }
}
