// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";

export interface RateCardPlanPricing {
  multiplier?: string | null | undefined;
  rateCardId: string;
  type: "RATE_CARD";
}

/** Converts `RateCardPlanPricing` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateCardPlanPricingSerializer = {
  parse(json: any, path = "$"): RateCardPlanPricing {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["multiplier", "rate_card_id", "type"]),
      multiplier:
        json["multiplier"] != null
          ? decodeString(json["multiplier"], path, "multiplier")
          : json["multiplier"],
      rateCardId: decodeString(json["rate_card_id"], path, "rate_card_id"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "RATE_CARD")
          : "RATE_CARD",
    };
  },

  serialize(value: RateCardPlanPricing): any {
    return {
      ...extraProperties(value, ["multiplier", "rateCardId", "type"]),
      multiplier: value.multiplier,
      rate_card_id: value.rateCardId,
      type: value.type ?? "RATE_CARD",
    };
  },
};
