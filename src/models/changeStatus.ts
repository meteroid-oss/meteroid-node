// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a change made stands: `applied` in force; `scheduled` waiting for `effective_date` (see
 * the subscription's `schedule`); `pending_payment` waiting for the payment of
 * `awaiting_payment`, the invoice billing it, and applied once that invoice is paid;
 * `checkout_required` not made yet, made once the customer pays `checkout`.
 */
export const ChangeStatus = {
  Applied: "applied",
  Scheduled: "scheduled",
  PendingPayment: "pending_payment",
  CheckoutRequired: "checkout_required",
} as const;
export type ChangeStatus =
  | (typeof ChangeStatus)[keyof typeof ChangeStatus]
  | (string & {});

/** Converts `ChangeStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChangeStatusSerializer = {
  parse(json: any, path = "$"): ChangeStatus {
    return decodeString(json, path);
  },

  serialize(value: ChangeStatus): any {
    return value;
  },
};
