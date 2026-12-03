// this file is @generated
import { decodeString } from "../decode.js";

export const RetentionOfferKind = {
  Coupon: "COUPON",
  PlanChange: "PLAN_CHANGE",
  Contact: "CONTACT",
  CatalogOffer: "CATALOG_OFFER",
} as const;
export type RetentionOfferKind =
  (typeof RetentionOfferKind)[keyof typeof RetentionOfferKind];

/** Converts `RetentionOfferKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionOfferKindSerializer = {
  parse(json: any, path = "$"): RetentionOfferKind {
    return decodeString(json, path) as RetentionOfferKind;
  },

  serialize(value: RetentionOfferKind | (string & {})): any {
    return value;
  },
};
