// this file is @generated
import { decodeString } from "../decode.js";
/** Why a grant's credit lapsed. */
export const GrantLapseReason = {
  Expired: "expired",
  SubscriptionEnded: "subscription_ended",
} as const;
export type GrantLapseReason =
  | (typeof GrantLapseReason)[keyof typeof GrantLapseReason]
  | (string & {});

/** Converts `GrantLapseReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const GrantLapseReasonSerializer = {
  parse(json: any, path = "$"): GrantLapseReason {
    return decodeString(json, path);
  },

  serialize(value: GrantLapseReason): any {
    return value;
  },
};
