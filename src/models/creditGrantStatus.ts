// this file is @generated
import { decodeString } from "../decode.js";

export const CreditGrantStatus = {
  Pending: "PENDING",
  Active: "ACTIVE",
  Depleted: "DEPLETED",
  Expired: "EXPIRED",
} as const;
export type CreditGrantStatus =
  (typeof CreditGrantStatus)[keyof typeof CreditGrantStatus];

/** Converts `CreditGrantStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditGrantStatusSerializer = {
  parse(json: any, path = "$"): CreditGrantStatus {
    return decodeString(json, path) as CreditGrantStatus;
  },

  serialize(value: CreditGrantStatus | (string & {})): any {
    return value;
  },
};
