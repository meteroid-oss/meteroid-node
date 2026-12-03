// this file is @generated
import { decodeString } from "../decode.js";

export const EntitlementTier = {
  Default: "DEFAULT",
  Plan: "PLAN",
  PlanVersion: "PLAN_VERSION",
  Subscription: "SUBSCRIPTION",
  AddOn: "ADD_ON",
  Customer: "CUSTOMER",
  ResourceOverride: "RESOURCE_OVERRIDE",
} as const;
export type EntitlementTier = (typeof EntitlementTier)[keyof typeof EntitlementTier];

/** Converts `EntitlementTier` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementTierSerializer = {
  parse(json: any, path = "$"): EntitlementTier {
    return decodeString(json, path) as EntitlementTier;
  },

  serialize(value: EntitlementTier | (string & {})): any {
    return value;
  },
};
