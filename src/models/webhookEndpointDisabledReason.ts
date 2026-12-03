// this file is @generated
import { decodeString } from "../decode.js";

export const WebhookEndpointDisabledReason = {
  Manual: "MANUAL",
  AutoFailures: "AUTO_FAILURES",
  Gone: "GONE",
} as const;
export type WebhookEndpointDisabledReason =
  (typeof WebhookEndpointDisabledReason)[keyof typeof WebhookEndpointDisabledReason];

/** Converts `WebhookEndpointDisabledReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const WebhookEndpointDisabledReasonSerializer = {
  parse(json: any, path = "$"): WebhookEndpointDisabledReason {
    return decodeString(json, path) as WebhookEndpointDisabledReason;
  },

  serialize(value: WebhookEndpointDisabledReason | (string & {})): any {
    return value;
  },
};
