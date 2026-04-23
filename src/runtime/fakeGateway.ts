import type {
  ChooseToolParams,
  GenerateStructuredParams,
  LLMGateway,
} from "./llmGateway.ts";
import type { ToolSelectionResult } from "../types.ts";

export class FakeLLMGateway implements LLMGateway {
  async generateStructured<T>(params: GenerateStructuredParams): Promise<T> {
    const text = params.userInput.toLowerCase();

    if (params.schemaName === "fintech_extraction") {
      const output = {
        merchant_name: text.includes("carrefour") ? "Carrefour" : undefined,
        transaction_amount:
          text.includes("48.200") || text.includes("48200") ? 48200 : undefined,
        currency: text.includes("usd")
          ? "USD"
          : text.includes("ars")
            ? "ARS"
            : "UNKNOWN",
        event_time_text: text.includes("21:13") ? "ayer 21:13" : undefined,
        reported_issue: (text.includes("dos consumos") || text.includes("duplic") || text.includes("cobraron dos veces"))
          ? "duplicate_charge"
          : text.includes("fraude") || text.includes("no reconozco")
            ? "fraud_report"
            : text.includes("deuda")
              ? "debt_inquiry"
              : text.includes("transfer")
                ? "transfer_not_received"
                : text.includes("kyc") || text.includes("document")
                  ? "kyc_issue"
                  : "other",
        customer_emotion: text.includes("preocup")
          ? "anxious"
          : text.includes("enoj")
            ? "angry"
            : text.includes("frustra")
              ? "frustrated"
              : "unknown",
        requires_human_review: true,
      };

      return output as T;
    }

    if (params.schemaName === "fintech_classification") {
      const isDuplicate =
        text.includes("dos consumos") || text.includes("duplic") || text.includes("cobraron dos veces");
      const isFraud = !isDuplicate && (text.includes("fraude") || text.includes("no reconozco"));
      const isDebt = text.includes("deuda") || text.includes("plan de pago");
      const isKyc = text.includes("document") || text.includes("validación");
      const isTransfer = text.includes("transfer");

      const output = isFraud
        ? {
            intent: "fraud_report",
            severity: "high",
            team_to_route: "fraud_ops",
            requires_human_review: true,
            rationale_short: "Consumo no reconocido con señales de posible fraude.",
          }
        : isDebt
          ? {
              intent: "debt_inquiry",
              severity: "medium",
              team_to_route: "collections_ops",
              requires_human_review: true,
              rationale_short: "Consulta de deuda con necesidad de validación operativa.",
            }
          : isKyc
            ? {
                intent: "kyc_issue",
                severity: "medium",
                team_to_route: "kyc_ops",
                requires_human_review: true,
                rationale_short: "Problema de validación documental que requiere revisión.",
              }
            : isTransfer
              ? {
                  intent: "transfer_not_received",
                  severity: "medium",
                  team_to_route: "payments_ops",
                  requires_human_review: true,
                  rationale_short: "Transferencia no acreditada con necesidad de revisión operativa.",
                }
              : isDuplicate
                ? {
                    intent: "duplicate_charge",
                    severity: "medium",
                    team_to_route: "payments_ops",
                    requires_human_review: true,
                    rationale_short: "Caso monetario con posible duplicidad de consumo.",
                  }
                : {
                    intent: "other",
                    severity: "low",
                    team_to_route: "support_ops",
                    requires_human_review: false,
                    rationale_short: "Caso no clasificado con suficiente precisión.",
                  };

      return output as T;
    }

    throw new Error(`Fake gateway no soporta schemaName=${params.schemaName}`);
  }

  async chooseTool(params: ChooseToolParams): Promise<ToolSelectionResult> {
    const text = params.userInput.toLowerCase();

    if (params.toolChoice === "none") {
      throw new Error("Tool choice set to none");
    }

    if ((text.includes("txn_") || text.includes("transacción")) && text.includes("cust_")) {
      return {
        tool_name: "get_transaction_status",
        arguments: {
          transaction_id: /txn_[a-z0-9]+/i.exec(params.userInput)?.[0] || "txn_001",
          customer_id: /cust_[a-z0-9]+/i.exec(params.userInput)?.[0] || "cust_001",
        },
      };
    }

    if ((text.includes("fraude") || text.includes("no reconozco")) && text.includes("cust_")) {
      return {
        tool_name: "get_customer_risk_flags",
        arguments: {
          customer_id: /cust_[a-z0-9]+/i.exec(params.userInput)?.[0] || "cust_001",
        },
      };
    }

    if (text.includes("disputa") && text.includes("txn_") && text.includes("cust_")) {
      return {
        tool_name: "create_dispute_draft",
        arguments: {
          customer_id: /cust_[a-z0-9]+/i.exec(params.userInput)?.[0] || "cust_001",
          transaction_id: /txn_[a-z0-9]+/i.exec(params.userInput)?.[0] || "txn_001",
          reason: text.includes("fraude") ? "fraud_report" : "duplicate_charge",
        },
      };
    }

    if (params.toolChoice === "required") {
      throw new Error("No se pudo elegir una tool con argumentos completos");
    }

    return {
      tool_name: "get_customer_risk_flags",
      arguments: { customer_id: "cust_001" },
    };
  }
}
