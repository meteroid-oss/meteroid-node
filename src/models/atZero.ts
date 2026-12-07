// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What usage priced in a credit unit does once the customer's credit in it runs out, in the
 * words of a feature's `at_limit`.
 */
export const AtZero = {
  DenyNew: "deny_new",
  AllowAndBill: "allow_and_bill",
} as const;
export type AtZero = (typeof AtZero)[keyof typeof AtZero] | (string & {});

/** Converts `AtZero` values from (`parse`) and to (`serialize`) their JSON form. */
export const AtZeroSerializer = {
  parse(json: any, path = "$"): AtZero {
    return decodeString(json, path);
  },

  serialize(value: AtZero): any {
    return value;
  },
};
