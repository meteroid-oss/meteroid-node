// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type OfferAddOnGrantInput,
  OfferAddOnGrantInputSerializer,
} from "./offerAddOnGrantInput.js";
import {
  type OfferCreditGrantInput,
  OfferCreditGrantInputSerializer,
} from "./offerCreditGrantInput.js";
import {
  type OfferDiscountGrantInput,
  OfferDiscountGrantInputSerializer,
} from "./offerDiscountGrantInput.js";
import {
  type OfferEntitlementGrantInput,
  OfferEntitlementGrantInputSerializer,
} from "./offerEntitlementGrantInput.js";

export interface OfferGrantInputDiscount extends OfferDiscountGrantInput {
  type: "discount";
}
export interface OfferGrantInputCredit extends OfferCreditGrantInput {
  type: "credit";
}
export interface OfferGrantInputEntitlement extends OfferEntitlementGrantInput {
  type: "entitlement";
}
export interface OfferGrantInputAddOn extends OfferAddOnGrantInput {
  type: "add_on";
}

/**
 * A grant written: a `discount`, promotional `credit`, an `entitlement` or an `add_on`, naming
 * features and add-ons by code or id.
 */
export type OfferGrantInput =
  | OfferGrantInputDiscount
  | OfferGrantInputCredit
  | OfferGrantInputEntitlement
  | OfferGrantInputAddOn;

/** Converts `OfferGrantInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantInputSerializer = {
  parse(json: any, path = "$"): OfferGrantInput {
    decodeObject(json, path);
    switch (json["type"]) {
      case "discount":
        return {
          ...OfferDiscountGrantInputSerializer.parse(json, path),
          type: "discount",
        };
      case "credit":
        return {
          ...OfferCreditGrantInputSerializer.parse(json, path),
          type: "credit",
        };
      case "entitlement":
        return {
          ...OfferEntitlementGrantInputSerializer.parse(json, path),
          type: "entitlement",
        };
      case "add_on":
        return {
          ...OfferAddOnGrantInputSerializer.parse(json, path),
          type: "add_on",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: OfferGrantInput): any {
    switch (value.type) {
      case "discount":
        return {
          ...OfferDiscountGrantInputSerializer.serialize(value),
          type: "discount",
        };
      case "credit":
        return {
          ...OfferCreditGrantInputSerializer.serialize(value),
          type: "credit",
        };
      case "entitlement":
        return {
          ...OfferEntitlementGrantInputSerializer.serialize(value),
          type: "entitlement",
        };
      case "add_on":
        return {
          ...OfferAddOnGrantInputSerializer.serialize(value),
          type: "add_on",
        };
      default:
        return value;
    }
  },
};
