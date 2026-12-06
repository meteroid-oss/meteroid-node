// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a quote's charge comes from: `plan` its plan's (its price the plan's, overridden or
 * discounted); `add_on` an add-on's; `added` added to this quote beside its plan.
 */
export const QuoteChargeOrigin = {
  Plan: "plan",
  AddOn: "add_on",
  Added: "added",
} as const;
export type QuoteChargeOrigin =
  | (typeof QuoteChargeOrigin)[keyof typeof QuoteChargeOrigin]
  | (string & {});

/** Converts `QuoteChargeOrigin` values from (`parse`) and to (`serialize`) their JSON form. */
export const QuoteChargeOriginSerializer = {
  parse(json: any, path = "$"): QuoteChargeOrigin {
    return decodeString(json, path);
  },

  serialize(value: QuoteChargeOrigin): any {
    return value;
  },
};
