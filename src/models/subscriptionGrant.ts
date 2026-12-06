// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type SubscriptionAddOnGrant,
  SubscriptionAddOnGrantSerializer,
} from "./subscriptionAddOnGrant.js";
import {
  type SubscriptionCreditGrant,
  SubscriptionCreditGrantSerializer,
} from "./subscriptionCreditGrant.js";
import {
  type SubscriptionDiscountGrant,
  SubscriptionDiscountGrantSerializer,
} from "./subscriptionDiscountGrant.js";
import {
  type SubscriptionEntitlementGrant,
  SubscriptionEntitlementGrantSerializer,
} from "./subscriptionEntitlementGrant.js";

export interface SubscriptionGrantDiscount extends SubscriptionDiscountGrant {
  type: "discount";
}
export interface SubscriptionGrantCredit extends SubscriptionCreditGrant {
  type: "credit";
}
export interface SubscriptionGrantEntitlement extends SubscriptionEntitlementGrant {
  type: "entitlement";
}
export interface SubscriptionGrantAddOn extends SubscriptionAddOnGrant {
  type: "add_on";
}

/**
 * A grant of an offer applied to the subscription: what it gives (as its offer's grant), its
 * dates there, where it came from and the row it wrote.
 */
export type SubscriptionGrant =
  | SubscriptionGrantDiscount
  | SubscriptionGrantCredit
  | SubscriptionGrantEntitlement
  | SubscriptionGrantAddOn;

/** Converts `SubscriptionGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionGrantSerializer = {
  parse(json: any, path = "$"): SubscriptionGrant {
    decodeObject(json, path);
    switch (json["type"]) {
      case "discount":
        return {
          ...SubscriptionDiscountGrantSerializer.parse(json, path),
          type: "discount",
        };
      case "credit":
        return {
          ...SubscriptionCreditGrantSerializer.parse(json, path),
          type: "credit",
        };
      case "entitlement":
        return {
          ...SubscriptionEntitlementGrantSerializer.parse(json, path),
          type: "entitlement",
        };
      case "add_on":
        return {
          ...SubscriptionAddOnGrantSerializer.parse(json, path),
          type: "add_on",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: SubscriptionGrant): any {
    switch (value.type) {
      case "discount":
        return {
          ...SubscriptionDiscountGrantSerializer.serialize(value),
          type: "discount",
        };
      case "credit":
        return {
          ...SubscriptionCreditGrantSerializer.serialize(value),
          type: "credit",
        };
      case "entitlement":
        return {
          ...SubscriptionEntitlementGrantSerializer.serialize(value),
          type: "entitlement",
        };
      case "add_on":
        return {
          ...SubscriptionAddOnGrantSerializer.serialize(value),
          type: "add_on",
        };
      default:
        return value;
    }
  },
};
