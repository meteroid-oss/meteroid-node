// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a payment is: `ready`, to be sent to the provider; `pending`, waiting for the provider;
 * `settled`; `cancelled`; `failed`; `refunded`, settled then wholly clawed back (a refund, a
 * chargeback, a lost dispute).
 */
export const PaymentState = {
  Ready: "ready",
  Pending: "pending",
  Settled: "settled",
  Cancelled: "cancelled",
  Failed: "failed",
  Refunded: "refunded",
} as const;
export type PaymentState =
  | (typeof PaymentState)[keyof typeof PaymentState]
  | (string & {});

/** Converts `PaymentState` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentStateSerializer = {
  parse(json: any, path = "$"): PaymentState {
    return decodeString(json, path);
  },

  serialize(value: PaymentState): any {
    return value;
  },
};
