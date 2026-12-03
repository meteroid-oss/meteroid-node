// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeList, decodeObject, decodePath } from "../decode.js";
import { type CouponId, CouponIdSerializer } from "./couponId.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
import {
  type OfferApplicationSource,
  OfferApplicationSourceSerializer,
} from "./offerApplicationSource.js";
import { type OfferGrantId, OfferGrantIdSerializer } from "./offerGrantId.js";
import { type OfferId, OfferIdSerializer } from "./offerId.js";
import { type SubscriptionId, SubscriptionIdSerializer } from "./subscriptionId.js";
/** An offer was applied to a subscription: at its creation, from a coupon, or later. */
export interface OfferAppliedEventData {
  appliedAt: Date;
  /** The coupon whose code gave it. */
  couponId?: CouponId | null | undefined;
  customerId: CustomerId;
  /** The grants it gives. */
  grantIds: OfferGrantId[];
  offerId: OfferId;
  /** Absent for a source this version does not know. */
  source?: (OfferApplicationSource | (string & {})) | null | undefined;
  subscriptionId: SubscriptionId;
}

/** Converts `OfferAppliedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferAppliedEventDataSerializer = {
  parse(json: any, path = "$"): OfferAppliedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applied_at",
        "coupon_id",
        "customer_id",
        "grant_ids",
        "offer_id",
        "source",
        "subscription_id",
      ]),
      appliedAt: decodeDateTime(json["applied_at"], path, "applied_at"),
      couponId:
        json["coupon_id"] != null
          ? CouponIdSerializer.parse(json["coupon_id"], decodePath(path, "coupon_id"))
          : json["coupon_id"],
      customerId: CustomerIdSerializer.parse(
        json["customer_id"],
        decodePath(path, "customer_id")
      ),
      grantIds: decodeList(
        json["grant_ids"],
        path,
        "grant_ids",
        (item: any, p: string, i: number) =>
          OfferGrantIdSerializer.parse(item, decodePath(p, i))
      ),
      offerId: OfferIdSerializer.parse(json["offer_id"], decodePath(path, "offer_id")),
      source:
        json["source"] != null
          ? OfferApplicationSourceSerializer.parse(
              json["source"],
              decodePath(path, "source")
            )
          : json["source"],
      subscriptionId: SubscriptionIdSerializer.parse(
        json["subscription_id"],
        decodePath(path, "subscription_id")
      ),
    };
  },

  serialize(value: OfferAppliedEventData): any {
    return {
      ...extraProperties(value, [
        "appliedAt",
        "couponId",
        "customerId",
        "grantIds",
        "offerId",
        "source",
        "subscriptionId",
      ]),
      applied_at: value.appliedAt,
      coupon_id:
        value.couponId != null
          ? CouponIdSerializer.serialize(value.couponId)
          : value.couponId,
      customer_id: CustomerIdSerializer.serialize(value.customerId),
      grant_ids: value.grantIds.map((item: any) =>
        OfferGrantIdSerializer.serialize(item)
      ),
      offer_id: OfferIdSerializer.serialize(value.offerId),
      source:
        value.source != null
          ? OfferApplicationSourceSerializer.serialize(value.source)
          : value.source,
      subscription_id: SubscriptionIdSerializer.serialize(value.subscriptionId),
    };
  },
};
