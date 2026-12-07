// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import {
  type PriceChangeEventData,
  PriceChangeEventDataSerializer,
} from "./priceChangeEventData.js";
/** The payload of `subscription.price_change.scheduled` in API v2's shape, sent to an endpoint whose `api_version` is `2026-12-04` or later; `data` is a `PriceChangeEventData`. */
export interface SubscriptionPriceChangeScheduledEvent {
  /** The version the payload is rendered at: the endpoint's `api_version` when the event was processed. */
  apiVersion: string;
  /** When the event was recorded. */
  createdAt: Date;
  data: PriceChangeEventData;
  /** The event's id, also its `webhook-id` header: the same on every retry and to every endpoint. */
  id: EventId;
  /** The event type, which tells the payloads of `WebhookEvent` apart. */
  type: "subscription.price_change.scheduled";
}

/** Converts `SubscriptionPriceChangeScheduledEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionPriceChangeScheduledEventSerializer = {
  parse(json: any, path = "$"): SubscriptionPriceChangeScheduledEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["api_version", "created_at", "data", "id", "type"]),
      apiVersion: decodeString(json["api_version"], path, "api_version"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      data: PriceChangeEventDataSerializer.parse(json["data"], decodePath(path, "data")),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      type:
        json["type"] != null
          ? (decodeString(
              json["type"],
              path,
              "type"
            ) as "subscription.price_change.scheduled")
          : "subscription.price_change.scheduled",
    };
  },

  serialize(value: SubscriptionPriceChangeScheduledEvent): any {
    return {
      ...extraProperties(value, ["apiVersion", "createdAt", "data", "id", "type"]),
      api_version: value.apiVersion,
      created_at: value.createdAt,
      data: PriceChangeEventDataSerializer.serialize(value.data),
      id: EventIdSerializer.serialize(value.id),
      type: value.type ?? "subscription.price_change.scheduled",
    };
  },
};
