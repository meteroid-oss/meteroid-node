// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a top-up stands: `succeeded` (paid, the credit granted), `pending` (the charge is
 * settling), `requires_customer_action` (the customer authenticates or pays at `checkout_url`)
 * or `awaiting_payment` (the invoice is issued; the credit is granted once it is paid).
 */
export const TopUpStatus = {
  Succeeded: "succeeded",
  Pending: "pending",
  RequiresCustomerAction: "requires_customer_action",
  AwaitingPayment: "awaiting_payment",
} as const;
export type TopUpStatus = (typeof TopUpStatus)[keyof typeof TopUpStatus] | (string & {});

/** Converts `TopUpStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const TopUpStatusSerializer = {
  parse(json: any, path = "$"): TopUpStatus {
    return decodeString(json, path);
  },

  serialize(value: TopUpStatus): any {
    return value;
  },
};
