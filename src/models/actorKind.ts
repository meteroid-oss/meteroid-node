// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Who made a change: `system` (Meteroid itself), a dashboard `user`, an `api_key`, a
 * `customer` in its portal, a `quote_recipient`, or an `oauth_app` acting for a connected
 * account.
 */
export const ActorKind = {
  System: "system",
  User: "user",
  ApiKey: "api_key",
  Customer: "customer",
  QuoteRecipient: "quote_recipient",
  OauthApp: "oauth_app",
  Workflow: "workflow",
} as const;
export type ActorKind = (typeof ActorKind)[keyof typeof ActorKind] | (string & {});

/** Converts `ActorKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const ActorKindSerializer = {
  parse(json: any, path = "$"): ActorKind {
    return decodeString(json, path);
  },

  serialize(value: ActorKind): any {
    return value;
  },
};
