// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Whether the structured e-invoice was produced with the PDF: `generated`, or `failed` when
 * the document did not satisfy the standard (the PDF was issued all the same).
 */
export const EInvoicingStatus = {
  Generated: "generated",
  Failed: "failed",
} as const;
export type EInvoicingStatus =
  | (typeof EInvoicingStatus)[keyof typeof EInvoicingStatus]
  | (string & {});

/** Converts `EInvoicingStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const EInvoicingStatusSerializer = {
  parse(json: any, path = "$"): EInvoicingStatus {
    return decodeString(json, path);
  },

  serialize(value: EInvoicingStatus): any {
    return value;
  },
};
