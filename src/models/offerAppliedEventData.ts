// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeList, decodeObject, decodePath } from "../decode.js";
import { type CouponRef, CouponRefSerializer } from "./couponRef.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import {
  type OfferGrantSourceType,
  OfferGrantSourceTypeSerializer,
} from "./offerGrantSourceType.js";
import { type OfferRef, OfferRefSerializer } from "./offerRef.js";
import { type Subscription, SubscriptionSerializer } from "./subscription.js";
import {
  type SubscriptionGrant,
  SubscriptionGrantSerializer,
} from "./subscriptionGrant.js";
/**
 * An offer was applied to a subscription: its plan's start offer or a catalog offer at its
 * creation, one a coupon's code, the cancel flow or a signed quote gives, or one applied to the
 * running subscription. Sent once per application.
 */
export interface OfferAppliedEventData {
  appliedAt: Date;
  /** The coupon whose code gave it. */
  coupon?: CouponRef | undefined;
  customer: CustomerRef;
  /** The grants it gives, as the subscription's `grants` read them. */
  grants: SubscriptionGrant[];
  /** The offer applied. */
  offer: OfferRef;
  /** How it came to the subscription. */
  source: OfferGrantSourceType;
  /** The subscription, as `GET /subscriptions/{id}` reads it. */
  subscription: Subscription;
}

/** Converts `OfferAppliedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferAppliedEventDataSerializer = {
  parse(json: any, path = "$"): OfferAppliedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applied_at",
        "coupon",
        "customer",
        "grants",
        "offer",
        "source",
        "subscription",
      ]),
      appliedAt: decodeDateTime(json["applied_at"], path, "applied_at"),
      coupon:
        json["coupon"] != null
          ? CouponRefSerializer.parse(json["coupon"], decodePath(path, "coupon"))
          : undefined,
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      grants: decodeList(
        json["grants"],
        path,
        "grants",
        (item: any, p: string, i: number) =>
          SubscriptionGrantSerializer.parse(item, decodePath(p, i))
      ),
      offer: OfferRefSerializer.parse(json["offer"], decodePath(path, "offer")),
      source: OfferGrantSourceTypeSerializer.parse(
        json["source"],
        decodePath(path, "source")
      ),
      subscription: SubscriptionSerializer.parse(
        json["subscription"],
        decodePath(path, "subscription")
      ),
    };
  },

  serialize(value: OfferAppliedEventData): any {
    return {
      ...extraProperties(value, [
        "appliedAt",
        "coupon",
        "customer",
        "grants",
        "offer",
        "source",
        "subscription",
      ]),
      applied_at: value.appliedAt,
      coupon:
        value.coupon != null ? CouponRefSerializer.serialize(value.coupon) : undefined,
      customer: CustomerRefSerializer.serialize(value.customer),
      grants: value.grants.map((item: any) =>
        SubscriptionGrantSerializer.serialize(item)
      ),
      offer: OfferRefSerializer.serialize(value.offer),
      source: OfferGrantSourceTypeSerializer.serialize(value.source),
      subscription: SubscriptionSerializer.serialize(value.subscription),
    };
  },
};
