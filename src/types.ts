export type Severity = "low" | "medium" | "high";

export type Intent =
  | "duplicate_charge"
  | "fraud_report"
  | "transfer_not_received"
  | "kyc_issue"
  | "debt_inquiry"
  | "other";

export type TeamToRoute =
  | "support_ops"
  | "fraud_ops"
  | "payments_ops"
  | "collections_ops"
  | "kyc_ops";

export interface ContextBlock {
  name: string;
  content: string;
}

export interface StructuredExtraction {
  merchant_name?: string;
  transaction_amount?: number;
  currency?: "ARS" | "USD" | "BRL" | "EUR" | "UNKNOWN";
  event_time_text?: string;
  reported_issue: Intent;
  customer_emotion?: "calm" | "angry" | "anxious" | "frustrated" | "unknown";
  requires_human_review: boolean;
}

export interface StructuredClassification {
  intent: Intent;
  severity: Severity;
  team_to_route: TeamToRoute;
  requires_human_review: boolean;
  rationale_short: string;
}

export interface FunctionToolDefinition {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
  strict?: boolean;
}

export interface ToolSelectionResult {
  tool_name:
    | "get_transaction_status"
    | "get_customer_risk_flags"
    | "create_dispute_draft";
  arguments: Record<string, unknown>;
}

export interface ToolResult {
  tool_name: string;
  success: boolean;
  data?: Record<string, unknown>;
  error?: string;
}
