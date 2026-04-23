import {
  validateCreateDisputeDraftArgsOrThrow,
  validateGetCustomerRiskFlagsArgsOrThrow,
  validateGetTransactionStatusArgsOrThrow,
} from "../validators/schemaValidator.ts";

export async function getTransactionStatus(args: unknown) {
  const input = validateGetTransactionStatusArgsOrThrow(args);

  return {
    transaction_id: input.transaction_id,
    customer_id: input.customer_id,
    status: "posted",
    amount: 48200,
    currency: "ARS",
    merchant_name: "Carrefour",
    possible_duplicate: true,
  };
}

export async function getCustomerRiskFlags(args: unknown) {
  const input = validateGetCustomerRiskFlagsArgsOrThrow(args);

  return {
    customer_id: input.customer_id,
    account_takeover_risk: "low",
    recent_device_change: false,
    recent_password_reset: false,
  };
}

export async function createDisputeDraft(args: unknown) {
  const input = validateCreateDisputeDraftArgsOrThrow(args);

  return {
    draft_id: "disp_draft_001",
    customer_id: input.customer_id,
    transaction_id: input.transaction_id,
    reason: input.reason,
    status: "draft_created",
  };
}
