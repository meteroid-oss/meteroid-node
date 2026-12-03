// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Usage rated by a rate card's entries in force each day, each rate scaled by `multiplier`. */
export interface RateCardPricing {
  multiplier?: string | null | undefined;
  rateCardId: string;
  type: "RATE_CARD";
}

/** Converts `RateCardPricing` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateCardPricingSerializer = {
  parse(json: any, path = "$"): RateCardPricing {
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

  serialize(value: RateCardPricing): any {
    return {
      ...extraProperties(value, ["multiplier", "rateCardId", "type"]),
      multiplier: value.multiplier,
      rate_card_id: value.rateCardId,
      type: value.type ?? "RATE_CARD",
    };
  },
};
