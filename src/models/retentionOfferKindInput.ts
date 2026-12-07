// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a customer leaving is offered to stay: `coupon`, a discount; `plan_change`, another plan;
 * `catalog_offer`, an offer of the catalog; `contact`, a call from the team.
 */
export const RetentionOfferKindInput = {
  Coupon: "coupon",
  PlanChange: "plan_change",
  Contact: "contact",
  CatalogOffer: "catalog_offer",
} as const;
export type RetentionOfferKindInput =
  (typeof RetentionOfferKindInput)[keyof typeof RetentionOfferKindInput];

/** Converts `RetentionOfferKindInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionOfferKindInputSerializer = {
  parse(json: any, path = "$"): RetentionOfferKindInput {
    return decodeString(json, path) as RetentionOfferKindInput;
  },

  serialize(value: RetentionOfferKindInput | (string & {})): any {
    return value;
  },
};
