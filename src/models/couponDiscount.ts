// this file is @generated
import { decodeObject } from "../decode.js";
import { type CreditDiscount, CreditDiscountSerializer } from "./creditDiscount.js";
import { type FixedDiscount, FixedDiscountSerializer } from "./fixedDiscount.js";
import {
  type PercentageDiscount,
  PercentageDiscountSerializer,
} from "./percentageDiscount.js";

export interface CouponDiscountPercentage extends PercentageDiscount {
  type: "percentage";
}
export interface CouponDiscountFixed extends FixedDiscount {
  type: "fixed";
}
export interface CouponDiscountCredit extends CreditDiscount {
  type: "credit";
}

/**
 * What a coupon takes off: a `percentage` or a `fixed` amount off each invoice it discounts (the
 * subscription's period invoices, never a change's adjustment invoice: an add-on, seats or a
 * plan change bought mid-period), or promotional `credit` added to the customer's balance.
 */
export type CouponDiscount =
  | CouponDiscountPercentage
  | CouponDiscountFixed
  | CouponDiscountCredit;

/** Converts `CouponDiscount` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponDiscountSerializer = {
  parse(json: any, path = "$"): CouponDiscount {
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
      case "credit":
        return {
          ...CreditDiscountSerializer.parse(json, path),
          type: "credit",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: CouponDiscount): any {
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
      case "credit":
        return {
          ...CreditDiscountSerializer.serialize(value),
          type: "credit",
        };
      default:
        return value;
    }
  },
};
