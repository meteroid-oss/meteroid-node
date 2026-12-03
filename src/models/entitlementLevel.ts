// this file is @generated
import { decodeString } from "../decode.js";
/**
 * `FEATURE` follows the feature's level, `CUSTOMER` is across all the customer's resources,
 * `TYPE` is per resource of `level_type_id`.
 */
export const EntitlementLevel = {
  Feature: "FEATURE",
  Customer: "CUSTOMER",
  Type: "TYPE",
} as const;
export type EntitlementLevel = (typeof EntitlementLevel)[keyof typeof EntitlementLevel];

/** Converts `EntitlementLevel` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementLevelSerializer = {
  parse(json: any, path = "$"): EntitlementLevel {
    return decodeString(json, path) as EntitlementLevel;
  },

  serialize(value: EntitlementLevel | (string & {})): any {
    return value;
  },
};
