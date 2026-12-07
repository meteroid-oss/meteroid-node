// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a license is: `pending`, issued and waiting for an installation to activate it with its
 * activation code; `active`, in force; `revoked`, no longer renewed.
 */
export const LicenseStatus = {
  Pending: "pending",
  Active: "active",
  Revoked: "revoked",
} as const;
export type LicenseStatus =
  | (typeof LicenseStatus)[keyof typeof LicenseStatus]
  | (string & {});

/** Converts `LicenseStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const LicenseStatusSerializer = {
  parse(json: any, path = "$"): LicenseStatus {
    return decodeString(json, path);
  },

  serialize(value: LicenseStatus): any {
    return value;
  },
};
