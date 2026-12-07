// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** No offer: no grants, and a trial only when `trial` asks one. */
export interface NoOffer {
  /** `none`: names this variant of `SubscriptionOfferInput`. */
  type: "none";
}

/** Converts `NoOffer` values from (`parse`) and to (`serialize`) their JSON form. */
export const NoOfferSerializer = {
  parse(json: any, path = "$"): NoOffer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "none")
          : "none",
    };
  },

  serialize(value: NoOffer): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "none",
    };
  },
};
