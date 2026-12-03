// this file is @generated
import { decodeString } from "../decode.js";
/**
 * `DENY`: a check past the limit plus `grace_pct` answers refused, advice your app enforces: usage
 * it still sends is ingested and billed. `ALLOW_AND_BILL`: never refused, and bills nothing itself:
 * only a price on the metric does, from its own included units. `DENY_NEW`: limits your app counts.
 */
export const PolicyAtLimit = {
  Deny: "DENY",
  AllowAndBill: "ALLOW_AND_BILL",
  DenyNew: "DENY_NEW",
} as const;
export type PolicyAtLimit = (typeof PolicyAtLimit)[keyof typeof PolicyAtLimit];

/** Converts `PolicyAtLimit` values from (`parse`) and to (`serialize`) their JSON form. */
export const PolicyAtLimitSerializer = {
  parse(json: any, path = "$"): PolicyAtLimit {
    return decodeString(json, path) as PolicyAtLimit;
  },

  serialize(value: PolicyAtLimit | (string & {})): any {
    return value;
  },
};
