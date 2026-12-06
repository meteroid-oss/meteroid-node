// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The customer's subscriptions bill the usage, whatever resource an event names. */
export interface CustomerAttribution {
  /** `customer`: names this variant of `AttributedTo`. */
  type: "customer";
}

/** Converts `CustomerAttribution` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerAttributionSerializer = {
  parse(json: any, path = "$"): CustomerAttribution {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "customer")
          : "customer",
    };
  },

  serialize(value: CustomerAttribution): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "customer",
    };
  },
};
