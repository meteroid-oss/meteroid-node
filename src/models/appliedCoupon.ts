// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AppliedCouponId, AppliedCouponIdSerializer } from "./appliedCouponId.js";
import {
  type AppliedCouponStatus,
  AppliedCouponStatusSerializer,
} from "./appliedCouponStatus.js";
import { type CouponRef, CouponRefSerializer } from "./couponRef.js";
import { type Duration, DurationSerializer } from "./duration.js";
import { type OfferRef, OfferRefSerializer } from "./offerRef.js";
/**
 * A code redeemed on the subscription. A code with its own discount carries the discount as it
 * was redeemed (`id`, `duration`, its dates and `applied_count`); a code giving a catalog offer
 * names the offer, its grants carrying what it gives (`grants`).
 */
export interface AppliedCoupon {
  /** Invoices it discounted; absent before the first. */
  appliedCount?: number | undefined;
  /** The coupon whose code was redeemed. */
  coupon: CouponRef;
  /**
   * How long it discounts, as redeemed (an edit of the coupon reaches later redemptions
   * only); absent for credit and for a code giving an offer.
   */
  duration?: Duration | undefined;
  /** Exclusive: the day it stops discounting, for one lasting months. */
  endDate?: string | undefined;
  /**
   * The redemption of a code with its own discount, as a grant's `applied_coupon` names
   * one; absent for a code giving a catalog offer.
   */
  id?: AppliedCouponId | undefined;
  /** The catalog offer the code gives; absent for a code with its own discount. */
  offer?: OfferRef | undefined;
  /** When the code was redeemed. */
  redeemedAt: Date;
  /** The first day of the first period it discounts. */
  startDate?: string | undefined;
  /** Where the redemption stands. */
  status: AppliedCouponStatus;
}

/** Converts `AppliedCoupon` values from (`parse`) and to (`serialize`) their JSON form. */
export const AppliedCouponSerializer = {
  parse(json: any, path = "$"): AppliedCoupon {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applied_count",
        "coupon",
        "duration",
        "end_date",
        "id",
        "offer",
        "redeemed_at",
        "start_date",
        "status",
      ]),
      appliedCount:
        json["applied_count"] != null
          ? decodeInteger(json["applied_count"], path, "applied_count")
          : undefined,
      coupon: CouponRefSerializer.parse(json["coupon"], decodePath(path, "coupon")),
      duration:
        json["duration"] != null
          ? DurationSerializer.parse(json["duration"], decodePath(path, "duration"))
          : undefined,
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : undefined,
      id:
        json["id"] != null
          ? AppliedCouponIdSerializer.parse(json["id"], decodePath(path, "id"))
          : undefined,
      offer:
        json["offer"] != null
          ? OfferRefSerializer.parse(json["offer"], decodePath(path, "offer"))
          : undefined,
      redeemedAt: decodeDateTime(json["redeemed_at"], path, "redeemed_at"),
      startDate:
        json["start_date"] != null
          ? decodeString(json["start_date"], path, "start_date")
          : undefined,
      status: AppliedCouponStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
    };
  },

  serialize(value: AppliedCoupon): any {
    return {
      ...extraProperties(value, [
        "appliedCount",
        "coupon",
        "duration",
        "endDate",
        "id",
        "offer",
        "redeemedAt",
        "startDate",
        "status",
      ]),
      applied_count: value.appliedCount,
      coupon: CouponRefSerializer.serialize(value.coupon),
      duration:
        value.duration != null ? DurationSerializer.serialize(value.duration) : undefined,
      end_date: value.endDate,
      id: value.id != null ? AppliedCouponIdSerializer.serialize(value.id) : undefined,
      offer: value.offer != null ? OfferRefSerializer.serialize(value.offer) : undefined,
      redeemed_at: value.redeemedAt,
      start_date: value.startDate,
      status: AppliedCouponStatusSerializer.serialize(value.status),
    };
  },
};
