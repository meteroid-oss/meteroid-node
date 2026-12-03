// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";
import {
  type RetentionContactRequestEventData,
  RetentionContactRequestEventDataSerializer,
} from "./retentionContactRequestEventData.js";

export interface RetentionContactRequestWebhookEvent
  extends RetentionContactRequestEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `RetentionContactRequestWebhookEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionContactRequestWebhookEventSerializer = {
  parse(json: any, path = "$"): RetentionContactRequestWebhookEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "comment",
        "currency",
        "customer_id",
        "mrr_cents",
        "offer_title",
        "reason",
        "requested_at",
        "session_id",
        "subscription_id",
      ]),
      ...pickProperties(RetentionContactRequestEventDataSerializer.parse(json, path), [
        "comment",
        "currency",
        "customerId",
        "mrrCents",
        "offerTitle",
        "reason",
        "requestedAt",
        "sessionId",
        "subscriptionId",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: RetentionContactRequestWebhookEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "comment",
        "currency",
        "customerId",
        "mrrCents",
        "offerTitle",
        "reason",
        "requestedAt",
        "sessionId",
        "subscriptionId",
      ]),
      ...pickProperties(RetentionContactRequestEventDataSerializer.serialize(value), [
        "comment",
        "currency",
        "customer_id",
        "mrr_cents",
        "offer_title",
        "reason",
        "requested_at",
        "session_id",
        "subscription_id",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
