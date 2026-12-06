// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A percentage off each invoice it discounts. */
export interface PercentageDiscount {
  /** Above 0, at most 100: `"20"` is 20%. */
  percent: string;
  /** `percentage`: names this variant of `CouponDiscount`. */
  type: "percentage";
}

/** Converts `PercentageDiscount` values from (`parse`) and to (`serialize`) their JSON form. */
export const PercentageDiscountSerializer = {
  parse(json: any, path = "$"): PercentageDiscount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["percent", "type"]),
      percent: decodeString(json["percent"], path, "percent"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "percentage")
          : "percentage",
    };
  },

  serialize(value: PercentageDiscount): any {
    return {
      ...extraProperties(value, ["percent", "type"]),
      percent: value.percent,
      type: value.type ?? "percentage",
    };
  },
};
