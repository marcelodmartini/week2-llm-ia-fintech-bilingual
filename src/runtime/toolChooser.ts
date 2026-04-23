import { toolSelectionSystemPrompt } from "../prompts/toolSelectionPrompt.ts";
import { toolCatalog } from "../tools/catalog.ts";
import { validateToolSelectionOrThrow } from "../validators/schemaValidator.ts";
import type { LLMGateway } from "./llmGateway.ts";

export class ToolChooser {
  private llm: LLMGateway;

  constructor(llm: LLMGateway) {
    this.llm = llm;
  }

  async choose(userInput: string) {
    const raw = await this.llm.chooseTool({
      systemPrompt: toolSelectionSystemPrompt,
      userInput,
      tools: toolCatalog,
      toolChoice: "required",
    });

    return validateToolSelectionOrThrow(raw);
  }
}
