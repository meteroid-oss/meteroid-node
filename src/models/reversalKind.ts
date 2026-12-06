// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Why a payment was clawed back. `chargeback`, `debtor_recall` (a direct debit recalled) and
 * `dispute` (lost) leave the invoice paid and mark the payment disputed; any other kind makes
 * the amount due again.
 */
export const ReversalKind = {
  Refund: "refund",
  Chargeback: "chargeback",
  DebtorRecall: "debtor_recall",
  InsufficientFunds: "insufficient_funds",
  MandateInvalid: "mandate_invalid",
  Returned: "returned",
  Dispute: "dispute",
  Other: "other",
} as const;
export type ReversalKind =
  | (typeof ReversalKind)[keyof typeof ReversalKind]
  | (string & {});

/** Converts `ReversalKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const ReversalKindSerializer = {
  parse(json: any, path = "$"): ReversalKind {
    return decodeString(json, path);
  },

  serialize(value: ReversalKind): any {
    return value;
  },
};
