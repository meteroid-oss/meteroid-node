// this file is @generated
import { decodeObject } from "../decode.js";
import { type OfferAddOnGrant, OfferAddOnGrantSerializer } from "./offerAddOnGrant.js";
import { type OfferCreditGrant, OfferCreditGrantSerializer } from "./offerCreditGrant.js";
import {
  type OfferDiscountGrant,
  OfferDiscountGrantSerializer,
} from "./offerDiscountGrant.js";
import {
  type OfferEntitlementGrant,
  OfferEntitlementGrantSerializer,
} from "./offerEntitlementGrant.js";

export interface OfferGrantDiscount extends OfferDiscountGrant {
  type: "discount";
}
export interface OfferGrantCredit extends OfferCreditGrant {
  type: "credit";
}
export interface OfferGrantEntitlement extends OfferEntitlementGrant {
  type: "entitlement";
}
export interface OfferGrantAddOn extends OfferAddOnGrant {
  type: "add_on";
}

/**
 * What an offer gives, for a window: a `discount`, promotional `credit`, an `entitlement` or an
 * `add_on`.
 */
export type OfferGrant =
  | OfferGrantDiscount
  | OfferGrantCredit
  | OfferGrantEntitlement
  | OfferGrantAddOn;

/** Converts `OfferGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantSerializer = {
  parse(json: any, path = "$"): OfferGrant {
    decodeObject(json, path);
    switch (json["type"]) {
      case "discount":
        return {
          ...OfferDiscountGrantSerializer.parse(json, path),
          type: "discount",
        };
      case "credit":
        return {
          ...OfferCreditGrantSerializer.parse(json, path),
          type: "credit",
        };
      case "entitlement":
        return {
          ...OfferEntitlementGrantSerializer.parse(json, path),
          type: "entitlement",
        };
      case "add_on":
        return {
          ...OfferAddOnGrantSerializer.parse(json, path),
          type: "add_on",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: OfferGrant): any {
    switch (value.type) {
      case "discount":
        return {
          ...OfferDiscountGrantSerializer.serialize(value),
          type: "discount",
        };
      case "credit":
        return {
          ...OfferCreditGrantSerializer.serialize(value),
          type: "credit",
        };
      case "entitlement":
        return {
          ...OfferEntitlementGrantSerializer.serialize(value),
          type: "entitlement",
        };
      case "add_on":
        return {
          ...OfferAddOnGrantSerializer.serialize(value),
          type: "add_on",
        };
      default:
        return value;
    }
  },
};
