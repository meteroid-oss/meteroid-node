// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type AttributedToCustomerVariant,
  AttributedToCustomerVariantSerializer,
} from "./attributedToCustomerVariant.js";
import {
  type AttributedToTypeVariant,
  AttributedToTypeVariantSerializer,
} from "./attributedToTypeVariant.js";

export interface AttributedToCustomer extends AttributedToCustomerVariant {
  kind: "customer";
}
export interface AttributedToType extends AttributedToTypeVariant {
  kind: "type";
}

/**
 * `customer`: the customer's own subscriptions bill every event. `type`: the subscriptions of the
 * resource whose key the event carries (`property`, else the type's keys, canonical first) bill
 * it; events naming no subscribed resource go to the customer's own subscriptions.
 */
export type AttributedTo = AttributedToCustomer | AttributedToType;

/** Converts `AttributedTo` values from (`parse`) and to (`serialize`) their JSON form. */
export const AttributedToSerializer = {
  parse(json: any, path = "$"): AttributedTo {
    decodeObject(json, path);
    switch (json["kind"]) {
      case "customer":
        return {
          ...AttributedToCustomerVariantSerializer.parse(json, path),
          kind: "customer",
        };
      case "type":
        return {
          ...AttributedToTypeVariantSerializer.parse(json, path),
          kind: "type",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: AttributedTo): any {
    switch (value.kind) {
      case "customer":
        return {
          ...AttributedToCustomerVariantSerializer.serialize(value),
          kind: "customer",
        };
      case "type":
        return {
          ...AttributedToTypeVariantSerializer.serialize(value),
          kind: "type",
        };
      default:
        return value;
    }
  },
};
