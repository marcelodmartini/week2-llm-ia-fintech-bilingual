import test from "node:test";
import assert from "node:assert/strict";
import { FakeLLMGateway } from "../src/runtime/fakeGateway.ts";
import { StructuredExtractor } from "../src/runtime/extractor.ts";
import { duplicateChargeCase } from "../src/cases/sampleCases.ts";

test("extractor devuelve estructura válida", async () => {
  const extractor = new StructuredExtractor(new FakeLLMGateway());
  const result = await extractor.run(duplicateChargeCase);

  assert.equal(result.reported_issue, "duplicate_charge");
  assert.equal(result.currency, "ARS");
  assert.equal(result.requires_human_review, true);
});
