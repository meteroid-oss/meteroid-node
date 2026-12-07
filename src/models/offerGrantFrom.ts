// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a grant's window counts from: `start` the subscription's start, its trial's first day
 * when it has one; `billing_start` when billing starts, a free trial's end.
 */
export const OfferGrantFrom = {
  Start: "start",
  BillingStart: "billing_start",
} as const;
export type OfferGrantFrom =
  | (typeof OfferGrantFrom)[keyof typeof OfferGrantFrom]
  | (string & {});

/** Converts `OfferGrantFrom` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantFromSerializer = {
  parse(json: any, path = "$"): OfferGrantFrom {
    return decodeString(json, path);
  },

  serialize(value: OfferGrantFrom): any {
    return value;
  },
};
