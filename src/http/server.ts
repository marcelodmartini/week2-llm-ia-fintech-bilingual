import { createServer } from "node:http";
import { config } from "../config.ts";
import { FakeLLMGateway } from "../runtime/fakeGateway.ts";
import { OpenAIResponsesGateway } from "../runtime/openaiResponsesGateway.ts";
import { BedrockConverseGateway } from "../runtime/bedrockConverseGateway.ts";
import { StructuredExtractor } from "../runtime/extractor.ts";
import { StructuredClassifier } from "../runtime/classifier.ts";
import { ToolChooser } from "../runtime/toolChooser.ts";
import { ToolDispatcher } from "../tools/dispatcher.ts";
import { CasePipeline } from "../runtime/casePipeline.ts";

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

const gateway = getGateway();
const pipeline = new CasePipeline(
  new StructuredExtractor(gateway),
  new StructuredClassifier(gateway),
  new ToolChooser(gateway),
  new ToolDispatcher(),
);

const server = createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, provider: config.provider }));
      return;
    }

    if (req.method === "POST" && req.url === "/analyze") {
      const body = await readJson(req);
      const text = typeof body.text === "string" ? body.text : "";
      if (!text) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Campo 'text' requerido" }));
        return;
      }

      const result = await pipeline.run(text);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(result, null, 2));
      return;
    }

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found" }));
  } catch (error) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Unknown error",
      }),
    );
  }
});

server.listen(3000, () => {
  console.log("HTTP server listening on http://localhost:3000");
});

async function readJson(req: import("node:http").IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString("utf8") || "{}";
  return JSON.parse(raw);
}
