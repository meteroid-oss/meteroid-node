// this file is @generated
import { decodeString } from "../decode.js";
/**
 * `paid` credit was bought and applies after tax, like a payment; `promotional` credit was given
 * and applies before tax, like a discount.
 */
export const GrantType = {
  Paid: "paid",
  Promotional: "promotional",
} as const;
export type GrantType = (typeof GrantType)[keyof typeof GrantType] | (string & {});

/** Converts `GrantType` values from (`parse`) and to (`serialize`) their JSON form. */
export const GrantTypeSerializer = {
  parse(json: any, path = "$"): GrantType {
    return decodeString(json, path);
  },

  serialize(value: GrantType): any {
    return value;
  },
};
