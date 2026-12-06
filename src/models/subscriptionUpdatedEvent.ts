// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodePath, decodeString } from "../decode.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import {
  type PreviousAttributes,
  PreviousAttributesSerializer,
} from "./previousAttributes.js";
import { type Subscription, SubscriptionSerializer } from "./subscription.js";
/** The payload of `subscription.updated` in API v2's shape, sent to an endpoint whose `api_version` is `2026-12-04` or later; `data` is a `Subscription`. */
export interface SubscriptionUpdatedEvent {
  /** The version the payload is rendered at: the endpoint's `api_version` when the event was processed. */
  apiVersion: string;
  /** When the event was recorded. */
  createdAt: Date;
  data: Subscription;
  /** The event's id, also its `webhook-id` header: the same on every retry and to every endpoint. */
  id: EventId;
  /** What the change replaced. Absent when it replaced none of the attributes listed there. */
  previousAttributes?: PreviousAttributes | undefined;
  /** The event type, which tells the payloads of `WebhookEvent` apart. */
  type: "subscription.updated";
}

/** Converts `SubscriptionUpdatedEvent` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionUpdatedEventSerializer = {
  parse(json: any, path = "$"): SubscriptionUpdatedEvent {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "api_version",
        "created_at",
        "data",
        "id",
        "previous_attributes",
        "type",
      ]),
      apiVersion: decodeString(json["api_version"], path, "api_version"),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      data: SubscriptionSerializer.parse(json["data"], decodePath(path, "data")),
      id: EventIdSerializer.parse(json["id"], decodePath(path, "id")),
      previousAttributes:
        json["previous_attributes"] != null
          ? PreviousAttributesSerializer.parse(
              json["previous_attributes"],
              decodePath(path, "previous_attributes")
            )
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "subscription.updated")
          : "subscription.updated",
    };
  },

  serialize(value: SubscriptionUpdatedEvent): any {
    return {
      ...extraProperties(value, [
        "apiVersion",
        "createdAt",
        "data",
        "id",
        "previousAttributes",
        "type",
      ]),
      api_version: value.apiVersion,
      created_at: value.createdAt,
      data: SubscriptionSerializer.serialize(value.data),
      id: EventIdSerializer.serialize(value.id),
      previous_attributes:
        value.previousAttributes != null
          ? PreviousAttributesSerializer.serialize(value.previousAttributes)
          : undefined,
      type: value.type ?? "subscription.updated",
    };
  },
};
