export const extractionJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    merchant_name: {
      type: "string",
      description: "Nombre del comercio si aparece claramente en el texto",
    },
    transaction_amount: {
      type: "number",
      description: "Monto de la transacción si aparece claramente",
    },
    currency: {
      type: "string",
      enum: ["ARS", "USD", "BRL", "EUR", "UNKNOWN"],
    },
    event_time_text: {
      type: "string",
      description: "Texto temporal tal como aparece en el caso",
    },
    reported_issue: {
      type: "string",
      enum: [
        "duplicate_charge",
        "fraud_report",
        "transfer_not_received",
        "kyc_issue",
        "debt_inquiry",
        "other",
      ],
    },
    customer_emotion: {
      type: "string",
      enum: ["calm", "angry", "anxious", "frustrated", "unknown"],
    },
    requires_human_review: {
      type: "boolean",
    },
  },
  required: ["reported_issue", "requires_human_review"],
} as const;
