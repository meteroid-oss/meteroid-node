// this file is @generated
import { decodeString } from "../decode.js";
/**
 * A signing key's state: `active`, it signs new licenses; `retired`, rotated out and still
 * published in the JWKS so the licenses it signed keep verifying.
 */
export const SigningKeyStatus = {
  Active: "active",
  Retired: "retired",
} as const;
export type SigningKeyStatus =
  | (typeof SigningKeyStatus)[keyof typeof SigningKeyStatus]
  | (string & {});

/** Converts `SigningKeyStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const SigningKeyStatusSerializer = {
  parse(json: any, path = "$"): SigningKeyStatus {
    return decodeString(json, path);
  },

  serialize(value: SigningKeyStatus): any {
    return value;
  },
};
