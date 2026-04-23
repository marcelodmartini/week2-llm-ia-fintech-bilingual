export const config = {
  provider: (process.env.LLM_PROVIDER || "fake") as "fake" | "openai" | "bedrock",
  openaiApiKey: process.env.OPENAI_API_KEY || "",
  openaiModel: process.env.OPENAI_MODEL || "gpt-5.4-mini",
  openaiBaseUrl: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
  awsRegion: process.env.AWS_REGION || "us-east-1",
  bedrockModelId:
    process.env.BEDROCK_MODEL_ID || "anthropic.claude-3-5-sonnet-20240620-v1:0",
};
