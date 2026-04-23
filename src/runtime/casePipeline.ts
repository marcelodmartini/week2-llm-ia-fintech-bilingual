import { StructuredClassifier } from "./classifier.ts";
import { StructuredExtractor } from "./extractor.ts";
import { ToolChooser } from "./toolChooser.ts";
import { ToolDispatcher } from "../tools/dispatcher.ts";
import { isToolAllowed } from "../tools/policy.ts";

export class CasePipeline {
  private extractor: StructuredExtractor;
  private classifier: StructuredClassifier;
  private toolChooser: ToolChooser;
  private toolDispatcher: ToolDispatcher;

  constructor(
    extractor: StructuredExtractor,
    classifier: StructuredClassifier,
    toolChooser: ToolChooser,
    toolDispatcher: ToolDispatcher,
  ) {
    this.extractor = extractor;
    this.classifier = classifier;
    this.toolChooser = toolChooser;
    this.toolDispatcher = toolDispatcher;
  }

  async run(userInput: string) {
    const extraction = await this.extractor.run(userInput);
    const classification = await this.classifier.run(userInput);

    let toolSelection = null;
    let toolResult = null;

    try {
      toolSelection = await this.toolChooser.choose(userInput);
      if (!isToolAllowed(toolSelection.tool_name)) {
        throw new Error(`Tool no permitida por policy: ${toolSelection.tool_name}`);
      }
      toolResult = await this.toolDispatcher.dispatch(
        toolSelection.tool_name,
        toolSelection.arguments,
      );
    } catch (error) {
      toolResult = {
        tool_name: toolSelection?.tool_name || "none",
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }

    return {
      extraction,
      classification,
      toolSelection,
      toolResult,
    };
  }
}
