// this file is @generated
import { decodeString } from "../decode.js";
/** Where a license stands on the process that answered. */
export const LicenseCondition = {
  Licensed: "licensed",
  Unlicensed: "unlicensed",
  Expired: "expired",
  Withdrawn: "withdrawn",
  Rejected: "rejected",
} as const;
export type LicenseCondition =
  | (typeof LicenseCondition)[keyof typeof LicenseCondition]
  | (string & {});

/** Converts `LicenseCondition` values from (`parse`) and to (`serialize`) their JSON form. */
export const LicenseConditionSerializer = {
  parse(json: any, path = "$"): LicenseCondition {
    return decodeString(json, path);
  },

  serialize(value: LicenseCondition): any {
    return value;
  },
};
