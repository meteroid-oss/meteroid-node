// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a card's rates are in: `money` (the default), a rate per currency on each key;
 * `credit_unit`, rates in the card's `credit_unit`.
 */
export const DenominationInput = {
  Money: "money",
  CreditUnit: "credit_unit",
} as const;
export type DenominationInput =
  (typeof DenominationInput)[keyof typeof DenominationInput];

/** Converts `DenominationInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const DenominationInputSerializer = {
  parse(json: any, path = "$"): DenominationInput {
    return decodeString(json, path) as DenominationInput;
  },

  serialize(value: DenominationInput | (string & {})): any {
    return value;
  },
};
