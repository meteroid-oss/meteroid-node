// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
import { type WebhookEndpoint, WebhookEndpointSerializer } from "./webhookEndpoint.js";
/** The endpoint created, with its signing secret: read it again with `GET …/secret`. */
export interface CreatedWebhookEndpoint extends WebhookEndpoint {
  /** The signing secret, `whsec_` and the base64 of 24 random bytes, as `WebhookSecret`'s. */
  secret: string;
}

/** Converts `CreatedWebhookEndpoint` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreatedWebhookEndpointSerializer = {
  parse(json: any, path = "$"): CreatedWebhookEndpoint {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "secret",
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
      ...pickProperties(WebhookEndpointSerializer.parse(json, path), [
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
      secret: decodeString(json["secret"], path, "secret"),
    };
  },

  serialize(value: CreatedWebhookEndpoint): any {
    return {
      ...extraProperties(value, [
        "secret",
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
      ...pickProperties(WebhookEndpointSerializer.serialize(value), [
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
      secret: value.secret,
    };
  },
};
