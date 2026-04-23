import test from "node:test";
import assert from "node:assert/strict";
import { FakeLLMGateway } from "../src/runtime/fakeGateway.ts";
import { StructuredClassifier } from "../src/runtime/classifier.ts";
import { fraudCase } from "../src/cases/sampleCases.ts";

test("classifier enruta fraude a fraud_ops", async () => {
  const classifier = new StructuredClassifier(new FakeLLMGateway());
  const result = await classifier.run(fraudCase);

  assert.equal(result.intent, "fraud_report");
  assert.equal(result.severity, "high");
  assert.equal(result.team_to_route, "fraud_ops");
});
