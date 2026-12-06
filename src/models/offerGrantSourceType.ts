// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How an offer came to the subscription: `plan` its plan's start offer; `catalog` a catalog
 * offer named for it; `coupon` a coupon's code; `retention` the cancel flow; `quote` the quote
 * it was converted from.
 */
export const OfferGrantSourceType = {
  Plan: "plan",
  Catalog: "catalog",
  Coupon: "coupon",
  Retention: "retention",
  Quote: "quote",
  Phase: "phase",
} as const;
export type OfferGrantSourceType =
  | (typeof OfferGrantSourceType)[keyof typeof OfferGrantSourceType]
  | (string & {});

/** Converts `OfferGrantSourceType` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantSourceTypeSerializer = {
  parse(json: any, path = "$"): OfferGrantSourceType {
    return decodeString(json, path);
  },

  serialize(value: OfferGrantSourceType): any {
    return value;
  },
};
