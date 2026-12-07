// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type DeliveryStatus, DeliveryStatusSerializer } from "./deliveryStatus.js";
import { type EventId, EventIdSerializer } from "./eventId.js";
import {
  type WebhookDeliveryId,
  WebhookDeliveryIdSerializer,
} from "./webhookDeliveryId.js";
import {
  type WebhookEndpointId,
  WebhookEndpointIdSerializer,
} from "./webhookEndpointId.js";
/** One event queued for one endpoint. */
export interface WebhookDelivery {
  /** Attempts made so far, the resends' included. */
  attempts: number;
  /** When it ended: succeeded, failed or cancelled. */
  completedAt?: Date | undefined;
  /** When it was queued. */
  createdAt: Date;
  /** The endpoint it is sent to. */
  endpoint: WebhookEndpointId;
  /** The event delivered: its payload's `id`. */
  event: EventId;
  /** Its payload's `type`. */
  eventType: string;
  /** The delivery's id, `whd_…`: the one `POST /webhooks/deliveries/{id}/resend` takes. */
  id: WebhookDeliveryId;
  /** Why the last attempt failed, when it did. */
  lastError?: string | undefined;
  /** The HTTP status of the last answer. */
  lastResponseStatus?: number | undefined;
  /** Made by a resend or a test event. */
  manual: boolean;
  /** When the next attempt is due; absent once the delivery ended. */
  nextAttemptAt?: Date | undefined;
  /** Where it is in its retry cycle. */
  status: DeliveryStatus;
}

/** Converts `WebhookDelivery` values from (`parse`) and to (`serialize`) their JSON form. */
export const WebhookDeliverySerializer = {
  parse(json: any, path = "$"): WebhookDelivery {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "attempts",
        "completed_at",
        "created_at",
        "endpoint",
        "event",
        "event_type",
        "id",
        "last_error",
        "last_response_status",
        "manual",
        "next_attempt_at",
        "status",
      ]),
      attempts: decodeInteger(json["attempts"], path, "attempts"),
      completedAt:
        json["completed_at"] != null
          ? decodeDateTime(json["completed_at"], path, "completed_at")
          : undefined,
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      endpoint: WebhookEndpointIdSerializer.parse(
        json["endpoint"],
        decodePath(path, "endpoint")
      ),
      event: EventIdSerializer.parse(json["event"], decodePath(path, "event")),
      eventType: decodeString(json["event_type"], path, "event_type"),
      id: WebhookDeliveryIdSerializer.parse(json["id"], decodePath(path, "id")),
      lastError:
        json["last_error"] != null
          ? decodeString(json["last_error"], path, "last_error")
          : undefined,
      lastResponseStatus:
        json["last_response_status"] != null
          ? decodeInteger(json["last_response_status"], path, "last_response_status")
          : undefined,
      manual: decodeBoolean(json["manual"], path, "manual"),
      nextAttemptAt:
        json["next_attempt_at"] != null
          ? decodeDateTime(json["next_attempt_at"], path, "next_attempt_at")
          : undefined,
      status: DeliveryStatusSerializer.parse(json["status"], decodePath(path, "status")),
    };
  },

  serialize(value: WebhookDelivery): any {
    return {
      ...extraProperties(value, [
        "attempts",
        "completedAt",
        "createdAt",
        "endpoint",
        "event",
        "eventType",
        "id",
        "lastError",
        "lastResponseStatus",
        "manual",
        "nextAttemptAt",
        "status",
      ]),
      attempts: value.attempts,
      completed_at: value.completedAt,
      created_at: value.createdAt,
      endpoint: WebhookEndpointIdSerializer.serialize(value.endpoint),
      event: EventIdSerializer.serialize(value.event),
      event_type: value.eventType,
      id: WebhookDeliveryIdSerializer.serialize(value.id),
      last_error: value.lastError,
      last_response_status: value.lastResponseStatus,
      manual: value.manual,
      next_attempt_at: value.nextAttemptAt,
      status: DeliveryStatusSerializer.serialize(value.status),
    };
  },
};
