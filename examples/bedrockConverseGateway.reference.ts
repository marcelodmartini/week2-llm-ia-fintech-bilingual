// Referencia conceptual de integración Bedrock.
// Este archivo NO forma parte del runtime por defecto.
// Úsalo como base para cablear AWS SDK v3 en tu entorno.

export const conceptualBedrockMapping = {
  generateStructured: {
    api: "Converse",
    inputs: ["modelId", "system", "messages"],
    output: "response.output.message.content[0].text",
  },
  chooseTool: {
    api: "Converse",
    inputs: ["modelId", "system", "messages", "toolConfig"],
    output: "response.output.message.content[*].toolUse",
  },
};
