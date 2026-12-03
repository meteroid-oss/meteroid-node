// this file is @generated
import { decodeString } from "../decode.js";

export const EntitlementCheckReasonType = {
  Denied: "denied",
  Misconfigured: "misconfigured",
  Unavailable: "unavailable",
} as const;
export type EntitlementCheckReasonType =
  (typeof EntitlementCheckReasonType)[keyof typeof EntitlementCheckReasonType];

/** Converts `EntitlementCheckReasonType` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementCheckReasonTypeSerializer = {
  parse(json: any, path = "$"): EntitlementCheckReasonType {
    return decodeString(json, path) as EntitlementCheckReasonType;
  },

  serialize(value: EntitlementCheckReasonType | (string & {})): any {
    return value;
  },
};
