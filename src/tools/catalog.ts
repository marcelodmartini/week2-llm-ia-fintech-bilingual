import type { FunctionToolDefinition } from "../types.ts";

export const toolCatalog: FunctionToolDefinition[] = [
  {
    name: "get_transaction_status",
    description: "Consulta el estado de una transacción existente",
    parameters: {
      type: "object",
      additionalProperties: false,
      properties: {
        transaction_id: { type: "string" },
        customer_id: { type: "string" },
      },
      required: ["transaction_id", "customer_id"],
    },
    strict: true,
  },
  {
    name: "get_customer_risk_flags",
    description: "Consulta flags de riesgo del cliente",
    parameters: {
      type: "object",
      additionalProperties: false,
      properties: {
        customer_id: { type: "string" },
      },
      required: ["customer_id"],
    },
    strict: true,
  },
  {
    name: "create_dispute_draft",
    description: "Crea un borrador de disputa sin ejecutar la disputa real",
    parameters: {
      type: "object",
      additionalProperties: false,
      properties: {
        customer_id: { type: "string" },
        transaction_id: { type: "string" },
        reason: {
          type: "string",
          enum: ["duplicate_charge", "fraud_report", "service_not_received"],
        },
      },
      required: ["customer_id", "transaction_id", "reason"],
    },
    strict: true,
  },
];
