// this file is @generated
import { decodeString } from "../decode.js";

export const PolicyResets = {
  BillingCycle: "BILLING_CYCLE",
  Calendar: "CALENDAR",
  Fixed: "FIXED",
  Sliding: "SLIDING",
  Never: "NEVER",
} as const;
export type PolicyResets = (typeof PolicyResets)[keyof typeof PolicyResets];

/** Converts `PolicyResets` values from (`parse`) and to (`serialize`) their JSON form. */
export const PolicyResetsSerializer = {
  parse(json: any, path = "$"): PolicyResets {
    return decodeString(json, path) as PolicyResets;
  },

  serialize(value: PolicyResets | (string & {})): any {
    return value;
  },
};
