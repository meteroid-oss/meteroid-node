// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `pay_` and base62. */
export type PaymentTransactionId = string;

/** Converts `PaymentTransactionId` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentTransactionIdSerializer = {
  parse(json: any, path = "$"): PaymentTransactionId {
    return decodeString(json, path);
  },

  serialize(value: PaymentTransactionId): any {
    return value;
  },
};
