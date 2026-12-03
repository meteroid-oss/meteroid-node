// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";
import {
  type OfferGrantEndedEventData,
  OfferGrantEndedEventDataSerializer,
} from "./offerGrantEndedEventData.js";

export interface OfferGrantEndedWebhookEvent extends OfferGrantEndedEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `OfferGrantEndedWebhookEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferGrantEndedWebhookEventSerializer = {
  parse(json: any, path = "$"): OfferGrantEndedWebhookEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "customer_id",
        "ended_at",
        "grant_id",
        "kind",
        "offer_id",
        "reason",
        "subscription_id",
      ]),
      ...pickProperties(OfferGrantEndedEventDataSerializer.parse(json, path), [
        "customerId",
        "endedAt",
        "grantId",
        "kind",
        "offerId",
        "reason",
        "subscriptionId",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: OfferGrantEndedWebhookEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "customerId",
        "endedAt",
        "grantId",
        "kind",
        "offerId",
        "reason",
        "subscriptionId",
      ]),
      ...pickProperties(OfferGrantEndedEventDataSerializer.serialize(value), [
        "customer_id",
        "ended_at",
        "grant_id",
        "kind",
        "offer_id",
        "reason",
        "subscription_id",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
