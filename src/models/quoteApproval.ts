// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Whether the quote needs an approval before it is sent: `not_required`, `pending`,
 * `approved`, `rejected`.
 */
export const QuoteApproval = {
  NotRequired: "not_required",
  Pending: "pending",
  Approved: "approved",
  Rejected: "rejected",
} as const;
export type QuoteApproval =
  | (typeof QuoteApproval)[keyof typeof QuoteApproval]
  | (string & {});

/** Converts `QuoteApproval` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteApprovalSerializer = {
  parse(json: any, path = "$"): QuoteApproval {
    return decodeString(json, path);
  },

  serialize(value: QuoteApproval): any {
    return value;
  },
};
