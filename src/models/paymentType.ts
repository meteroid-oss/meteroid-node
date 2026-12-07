// this file is @generated
import { decodeString } from "../decode.js";
/** `payment`, money received for the invoice; `refund`, money given back from a payment. */
export const PaymentType = {
  Payment: "payment",
  Refund: "refund",
} as const;
export type PaymentType = (typeof PaymentType)[keyof typeof PaymentType] | (string & {});

/** Converts `PaymentType` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentTypeSerializer = {
  parse(json: any, path = "$"): PaymentType {
    return decodeString(json, path);
  },

  serialize(value: PaymentType): any {
    return value;
  },
};
