const allowedTools = new Set([
  "get_transaction_status",
  "get_customer_risk_flags",
  "create_dispute_draft",
]);

export function isToolAllowed(toolName: string): boolean {
  return allowedTools.has(toolName);
}
