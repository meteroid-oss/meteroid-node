// this file is @generated
import { decodeString } from "../decode.js";
/** Who changed something: a user, the customer, an API key, an OAuth app, or Meteroid itself. */
export const EventActorType = {
  User: "user",
  Customer: "customer",
  System: "system",
  ApiKey: "api_key",
  OauthApp: "oauth_app",
  Workflow: "workflow",
} as const;
export type EventActorType =
  | (typeof EventActorType)[keyof typeof EventActorType]
  | (string & {});

/** Converts `EventActorType` values from (`parse`) and to (`serialize`) their JSON form. */
export const EventActorTypeSerializer = {
  parse(json: any, path = "$"): EventActorType {
    return decodeString(json, path);
  },

  serialize(value: EventActorType): any {
    return value;
  },
};
