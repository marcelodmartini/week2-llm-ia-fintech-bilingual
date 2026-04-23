import type {
  StructuredClassification,
  StructuredExtraction,
  ToolSelectionResult,
} from "../types.ts";

const intents = new Set([
  "duplicate_charge",
  "fraud_report",
  "transfer_not_received",
  "kyc_issue",
  "debt_inquiry",
  "other",
]);
const severities = new Set(["low", "medium", "high"]);
const teams = new Set([
  "support_ops",
  "fraud_ops",
  "payments_ops",
  "collections_ops",
  "kyc_ops",
]);
const currencies = new Set(["ARS", "USD", "BRL", "EUR", "UNKNOWN"]);
const emotions = new Set(["calm", "angry", "anxious", "frustrated", "unknown"]);
const toolNames = new Set([
  "get_transaction_status",
  "get_customer_risk_flags",
  "create_dispute_draft",
]);

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateExtractionOrThrow(data: unknown): StructuredExtraction {
  if (!isObject(data)) throw new Error("Extraction debe ser un objeto");
  if (!intents.has(String(data.reported_issue))) {
    throw new Error("reported_issue inválido");
  }
  if (typeof data.requires_human_review !== "boolean") {
    throw new Error("requires_human_review debe ser boolean");
  }
  if (data.currency !== undefined && !currencies.has(String(data.currency))) {
    throw new Error("currency inválida");
  }
  if (data.customer_emotion !== undefined && !emotions.has(String(data.customer_emotion))) {
    throw new Error("customer_emotion inválido");
  }
  if (data.transaction_amount !== undefined && typeof data.transaction_amount !== "number") {
    throw new Error("transaction_amount debe ser number");
  }
  return data as StructuredExtraction;
}

export function validateClassificationOrThrow(data: unknown): StructuredClassification {
  if (!isObject(data)) throw new Error("Classification debe ser un objeto");
  if (!intents.has(String(data.intent))) throw new Error("intent inválido");
  if (!severities.has(String(data.severity))) throw new Error("severity inválido");
  if (!teams.has(String(data.team_to_route))) throw new Error("team_to_route inválido");
  if (typeof data.requires_human_review !== "boolean") {
    throw new Error("requires_human_review debe ser boolean");
  }
  if (typeof data.rationale_short !== "string" || data.rationale_short.length < 3) {
    throw new Error("rationale_short inválido");
  }
  return data as StructuredClassification;
}

export function validateToolSelectionOrThrow(data: unknown): ToolSelectionResult {
  if (!isObject(data)) throw new Error("Tool selection debe ser un objeto");
  if (!toolNames.has(String(data.tool_name))) throw new Error("tool_name inválido");
  if (!isObject(data.arguments)) throw new Error("arguments debe ser objeto");
  return data as ToolSelectionResult;
}

export function validateGetTransactionStatusArgsOrThrow(args: unknown) {
  if (!isObject(args)) throw new Error("args inválidos");
  if (typeof args.transaction_id !== "string" || args.transaction_id.length < 3) {
    throw new Error("transaction_id requerido");
  }
  if (typeof args.customer_id !== "string" || args.customer_id.length < 3) {
    throw new Error("customer_id requerido");
  }
  return args as { transaction_id: string; customer_id: string };
}

export function validateGetCustomerRiskFlagsArgsOrThrow(args: unknown) {
  if (!isObject(args)) throw new Error("args inválidos");
  if (typeof args.customer_id !== "string" || args.customer_id.length < 3) {
    throw new Error("customer_id requerido");
  }
  return args as { customer_id: string };
}

export function validateCreateDisputeDraftArgsOrThrow(args: unknown) {
  if (!isObject(args)) throw new Error("args inválidos");
  if (typeof args.customer_id !== "string" || args.customer_id.length < 3) {
    throw new Error("customer_id requerido");
  }
  if (typeof args.transaction_id !== "string" || args.transaction_id.length < 3) {
    throw new Error("transaction_id requerido");
  }
  if (
    args.reason !== "duplicate_charge" &&
    args.reason !== "fraud_report" &&
    args.reason !== "service_not_received"
  ) {
    throw new Error("reason inválido");
  }
  return args as {
    customer_id: string;
    transaction_id: string;
    reason: "duplicate_charge" | "fraud_report" | "service_not_received";
  };
}
