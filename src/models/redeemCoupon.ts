// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A coupon's code redeemed on a running subscription. */
export interface RedeemCoupon {
  /** The coupon's id (`cou_…`), else its code. */
  coupon: string;
}

/** Converts `RedeemCoupon` values from (`parse`) and to (`serialize`) their JSON form. */
export const RedeemCouponSerializer = {
  parse(json: any, path = "$"): RedeemCoupon {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["coupon"]),
      coupon: decodeString(json["coupon"], path, "coupon"),
    };
  },

  serialize(value: RedeemCoupon): any {
    return {
      ...extraProperties(value, ["coupon"]),
      coupon: value.coupon,
    };
  },
};
