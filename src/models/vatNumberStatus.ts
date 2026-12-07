// this file is @generated
import { decodeString } from "../decode.js";
/**
 * The VIES check of the VAT number: `pending` (not checked yet), `valid`, `invalid`, or
 * `unavailable` (VIES could not answer).
 */
export const VatNumberStatus = {
  Pending: "pending",
  Valid: "valid",
  Invalid: "invalid",
  Unavailable: "unavailable",
} as const;
export type VatNumberStatus =
  | (typeof VatNumberStatus)[keyof typeof VatNumberStatus]
  | (string & {});

/** Converts `VatNumberStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const VatNumberStatusSerializer = {
  parse(json: any, path = "$"): VatNumberStatus {
    return decodeString(json, path);
  },

  serialize(value: VatNumberStatus): any {
    return value;
  },
};
