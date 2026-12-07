// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath } from "../decode.js";
import { type CouponRef, CouponRefSerializer } from "./couponRef.js";
import { type CouponRefusal, CouponRefusalSerializer } from "./couponRefusal.js";
import { type OfferRef, OfferRefSerializer } from "./offerRef.js";
/** Whether a code would be redeemed, what it names and gives, or why it is refused. */
export interface CouponCheck {
  /** The coupon the code names; null when it names none. */
  coupon: CouponRef | null;
  /** The catalog offer the coupon gives; null for a coupon with a discount of its own. */
  offer: OfferRef | null;
  /** Null when `valid`. */
  refusal: CouponRefusal | null;
  valid: boolean;
}

/** Converts `CouponCheck` values from (`parse`) and to (`serialize`) their JSON form. */
export const CouponCheckSerializer = {
  parse(json: any, path = "$"): CouponCheck {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["coupon", "offer", "refusal", "valid"]),
      coupon:
        json["coupon"] != null
          ? CouponRefSerializer.parse(json["coupon"], decodePath(path, "coupon"))
          : json["coupon"],
      offer:
        json["offer"] != null
          ? OfferRefSerializer.parse(json["offer"], decodePath(path, "offer"))
          : json["offer"],
      refusal:
        json["refusal"] != null
          ? CouponRefusalSerializer.parse(json["refusal"], decodePath(path, "refusal"))
          : json["refusal"],
      valid: decodeBoolean(json["valid"], path, "valid"),
    };
  },

  serialize(value: CouponCheck): any {
    return {
      ...extraProperties(value, ["coupon", "offer", "refusal", "valid"]),
      coupon:
        value.coupon != null ? CouponRefSerializer.serialize(value.coupon) : value.coupon,
      offer:
        value.offer != null ? OfferRefSerializer.serialize(value.offer) : value.offer,
      refusal:
        value.refusal != null
          ? CouponRefusalSerializer.serialize(value.refusal)
          : value.refusal,
      valid: value.valid,
    };
  },
};
