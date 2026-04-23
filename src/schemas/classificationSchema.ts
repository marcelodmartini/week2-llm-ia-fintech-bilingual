export const classificationJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    intent: {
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
    severity: {
      type: "string",
      enum: ["low", "medium", "high"],
    },
    team_to_route: {
      type: "string",
      enum: [
        "support_ops",
        "fraud_ops",
        "payments_ops",
        "collections_ops",
        "kyc_ops",
      ],
    },
    requires_human_review: {
      type: "boolean",
    },
    rationale_short: {
      type: "string",
      description: "Razón breve, clara y operativamente útil",
    },
  },
  required: [
    "intent",
    "severity",
    "team_to_route",
    "requires_human_review",
    "rationale_short",
  ],
} as const;
