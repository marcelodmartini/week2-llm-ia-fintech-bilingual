export const toolSelectionJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    tool_name: {
      type: "string",
      enum: [
        "get_transaction_status",
        "get_customer_risk_flags",
        "create_dispute_draft",
      ],
    },
    arguments: {
      type: "object",
    },
  },
  required: ["tool_name", "arguments"],
} as const;
