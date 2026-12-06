// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The plan's start offer, asked explicitly: refused when the customer already had it. */
export interface OfferOfThePlan {
  /** `plan`: names this variant of `SubscriptionOfferInput`. */
  type: "plan";
}

/** Converts `OfferOfThePlan` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferOfThePlanSerializer = {
  parse(json: any, path = "$"): OfferOfThePlan {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "plan")
          : "plan",
    };
  },

  serialize(value: OfferOfThePlan): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "plan",
    };
  },
};
