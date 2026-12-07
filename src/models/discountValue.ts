// this file is @generated
import { decodeObject } from "../decode.js";
import { type FixedDiscount, FixedDiscountSerializer } from "./fixedDiscount.js";
import {
  type PercentageDiscount,
  PercentageDiscountSerializer,
} from "./percentageDiscount.js";

export interface DiscountValuePercentage extends PercentageDiscount {
  type: "percentage";
}
export interface DiscountValueFixed extends FixedDiscount {
  type: "fixed";
}

/** What a discount takes off each invoice: a `percentage`, or a `fixed` amount. */
export type DiscountValue = DiscountValuePercentage | DiscountValueFixed;

/** Converts `DiscountValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const DiscountValueSerializer = {
  parse(json: any, path = "$"): DiscountValue {
    decodeObject(json, path);
    switch (json["type"]) {
      case "percentage":
        return {
          ...PercentageDiscountSerializer.parse(json, path),
          type: "percentage",
        };
      case "fixed":
        return {
          ...FixedDiscountSerializer.parse(json, path),
          type: "fixed",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: DiscountValue): any {
    switch (value.type) {
      case "percentage":
        return {
          ...PercentageDiscountSerializer.serialize(value),
          type: "percentage",
        };
      case "fixed":
        return {
          ...FixedDiscountSerializer.serialize(value),
          type: "fixed",
        };
      default:
        return value;
    }
  },
};
