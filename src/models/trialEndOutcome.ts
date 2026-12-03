// this file is @generated
import { decodeString } from "../decode.js";
/** How a trial ended. */
export const TrialEndOutcome = {
  Converted: "CONVERTED",
  Cancelled: "CANCELLED",
  Switched: "SWITCHED",
  AwaitingPayment: "AWAITING_PAYMENT",
  AwaitingDecision: "AWAITING_DECISION",
} as const;
export type TrialEndOutcome = (typeof TrialEndOutcome)[keyof typeof TrialEndOutcome];

/** Converts `TrialEndOutcome` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialEndOutcomeSerializer = {
  parse(json: any, path = "$"): TrialEndOutcome {
    return decodeString(json, path) as TrialEndOutcome;
  },

  serialize(value: TrialEndOutcome | (string & {})): any {
    return value;
  },
};
