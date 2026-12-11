// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How events write amounts of money: in whole units (`19.99`), or in the minor unit of the
 * subscription's currency, whatever its number of decimals (`1999` is 19.99 USD, 1999 JPY or
 * 1.999 BHD).
 */
export const AmountsIn = {
  WholeUnits: "whole_units",
  MinorUnits: "minor_units",
} as const;
export type AmountsIn = (typeof AmountsIn)[keyof typeof AmountsIn] | (string & {});

/** Converts `AmountsIn` values from (`parse`) and to (`serialize`) their JSON form. */
export const AmountsInSerializer = {
  parse(json: any, path = "$"): AmountsIn {
    return decodeString(json, path);
  },

  serialize(value: AmountsIn): any {
    return value;
  },
};
