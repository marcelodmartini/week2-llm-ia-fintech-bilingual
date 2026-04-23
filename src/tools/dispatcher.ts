import {
  createDisputeDraft,
  getCustomerRiskFlags,
  getTransactionStatus,
} from "./handlers.ts";

export class ToolDispatcher {
  async dispatch(toolName: string, args: unknown) {
    switch (toolName) {
      case "get_transaction_status":
        return {
          tool_name: toolName,
          success: true,
          data: await getTransactionStatus(args),
        };
      case "get_customer_risk_flags":
        return {
          tool_name: toolName,
          success: true,
          data: await getCustomerRiskFlags(args),
        };
      case "create_dispute_draft":
        return {
          tool_name: toolName,
          success: true,
          data: await createDisputeDraft(args),
        };
      default:
        throw new Error(`Tool no soportada: ${toolName}`);
    }
  }
}
