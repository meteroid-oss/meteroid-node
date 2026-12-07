// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Whom an offer is given once: once per `offer`, per `plan`, per `product_family` (a customer's
 * subscriptions to any plan of the family), or `unlimited`.
 */
export const OfferOncePer = {
  Offer: "offer",
  Plan: "plan",
  ProductFamily: "product_family",
  Unlimited: "unlimited",
} as const;
export type OfferOncePer =
  | (typeof OfferOncePer)[keyof typeof OfferOncePer]
  | (string & {});

/** Converts `OfferOncePer` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferOncePerSerializer = {
  parse(json: any, path = "$"): OfferOncePer {
    return decodeString(json, path);
  },

  serialize(value: OfferOncePer): any {
    return value;
  },
};
