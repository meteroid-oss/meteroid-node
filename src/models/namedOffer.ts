// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A catalog offer in place of the plan's: refused when the customer already had it. */
export interface NamedOffer {
  /** The offer, by code or id. */
  offer: string;
  /** `offer`: names this variant of `SubscriptionOfferInput`. */
  type: "offer";
}

/** Converts `NamedOffer` values from (`parse`) and to (`serialize`) their JSON form. */
export const NamedOfferSerializer = {
  parse(json: any, path = "$"): NamedOffer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["offer", "type"]),
      offer: decodeString(json["offer"], path, "offer"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "offer")
          : "offer",
    };
  },

  serialize(value: NamedOffer): any {
    return {
      ...extraProperties(value, ["offer", "type"]),
      offer: value.offer,
      type: value.type ?? "offer",
    };
  },
};
