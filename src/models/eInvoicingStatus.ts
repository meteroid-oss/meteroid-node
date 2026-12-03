// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Whether the structured e-invoice was produced with the accounting PDF. Absent when the
 * invoicing entity had not opted in at the time the invoice was issued.
 */
export const EInvoicingStatus = {
  Generated: "GENERATED",
  Failed: "FAILED",
} as const;
export type EInvoicingStatus = (typeof EInvoicingStatus)[keyof typeof EInvoicingStatus];

/** Converts `EInvoicingStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const EInvoicingStatusSerializer = {
  parse(json: any, path = "$"): EInvoicingStatus {
    return decodeString(json, path) as EInvoicingStatus;
  },

  serialize(value: EInvoicingStatus | (string & {})): any {
    return value;
  },
};
