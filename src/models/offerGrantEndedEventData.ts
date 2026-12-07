// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import {
  type OfferGrantEndReason,
  OfferGrantEndReasonSerializer,
} from "./offerGrantEndReason.js";
import { type OfferRef, OfferRefSerializer } from "./offerRef.js";
import { type Subscription, SubscriptionSerializer } from "./subscription.js";
import {
  type SubscriptionGrant,
  SubscriptionGrantSerializer,
} from "./subscriptionGrant.js";
/**
 * A grant of an offer applied to a subscription ended: its window over, its subscription
 * ended or never started, or ended early on request.
 */
export interface OfferGrantEndedEventData {
  customer: CustomerRef;
  /** When it ended. */
  endedAt: Date;
  /** The grant, as the subscription's `grants` read it. */
  grant: SubscriptionGrant;
  /** The offer that gave it. */
  offer: OfferRef;
  reason: OfferGrantEndReason;
  /** The subscription, as `GET /subscriptions/{id}` reads it. */
  subscription: Subscription;
}

/** Converts `OfferGrantEndedEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantEndedEventDataSerializer = {
  parse(json: any, path = "$"): OfferGrantEndedEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "customer",
        "ended_at",
        "grant",
        "offer",
        "reason",
        "subscription",
      ]),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      endedAt: decodeDateTime(json["ended_at"], path, "ended_at"),
      grant: SubscriptionGrantSerializer.parse(json["grant"], decodePath(path, "grant")),
      offer: OfferRefSerializer.parse(json["offer"], decodePath(path, "offer")),
      reason: OfferGrantEndReasonSerializer.parse(
        json["reason"],
        decodePath(path, "reason")
      ),
      subscription: SubscriptionSerializer.parse(
        json["subscription"],
        decodePath(path, "subscription")
      ),
    };
  },

  serialize(value: OfferGrantEndedEventData): any {
    return {
      ...extraProperties(value, [
        "customer",
        "endedAt",
        "grant",
        "offer",
        "reason",
        "subscription",
      ]),
      customer: CustomerRefSerializer.serialize(value.customer),
      ended_at: value.endedAt,
      grant: SubscriptionGrantSerializer.serialize(value.grant),
      offer: OfferRefSerializer.serialize(value.offer),
      reason: OfferGrantEndReasonSerializer.serialize(value.reason),
      subscription: SubscriptionSerializer.serialize(value.subscription),
    };
  },
};
