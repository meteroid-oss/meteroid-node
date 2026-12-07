// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type CreditGrantExpiredEventData,
  CreditGrantExpiredEventDataSerializer,
} from "./creditGrantExpiredEventData.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
/** The payload of `credit_grant.expired` in API v2's shape, sent to an endpoint whose `api_version` is `2026-12-04` or later; `data` is a `CreditGrantExpiredEventData`. */
export interface CreditGrantExpiredEvent {
  /** The version the payload is rendered at: the endpoint's `api_version` when the event was processed. */
  apiVersion: string;
  /** When the event was recorded. */
  createdAt: Date;
  data: CreditGrantExpiredEventData;
  /** The event's id, also its `webhook-id` header: the same on every retry and to every endpoint. */
  id: EventId;
  /** The event type, which tells the payloads of `WebhookEvent` apart. */
  type: "credit_grant.expired";
}

/** Converts `CreditGrantExpiredEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditGrantExpiredEventSerializer = {
  parse(json: any, path = "$"): CreditGrantExpiredEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["api_version", "created_at", "data", "id", "type"]),
      apiVersion: decodeString(json["api_version"], path, "api_version"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      data: CreditGrantExpiredEventDataSerializer.parse(
        json["data"],
        decodePath(path, "data")
      ),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "credit_grant.expired")
          : "credit_grant.expired",
    };
  },

  serialize(value: CreditGrantExpiredEvent): any {
    return {
      ...extraProperties(value, ["apiVersion", "createdAt", "data", "id", "type"]),
      api_version: value.apiVersion,
      created_at: value.createdAt,
      data: CreditGrantExpiredEventDataSerializer.serialize(value.data),
      id: EventIdSerializer.serialize(value.id),
      type: value.type ?? "credit_grant.expired",
    };
  },
};
