// this file is @generated
import { decodeString } from "../decode.js";
/** The trials a list narrows to. */
export const TrialListParam = {
  Ending: "ending",
  AwaitingDecision: "awaiting_decision",
  AwaitingPayment: "awaiting_payment",
} as const;
export type TrialListParam = (typeof TrialListParam)[keyof typeof TrialListParam];

/** Converts `TrialListParam` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialListParamSerializer = {
  parse(json: any, path = "$"): TrialListParam {
    return decodeString(json, path) as TrialListParam;
  },

  serialize(value: TrialListParam | (string & {})): any {
    return value;
  },
};
