// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How the credited amount goes back to the customer: `credit_to_balance`, to the customer's
 * credit balance, drawn on later invoices; `refund`, refunded in money; `debt_cancellation`,
 * what the invoice still owed, cancelled.
 */
export const CreditNoteType = {
  CreditToBalance: "credit_to_balance",
  Refund: "refund",
  DebtCancellation: "debt_cancellation",
} as const;
export type CreditNoteType =
  | (typeof CreditNoteType)[keyof typeof CreditNoteType]
  | (string & {});

/** Converts `CreditNoteType` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditNoteTypeSerializer = {
  parse(json: any, path = "$"): CreditNoteType {
    return decodeString(json, path);
  },

  serialize(value: CreditNoteType): any {
    return value;
  },
};
