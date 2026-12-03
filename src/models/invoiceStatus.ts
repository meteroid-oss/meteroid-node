// this file is @generated
import { decodeString } from "../decode.js";

export const InvoiceStatus = {
  Draft: "DRAFT",
  Finalized: "FINALIZED",
  Uncollectible: "UNCOLLECTIBLE",
  Void: "VOID",
  Closed: "CLOSED",
} as const;
export type InvoiceStatus = (typeof InvoiceStatus)[keyof typeof InvoiceStatus];

/** Converts `InvoiceStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoiceStatusSerializer = {
  parse(json: any, path = "$"): InvoiceStatus {
    return decodeString(json, path) as InvoiceStatus;
  },

  serialize(value: InvoiceStatus | (string & {})): any {
    return value;
  },
};
