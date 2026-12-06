// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type EventType, EventTypeSerializer } from "./eventType.js";
import {
  type WebhookHeaderInput,
  WebhookHeaderInputSerializer,
} from "./webhookHeaderInput.js";
/**
 * A merge patch: a field left out is unchanged, `null` clears it; `event_types` and `headers`
 * replace the lists. Enabling an endpoint again resets its failure count.
 */
export interface UpdateWebhookEndpoint {
  /**
   * Pins its payloads to a published version (`2026-12-04`), from its next event on; it
   * cannot be removed.
   */
  apiVersion?: string | null | undefined;
  /** `null` clears it. */
  description?: string | null | undefined;
  /**
   * `true` disables it (`disabled_reason: manual`); `false` enables it again and resets its
   * failure count.
   */
  disabled?: boolean | null | undefined;
  /**
   * Replaces the list; empty receives every event type of its `api_version` but the beta
   * ones (API v1's event types with no `api_version`).
   */
  eventTypes?: EventType[] | null | undefined;
  /** Replaces the list; a sensitive header sent without a value keeps the one it has. */
  headers?: WebhookHeaderInput[] | null | undefined;
  /** 1 to 1000; `null` removes the limit. */
  rateLimitPerSec?: number | null | undefined;
  /** Another HTTPS URL, checked as on create. */
  url?: string | null | undefined;
}

/** Converts `UpdateWebhookEndpoint` values from (`parse`) and to (`serialize`) their JSON form. */
export const UpdateWebhookEndpointSerializer = {
  parse(json: any, path = "$"): UpdateWebhookEndpoint {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "api_version",
        "description",
        "disabled",
        "event_types",
        "headers",
        "rate_limit_per_sec",
        "url",
      ]),
      apiVersion:
        json["api_version"] != null
          ? decodeString(json["api_version"], path, "api_version")
          : json["api_version"],
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      disabled:
        json["disabled"] != null
          ? decodeBoolean(json["disabled"], path, "disabled")
          : json["disabled"],
      eventTypes:
        json["event_types"] != null
          ? decodeList(
              json["event_types"],
              path,
              "event_types",
              (item: any, p: string, i: number) =>
                EventTypeSerializer.parse(item, decodePath(p, i))
            )
          : json["event_types"],
      headers:
        json["headers"] != null
          ? decodeList(
              json["headers"],
              path,
              "headers",
              (item: any, p: string, i: number) =>
                WebhookHeaderInputSerializer.parse(item, decodePath(p, i))
            )
          : json["headers"],
      rateLimitPerSec:
        json["rate_limit_per_sec"] != null
          ? decodeInteger(json["rate_limit_per_sec"], path, "rate_limit_per_sec")
          : json["rate_limit_per_sec"],
      url: json["url"] != null ? decodeString(json["url"], path, "url") : json["url"],
    };
  },

  serialize(value: UpdateWebhookEndpoint): any {
    return {
      ...extraProperties(value, [
        "apiVersion",
        "description",
        "disabled",
        "eventTypes",
        "headers",
        "rateLimitPerSec",
        "url",
      ]),
      api_version: value.apiVersion,
      description: value.description,
      disabled: value.disabled,
      event_types:
        value.eventTypes != null
          ? value.eventTypes.map((item: any) => EventTypeSerializer.serialize(item))
          : value.eventTypes,
      headers:
        value.headers != null
          ? value.headers.map((item: any) => WebhookHeaderInputSerializer.serialize(item))
          : value.headers,
      rate_limit_per_sec: value.rateLimitPerSec,
      url: value.url,
    };
  },
};
