// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type CouponRef, CouponRefSerializer } from "./couponRef.js";
import {
  type OfferGrantSourceType,
  OfferGrantSourceTypeSerializer,
} from "./offerGrantSourceType.js";
import { type OfferRef, OfferRefSerializer } from "./offerRef.js";
/** Where a subscription's grant came from: the offer applied, and the coupon whose code gave it. */
export interface OfferGrantSource {
  /** The coupon redeemed; null when no code gave it. */
  coupon: CouponRef | null;
  offer: OfferRef;
  type: OfferGrantSourceType;
}

/** Converts `OfferGrantSource` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantSourceSerializer = {
  parse(json: any, path = "$"): OfferGrantSource {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["coupon", "offer", "type"]),
      coupon:
        json["coupon"] != null
          ? CouponRefSerializer.parse(json["coupon"], decodePath(path, "coupon"))
          : json["coupon"],
      offer: OfferRefSerializer.parse(json["offer"], decodePath(path, "offer")),
      type: OfferGrantSourceTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: OfferGrantSource): any {
    return {
      ...extraProperties(value, ["coupon", "offer", "type"]),
      coupon:
        value.coupon != null ? CouponRefSerializer.serialize(value.coupon) : value.coupon,
      offer: OfferRefSerializer.serialize(value.offer),
      type: OfferGrantSourceTypeSerializer.serialize(value.type),
    };
  },
};
