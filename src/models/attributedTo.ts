// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type CustomerAttribution,
  CustomerAttributionSerializer,
} from "./customerAttribution.js";
import {
  type ResourceTypeAttribution,
  ResourceTypeAttributionSerializer,
} from "./resourceTypeAttribution.js";

export interface AttributedToCustomer extends CustomerAttribution {
  type: "customer";
}
export interface AttributedToResourceType extends ResourceTypeAttribution {
  type: "resource_type";
}

/**
 * Whose subscriptions bill the metric's events. `customer`: the customer's own. `resource_type`:
 * the subscriptions of the resource whose key the event carries (`property`, else the type's
 * keys, canonical first); an event naming no subscribed resource goes to the customer's own.
 */
export type AttributedTo = AttributedToCustomer | AttributedToResourceType;

/** Converts `AttributedTo` values from (`parse`) and to (`serialize`) their JSON form. */
export const AttributedToSerializer = {
  parse(json: any, path = "$"): AttributedTo {
    decodeObject(json, path);
    switch (json["type"]) {
      case "customer":
        return {
          ...CustomerAttributionSerializer.parse(json, path),
          type: "customer",
        };
      case "resource_type":
        return {
          ...ResourceTypeAttributionSerializer.parse(json, path),
          type: "resource_type",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: AttributedTo): any {
    switch (value.type) {
      case "customer":
        return {
          ...CustomerAttributionSerializer.serialize(value),
          type: "customer",
        };
      case "resource_type":
        return {
          ...ResourceTypeAttributionSerializer.serialize(value),
          type: "resource_type",
        };
      default:
        return value;
    }
  },
};
