import { config } from "./config.ts";
import { debtCase, duplicateChargeCase, fraudCase } from "./cases/sampleCases.ts";
import { FakeLLMGateway } from "./runtime/fakeGateway.ts";
import { OpenAIResponsesGateway } from "./runtime/openaiResponsesGateway.ts";
import { BedrockConverseGateway } from "./runtime/bedrockConverseGateway.ts";
import { StructuredExtractor } from "./runtime/extractor.ts";
import { StructuredClassifier } from "./runtime/classifier.ts";
import { ToolChooser } from "./runtime/toolChooser.ts";
import { CasePipeline } from "./runtime/casePipeline.ts";
import { ToolDispatcher } from "./tools/dispatcher.ts";
import { logError, logInfo } from "./utils/logger.ts";

function getGateway() {
  switch (config.provider) {
    case "openai":
      if (!config.openaiApiKey) {
        throw new Error("Falta OPENAI_API_KEY para provider=openai");
      }
      return new OpenAIResponsesGateway({
        apiKey: config.openaiApiKey,
        model: config.openaiModel,
        baseUrl: config.openaiBaseUrl,
      });
    case "bedrock":
      return new BedrockConverseGateway({
        region: config.awsRegion,
        modelId: config.bedrockModelId,
      });
    case "fake":
    default:
      return new FakeLLMGateway();
  }
}

async function runCase(name: string, text: string) {
  const gateway = getGateway();
  const pipeline = new CasePipeline(
    new StructuredExtractor(gateway),
    new StructuredClassifier(gateway),
    new ToolChooser(gateway),
    new ToolDispatcher(),
  );

  logInfo(`Ejecutando caso: ${name}`);
  const result = await pipeline.run(text);
  logInfo(`Resultado de ${name}`, result);
}

async function main() {
  try {
    logInfo(`Provider seleccionado: ${config.provider}`);
    await runCase("duplicate_charge", duplicateChargeCase);
    await runCase("fraud_case", fraudCase);
    await runCase("debt_case", debtCase);
  } catch (error) {
    logError("Fallo ejecutando la demo", error);
    process.exit(1);
  }
}

main();
