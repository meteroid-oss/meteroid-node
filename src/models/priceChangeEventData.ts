// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type CustomerRef, CustomerRefSerializer } from "./customerRef.js";
import { type PriceChange, PriceChangeSerializer } from "./priceChange.js";
import { type Subscription, SubscriptionSerializer } from "./subscription.js";
/**
 * A rollout's price change on a subscription: written on it to apply on its date
 * (`subscription.price_change.scheduled`), in force (`.applied`), or withdrawn before it
 * (`.withdrawn`; a ramp withdrawn after its first step stays at that step's prices).
 */
export interface PriceChangeEventData {
  customer: CustomerRef;
  occurredAt: Date;
  priceChange: PriceChange;
  /** The subscription, as `GET /subscriptions/{id}` reads it. */
  subscription: Subscription;
}

/** Converts `PriceChangeEventData` values from (`parse`) and to (`serialize`) their JSON form. */
export const PriceChangeEventDataSerializer = {
  parse(json: any, path = "$"): PriceChangeEventData {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "customer",
        "occurred_at",
        "price_change",
        "subscription",
      ]),
      customer: CustomerRefSerializer.parse(
        json["customer"],
        decodePath(path, "customer")
      ),
      occurredAt: decodeDateTime(json["occurred_at"], path, "occurred_at"),
      priceChange: PriceChangeSerializer.parse(
        json["price_change"],
        decodePath(path, "price_change")
      ),
      subscription: SubscriptionSerializer.parse(
        json["subscription"],
        decodePath(path, "subscription")
      ),
    };
  },

  serialize(value: PriceChangeEventData): any {
    return {
      ...extraProperties(value, [
        "customer",
        "occurredAt",
        "priceChange",
        "subscription",
      ]),
      customer: CustomerRefSerializer.serialize(value.customer),
      occurred_at: value.occurredAt,
      price_change: PriceChangeSerializer.serialize(value.priceChange),
      subscription: SubscriptionSerializer.serialize(value.subscription),
    };
  },
};
