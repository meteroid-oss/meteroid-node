// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Which subscriptions promotional credit pays: any of the `customer`'s, or only the
 * `subscription` it is given on, ending with it.
 */
export const CreditScope = {
  Customer: "customer",
  Subscription: "subscription",
} as const;
export type CreditScope = (typeof CreditScope)[keyof typeof CreditScope] | (string & {});

/** Converts `CreditScope` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditScopeSerializer = {
  parse(json: any, path = "$"): CreditScope {
    return decodeString(json, path);
  },

  serialize(value: CreditScope): any {
    return value;
  },
};
