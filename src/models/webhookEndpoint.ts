// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type DisabledReason, DisabledReasonSerializer } from "./disabledReason.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";
import {
  type WebhookEndpointId,
  WebhookEndpointIdSerializer,
} from "./webhookEndpointId.js";
import { type WebhookHeader, WebhookHeaderSerializer } from "./webhookHeader.js";
/** Where Meteroid POSTs the signed payloads of the events it subscribes to. */
export interface WebhookEndpoint {
  /**
   * The API version its payloads are rendered at: the `Meteroid-Version` it was created at,
   * or the one a patch set: v2's envelopes, whose `data` reads as the resource's v2 GET.
   * Absent on an endpoint created through v1 (or the dashboard before it pinned versions),
   * which keeps v1's payloads. A pinned endpoint never changes shape: only a patch moves it.
   */
  apiVersion?: string | undefined;
  /** Archived (`POST …/archive`): it receives nothing more, and is read only in that answer. */
  archived: boolean;
  /** When it was archived; absent on a live endpoint. */
  archivedAt?: Date | undefined;
  /** Failures since the last success; 0 again on any 2xx. */
  consecutiveFailures: number;
  /** When it was created. */
  createdAt: Date;
  /** What the endpoint is for, as the tenant wrote it. */
  description?: string | undefined;
  /** A disabled endpoint receives nothing: its deliveries are cancelled. */
  disabled: boolean;
  /** Why it is disabled; absent while it is enabled. */
  disabledReason?: DisabledReason | undefined;
  /**
   * The event types it receives, as a payload's `type` names them (`invoice.paid`). Empty:
   * every event type of its `api_version` but the beta ones, sent only to endpoints naming
   * them; with no `api_version` (API v1's payloads), API v1's event types.
   */
  eventTypes: EventType[];
  /** The headers sent with every delivery, beside the signature's. */
  headers: WebhookHeader[];
  /** The endpoint's id, `whe_…`. */
  id: WebhookEndpointId;
  /** When a delivery to it last failed. */
  lastFailureAt?: Date | undefined;
  /** When it last answered a delivery with a 2xx. */
  lastSuccessAt?: Date | undefined;
  /** Deliveries in flight at once, at most; set from the tenant's environment. */
  maxInFlight: number;
  /** A sensitive header waits for its value: the endpoint cannot be enabled before. */
  needsSetup: boolean;
  /**
   * Unreachable several times in a row: nothing is sent before then, then one delivery at a
   * time until it answers.
   */
  pausedUntil?: Date | undefined;
  /** Deliveries started per second, at most. */
  rateLimitPerSec?: number | undefined;
  /** When it last changed; absent if it never did. */
  updatedAt?: Date | undefined;
  /** The HTTPS URL deliveries are POSTed to. */
  url: string;
}

/** Converts `WebhookEndpoint` values from (`parse`) and to (`serialize`) their JSON form. */
export const WebhookEndpointSerializer = {
  parse(json: any, path = "$"): WebhookEndpoint {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "api_version",
        "archived",
        "archived_at",
        "consecutive_failures",
        "created_at",
        "description",
        "disabled",
        "disabled_reason",
        "event_types",
        "headers",
        "id",
        "last_failure_at",
        "last_success_at",
        "max_in_flight",
        "needs_setup",
        "paused_until",
        "rate_limit_per_sec",
        "updated_at",
        "url",
      ]),
      apiVersion:
        json["api_version"] != null
          ? decodeString(json["api_version"], path, "api_version")
          : undefined,
      archived: decodeBoolean(json["archived"], path, "archived"),
      archivedAt:
        json["archived_at"] != null
          ? decodeDateTime(json["archived_at"], path, "archived_at")
          : undefined,
      consecutiveFailures: decodeInteger(
        json["consecutive_failures"],
        path,
        "consecutive_failures"
      ),
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : undefined,
      disabled: decodeBoolean(json["disabled"], path, "disabled"),
      disabledReason:
        json["disabled_reason"] != null
          ? DisabledReasonSerializer.parse(
              json["disabled_reason"],
              decodePath(path, "disabled_reason")
            )
          : undefined,
      eventTypes: decodeList(
        json["event_types"],
        path,
        "event_types",
        (item: any, p: string, i: number) =>
          EventTypeSerializer.parse(item, decodePath(p, i))
      ),
      headers: decodeList(
        json["headers"],
        path,
        "headers",
        (item: any, p: string, i: number) =>
          WebhookHeaderSerializer.parse(item, decodePath(p, i))
      ),
      id: WebhookEndpointIdSerializer.parse(json["id"], decodePath(path, "id")),
      lastFailureAt:
        json["last_failure_at"] != null
          ? decodeDateTime(json["last_failure_at"], path, "last_failure_at")
          : undefined,
      lastSuccessAt:
        json["last_success_at"] != null
          ? decodeDateTime(json["last_success_at"], path, "last_success_at")
          : undefined,
      maxInFlight: decodeInteger(json["max_in_flight"], path, "max_in_flight"),
      needsSetup: decodeBoolean(json["needs_setup"], path, "needs_setup"),
      pausedUntil:
        json["paused_until"] != null
          ? decodeDateTime(json["paused_until"], path, "paused_until")
          : undefined,
      rateLimitPerSec:
        json["rate_limit_per_sec"] != null
          ? decodeInteger(json["rate_limit_per_sec"], path, "rate_limit_per_sec")
          : undefined,
      updatedAt:
        json["updated_at"] != null
          ? decodeDateTime(json["updated_at"], path, "updated_at")
          : undefined,
      url: decodeString(json["url"], path, "url"),
    };
  },

  serialize(value: WebhookEndpoint): any {
    return {
      ...extraProperties(value, [
        "apiVersion",
        "archived",
        "archivedAt",
        "consecutiveFailures",
        "createdAt",
        "description",
        "disabled",
        "disabledReason",
        "eventTypes",
        "headers",
        "id",
        "lastFailureAt",
        "lastSuccessAt",
        "maxInFlight",
        "needsSetup",
        "pausedUntil",
        "rateLimitPerSec",
        "updatedAt",
        "url",
      ]),
      api_version: value.apiVersion,
      archived: value.archived,
      archived_at: value.archivedAt,
      consecutive_failures: value.consecutiveFailures,
      created_at: value.createdAt,
      description: value.description,
      disabled: value.disabled,
      disabled_reason:
        value.disabledReason != null
          ? DisabledReasonSerializer.serialize(value.disabledReason)
          : undefined,
      event_types: value.eventTypes.map((item: any) =>
        EventTypeSerializer.serialize(item)
      ),
      headers: value.headers.map((item: any) => WebhookHeaderSerializer.serialize(item)),
      id: WebhookEndpointIdSerializer.serialize(value.id),
      last_failure_at: value.lastFailureAt,
      last_success_at: value.lastSuccessAt,
      max_in_flight: value.maxInFlight,
      needs_setup: value.needsSetup,
      paused_until: value.pausedUntil,
      rate_limit_per_sec: value.rateLimitPerSec,
      updated_at: value.updatedAt,
      url: value.url,
    };
  },
};
