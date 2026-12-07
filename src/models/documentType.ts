// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a document a change issues is: `invoice` the prorated charges, issued when the change
 * applies; `credit_note` the unused time given back, issued when it applies, its amounts
 * negative; `next_invoice` the next renewal, under the change.
 */
export const DocumentType = {
  Invoice: "invoice",
  CreditNote: "credit_note",
  NextInvoice: "next_invoice",
} as const;
export type DocumentType =
  | (typeof DocumentType)[keyof typeof DocumentType]
  | (string & {});

/** Converts `DocumentType` values from (`parse`) and to (`serialize`) their JSON form. */
export const DocumentTypeSerializer = {
  parse(json: any, path = "$"): DocumentType {
    return decodeString(json, path);
  },

  serialize(value: DocumentType): any {
    return value;
  },
};
