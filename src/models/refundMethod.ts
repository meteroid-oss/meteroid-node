// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How a refund note's money goes back: `payment_method`, refunded by the payment provider on the
 * payment it was collected by; `external`, given back outside Meteroid (a transfer), recorded
 * as done.
 */
export const RefundMethod = {
  PaymentMethod: "payment_method",
  External: "external",
} as const;
export type RefundMethod = (typeof RefundMethod)[keyof typeof RefundMethod];

/** Converts `RefundMethod` values from (`parse`) and to (`serialize`) their JSON form. */
export const RefundMethodSerializer = {
  parse(json: any, path = "$"): RefundMethod {
    return decodeString(json, path) as RefundMethod;
  },

  serialize(value: RefundMethod | (string & {})): any {
    return value;
  },
};
