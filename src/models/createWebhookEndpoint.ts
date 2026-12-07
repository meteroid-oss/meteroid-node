// this file is @generated
import { extraProperties } from "../json.js";
import {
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
/** An endpoint to create: where to POST, which event types, and the headers to send. */
export interface CreateWebhookEndpoint {
  /** What the endpoint is for; blank reads as none. */
  description?: string | null | undefined;
  /**
   * As a payload's `type` names them; every event type of its `api_version` but the beta
   * ones when empty.
   */
  eventTypes?: EventType[] | undefined;
  /** Headers to send with every delivery. */
  headers?: WebhookHeaderInput[] | undefined;
  /** Deliveries started per second, at most: 1 to 1000; none by default. */
  rateLimitPerSec?: number | null | undefined;
  /** HTTPS; private and loopback addresses are refused unless the instance allows them. */
  url: string;
}

/** Converts `CreateWebhookEndpoint` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateWebhookEndpointSerializer = {
  parse(json: any, path = "$"): CreateWebhookEndpoint {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "description",
        "event_types",
        "headers",
        "rate_limit_per_sec",
        "url",
      ]),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      eventTypes:
        json["event_types"] != null
          ? decodeList(
              json["event_types"],
              path,
              "event_types",
              (item: any, p: string, i: number) =>
                EventTypeSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      headers:
        json["headers"] != null
          ? decodeList(
              json["headers"],
              path,
              "headers",
              (item: any, p: string, i: number) =>
                WebhookHeaderInputSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      rateLimitPerSec:
        json["rate_limit_per_sec"] != null
          ? decodeInteger(json["rate_limit_per_sec"], path, "rate_limit_per_sec")
          : json["rate_limit_per_sec"],
      url: decodeString(json["url"], path, "url"),
    };
  },

  serialize(value: CreateWebhookEndpoint): any {
    return {
      ...extraProperties(value, [
        "description",
        "eventTypes",
        "headers",
        "rateLimitPerSec",
        "url",
      ]),
      description: value.description,
      event_types:
        value.eventTypes != null
          ? value.eventTypes.map((item: any) => EventTypeSerializer.serialize(item))
          : undefined,
      headers:
        value.headers != null
          ? value.headers.map((item: any) => WebhookHeaderInputSerializer.serialize(item))
          : undefined,
      rate_limit_per_sec: value.rateLimitPerSec,
      url: value.url,
    };
  },
};
