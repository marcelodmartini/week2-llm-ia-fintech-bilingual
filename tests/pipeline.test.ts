import test from "node:test";
import assert from "node:assert/strict";
import { FakeLLMGateway } from "../src/runtime/fakeGateway.ts";
import { StructuredExtractor } from "../src/runtime/extractor.ts";
import { StructuredClassifier } from "../src/runtime/classifier.ts";
import { ToolChooser } from "../src/runtime/toolChooser.ts";
import { ToolDispatcher } from "../src/tools/dispatcher.ts";
import { CasePipeline } from "../src/runtime/casePipeline.ts";
import { duplicateChargeCase } from "../src/cases/sampleCases.ts";

test("pipeline integrado ejecuta tool y devuelve resultado", async () => {
  const gateway = new FakeLLMGateway();
  const pipeline = new CasePipeline(
    new StructuredExtractor(gateway),
    new StructuredClassifier(gateway),
    new ToolChooser(gateway),
    new ToolDispatcher(),
  );

  const result = await pipeline.run(duplicateChargeCase);

  assert.equal(result.classification.intent, "duplicate_charge");
  assert.equal(result.toolSelection?.tool_name, "get_transaction_status");
  assert.equal(result.toolResult?.success, true);
});
