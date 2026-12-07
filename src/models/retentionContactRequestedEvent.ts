// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import {
  type RetentionContactRequestedEventData,
  RetentionContactRequestedEventDataSerializer,
} from "./retentionContactRequestedEventData.js";
/** The payload of `retention.contact_requested` in API v2's shape, sent to an endpoint whose `api_version` is `2026-12-04` or later; `data` is a `RetentionContactRequestedEventData`. */
export interface RetentionContactRequestedEvent {
  /** The version the payload is rendered at: the endpoint's `api_version` when the event was processed. */
  apiVersion: string;
  /** When the event was recorded. */
  createdAt: Date;
  data: RetentionContactRequestedEventData;
  /** The event's id, also its `webhook-id` header: the same on every retry and to every endpoint. */
  id: EventId;
  /** The event type, which tells the payloads of `WebhookEvent` apart. */
  type: "retention.contact_requested";
}

/** Converts `RetentionContactRequestedEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionContactRequestedEventSerializer = {
  parse(json: any, path = "$"): RetentionContactRequestedEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["api_version", "created_at", "data", "id", "type"]),
      apiVersion: decodeString(json["api_version"], path, "api_version"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      data: RetentionContactRequestedEventDataSerializer.parse(
        json["data"],
        decodePath(path, "data")
      ),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "retention.contact_requested")
          : "retention.contact_requested",
    };
  },

  serialize(value: RetentionContactRequestedEvent): any {
    return {
      ...extraProperties(value, ["apiVersion", "createdAt", "data", "id", "type"]),
      api_version: value.apiVersion,
      created_at: value.createdAt,
      data: RetentionContactRequestedEventDataSerializer.serialize(value.data),
      id: EventIdSerializer.serialize(value.id),
      type: value.type ?? "retention.contact_requested",
    };
  },
};
