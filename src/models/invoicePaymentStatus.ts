// this file is @generated
import { decodeString } from "../decode.js";

export const InvoicePaymentStatus = {
  Unpaid: "UNPAID",
  PartiallyPaid: "PARTIALLY_PAID",
  Paid: "PAID",
  Errored: "ERRORED",
  Processing: "PROCESSING",
  Carried: "CARRIED",
} as const;
export type InvoicePaymentStatus =
  (typeof InvoicePaymentStatus)[keyof typeof InvoicePaymentStatus];

/** Converts `InvoicePaymentStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoicePaymentStatusSerializer = {
  parse(json: any, path = "$"): InvoicePaymentStatus {
    return decodeString(json, path) as InvoicePaymentStatus;
  },

  serialize(value: InvoicePaymentStatus | (string & {})): any {
    return value;
  },
};
