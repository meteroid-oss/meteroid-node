// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What moved the credit. `invoice_return` is given back by a voided invoice or a credit note;
 * `credit_reversal` is removed by a credit note, by hand or by a reversed payment;
 * `credit_reinstatement` is restored once a reversed payment is recovered.
 */
export const LedgerEntryType = {
  Credit: "credit",
  InvoiceApplication: "invoice_application",
  InvoiceReturn: "invoice_return",
  CreditReversal: "credit_reversal",
  CreditReinstatement: "credit_reinstatement",
  CreditExpiry: "credit_expiry",
  CreditRollover: "credit_rollover",
} as const;
export type LedgerEntryType =
  | (typeof LedgerEntryType)[keyof typeof LedgerEntryType]
  | (string & {});

/** Converts `LedgerEntryType` values from (`parse`) and to (`serialize`) their JSON form. */
export const LedgerEntryTypeSerializer = {
  parse(json: any, path = "$"): LedgerEntryType {
    return decodeString(json, path);
  },

  serialize(value: LedgerEntryType): any {
    return value;
  },
};
