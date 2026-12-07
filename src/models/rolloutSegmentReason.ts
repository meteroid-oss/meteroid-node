// this file is @generated
import { decodeString } from "../decode.js";

export const RolloutSegmentReason = {
  Quote: "quote",
  Operator: "operator",
  SalesLedPlan: "sales_led_plan",
  Contract: "contract",
  Negotiated: "negotiated",
  Owner: "owner",
} as const;
export type RolloutSegmentReason =
  | (typeof RolloutSegmentReason)[keyof typeof RolloutSegmentReason]
  | (string & {});

/** Converts `RolloutSegmentReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutSegmentReasonSerializer = {
  parse(json: any, path = "$"): RolloutSegmentReason {
    return decodeString(json, path);
  },

  serialize(value: RolloutSegmentReason): any {
    return value;
  },
};
