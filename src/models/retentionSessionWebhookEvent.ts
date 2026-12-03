// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";
import {
  type RetentionSessionEventData,
  RetentionSessionEventDataSerializer,
} from "./retentionSessionEventData.js";

export interface RetentionSessionWebhookEvent extends RetentionSessionEventData {
  id: EventId;
  timestamp: Date;
  type: EventType | (string & {});
}

/** Converts `RetentionSessionWebhookEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionSessionWebhookEventSerializer = {
  parse(json: any, path = "$"): RetentionSessionWebhookEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "id",
        "timestamp",
        "type",
        "comment",
        "completed_at",
        "customer_id",
        "effective_date",
        "offer_kind",
        "offer_title",
        "outcome",
        "reason",
        "session_id",
        "subscription_id",
      ]),
      ...pickProperties(RetentionSessionEventDataSerializer.parse(json, path), [
        "comment",
        "completedAt",
        "customerId",
        "effectiveDate",
        "offerKind",
        "offerTitle",
        "outcome",
        "reason",
        "sessionId",
        "subscriptionId",
      ]),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      timestamp: decodeDateTime(json["timestamp"], path, "timestamp"),
      type: EventTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: RetentionSessionWebhookEvent): any {
    return {
      ...extraProperties(value, [
        "id",
        "timestamp",
        "type",
        "comment",
        "completedAt",
        "customerId",
        "effectiveDate",
        "offerKind",
        "offerTitle",
        "outcome",
        "reason",
        "sessionId",
        "subscriptionId",
      ]),
      ...pickProperties(RetentionSessionEventDataSerializer.serialize(value), [
        "comment",
        "completed_at",
        "customer_id",
        "effective_date",
        "offer_kind",
        "offer_title",
        "outcome",
        "reason",
        "session_id",
        "subscription_id",
      ]),
      id: EventIdSerializer.serialize(value.id),
      timestamp: value.timestamp,
      type: EventTypeSerializer.serialize(value.type),
    };
  },
};
