// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A share of the amount the metric sums (payment volume), in major units of the price currency. */
export interface PercentagePricing {
  /** "2.9" for 2.9%. */
  percent: string;
  type: "PERCENTAGE";
}

/** Converts `PercentagePricing` values from (`parse`) and to (`serialize`) their JSON form. */
export const PercentagePricingSerializer = {
  parse(json: any, path = "$"): PercentagePricing {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["percent", "type"]),
      percent: decodeString(json["percent"], path, "percent"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "PERCENTAGE")
          : "PERCENTAGE",
    };
  },

  serialize(value: PercentagePricing): any {
    return {
      ...extraProperties(value, ["percent", "type"]),
      percent: value.percent,
      type: value.type ?? "PERCENTAGE",
    };
  },
};
