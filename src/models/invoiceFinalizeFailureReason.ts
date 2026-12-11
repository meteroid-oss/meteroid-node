// this file is @generated
import { decodeString } from "../decode.js";
/** Why a draft could not be issued. */
export const InvoiceFinalizeFailureReason = {
  Usage: "usage",
  Tax: "tax",
  Credit: "credit",
  Unrated: "unrated",
  Other: "other",
} as const;
export type InvoiceFinalizeFailureReason =
  | (typeof InvoiceFinalizeFailureReason)[keyof typeof InvoiceFinalizeFailureReason]
  | (string & {});

/** Converts `InvoiceFinalizeFailureReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoiceFinalizeFailureReasonSerializer = {
  parse(json: any, path = "$"): InvoiceFinalizeFailureReason {
    return decodeString(json, path);
  },

  serialize(value: InvoiceFinalizeFailureReason): any {
    return value;
  },
};
