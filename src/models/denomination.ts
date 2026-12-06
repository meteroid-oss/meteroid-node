// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a card's rates are in: `money`, a rate per currency on each key; `credit_unit`, rates in
 * the card's one credit unit.
 */
export const Denomination = {
  Money: "money",
  CreditUnit: "credit_unit",
} as const;
export type Denomination =
  | (typeof Denomination)[keyof typeof Denomination]
  | (string & {});

/** Converts `Denomination` values from (`parse`) and to (`serialize`) their JSON form. */
export const DenominationSerializer = {
  parse(json: any, path = "$"): Denomination {
    return decodeString(json, path);
  },

  serialize(value: Denomination): any {
    return value;
  },
};
