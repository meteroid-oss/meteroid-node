// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AddOnRef, AddOnRefSerializer } from "./addOnRef.js";
import { type AppliedCouponId, AppliedCouponIdSerializer } from "./appliedCouponId.js";
import { type DiscountValue, DiscountValueSerializer } from "./discountValue.js";
import { type GrantDates, GrantDatesSerializer } from "./grantDates.js";
import { type OfferGrantId, OfferGrantIdSerializer } from "./offerGrantId.js";
import { type OfferGrantSource, OfferGrantSourceSerializer } from "./offerGrantSource.js";
import { type OfferGrantWindow, OfferGrantWindowSerializer } from "./offerGrantWindow.js";
import {
  type SubscriptionGrantStatus,
  SubscriptionGrantStatusSerializer,
} from "./subscriptionGrantStatus.js";
/** A discount grant on the subscription, billed through its coupon redemption. */
export interface SubscriptionDiscountGrant {
  /** Only these add-ons' lines; the whole invoice when empty. */
  addOns: AddOnRef[];
  appliedAt: Date;
  /** The coupon redemption it bills through. */
  appliedCoupon: AppliedCouponId;
  dates: GrantDates;
  discount: DiscountValue;
  /** The offer's grant. */
  id: OfferGrantId;
  source: OfferGrantSource;
  status: SubscriptionGrantStatus;
  /** `discount`: names this variant of `SubscriptionGrant`. */
  type: "discount";
  window: OfferGrantWindow;
}

/** Converts `SubscriptionDiscountGrant` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionDiscountGrantSerializer = {
  parse(json: any, path = "$"): SubscriptionDiscountGrant {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_ons",
        "applied_at",
        "applied_coupon",
        "dates",
        "discount",
        "id",
        "source",
        "status",
        "type",
        "window",
      ]),
      addOns: decodeList(
        json["add_ons"],
        path,
        "add_ons",
        (item: any, p: string, i: number) =>
          AddOnRefSerializer.parse(item, decodePath(p, i))
      ),
      appliedAt: decodeDateTime(json["applied_at"], path, "applied_at"),
      appliedCoupon: AppliedCouponIdSerializer.parse(
        json["applied_coupon"],
        decodePath(path, "applied_coupon")
      ),
      dates: GrantDatesSerializer.parse(json["dates"], decodePath(path, "dates")),
      discount: DiscountValueSerializer.parse(
        json["discount"],
        decodePath(path, "discount")
      ),
      id: OfferGrantIdSerializer.parse(json["id"], decodePath(path, "id")),
      source: OfferGrantSourceSerializer.parse(
        json["source"],
        decodePath(path, "source")
      ),
      status: SubscriptionGrantStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "discount")
          : "discount",
      window: OfferGrantWindowSerializer.parse(
        json["window"],
        decodePath(path, "window")
      ),
    };
  },

  serialize(value: SubscriptionDiscountGrant): any {
    return {
      ...extraProperties(value, [
        "addOns",
        "appliedAt",
        "appliedCoupon",
        "dates",
        "discount",
        "id",
        "source",
        "status",
        "type",
        "window",
      ]),
      add_ons: value.addOns.map((item: any) => AddOnRefSerializer.serialize(item)),
      applied_at: value.appliedAt,
      applied_coupon: AppliedCouponIdSerializer.serialize(value.appliedCoupon),
      dates: GrantDatesSerializer.serialize(value.dates),
      discount: DiscountValueSerializer.serialize(value.discount),
      id: OfferGrantIdSerializer.serialize(value.id),
      source: OfferGrantSourceSerializer.serialize(value.source),
      status: SubscriptionGrantStatusSerializer.serialize(value.status),
      type: value.type ?? "discount",
      window: OfferGrantWindowSerializer.serialize(value.window),
    };
  },
};
