// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a checkout stands: `created` waiting for the customer; `awaiting_payment` paid and being
 * confirmed, or failed and open to a retry; `completed` paid, its subscription created;
 * `expired` past its `expires_at` unpaid; `cancelled` cancelled before it was paid.
 */
export const CheckoutStatus = {
  Created: "created",
  AwaitingPayment: "awaiting_payment",
  Completed: "completed",
  Expired: "expired",
  Cancelled: "cancelled",
} as const;
export type CheckoutStatus =
  | (typeof CheckoutStatus)[keyof typeof CheckoutStatus]
  | (string & {});

/** Converts `CheckoutStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckoutStatusSerializer = {
  parse(json: any, path = "$"): CheckoutStatus {
    return decodeString(json, path);
  },

  serialize(value: CheckoutStatus): any {
    return value;
  },
};
