// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type CreditGrantUpdatedEventData,
  CreditGrantUpdatedEventDataSerializer,
} from "./creditGrantUpdatedEventData.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
/** The payload of `credit_grant.updated` in API v2's shape, sent to an endpoint whose `api_version` is `2026-12-04` or later; `data` is a `CreditGrantUpdatedEventData`. */
export interface CreditGrantUpdatedEvent {
  /** The version the payload is rendered at: the endpoint's `api_version` when the event was processed. */
  apiVersion: string;
  /** When the event was recorded. */
  createdAt: Date;
  data: CreditGrantUpdatedEventData;
  /** The event's id, also its `webhook-id` header: the same on every retry and to every endpoint. */
  id: EventId;
  /** The event type, which tells the payloads of `WebhookEvent` apart. */
  type: "credit_grant.updated";
}

/** Converts `CreditGrantUpdatedEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditGrantUpdatedEventSerializer = {
  parse(json: any, path = "$"): CreditGrantUpdatedEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["api_version", "created_at", "data", "id", "type"]),
      apiVersion: decodeString(json["api_version"], path, "api_version"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      data: CreditGrantUpdatedEventDataSerializer.parse(
        json["data"],
        decodePath(path, "data")
      ),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "credit_grant.updated")
          : "credit_grant.updated",
    };
  },

  serialize(value: CreditGrantUpdatedEvent): any {
    return {
      ...extraProperties(value, ["apiVersion", "createdAt", "data", "id", "type"]),
      api_version: value.apiVersion,
      created_at: value.createdAt,
      data: CreditGrantUpdatedEventDataSerializer.serialize(value.data),
      id: EventIdSerializer.serialize(value.id),
      type: value.type ?? "credit_grant.updated",
    };
  },
};
