// this file is @generated
import { decodeString } from "../decode.js";
/** How an offer came to a subscription. */
export const OfferApplicationSource = {
  Plan: "PLAN",
  Catalog: "CATALOG",
  Coupon: "COUPON",
  Retention: "RETENTION",
  Quote: "QUOTE",
} as const;
export type OfferApplicationSource =
  (typeof OfferApplicationSource)[keyof typeof OfferApplicationSource];

/** Converts `OfferApplicationSource` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferApplicationSourceSerializer = {
  parse(json: any, path = "$"): OfferApplicationSource {
    return decodeString(json, path) as OfferApplicationSource;
  },

  serialize(value: OfferApplicationSource | (string & {})): any {
    return value;
  },
};
