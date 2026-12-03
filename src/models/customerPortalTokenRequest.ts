// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type CustomerPortalScope,
  CustomerPortalScopeSerializer,
} from "./customerPortalScope.js";

export interface CustomerPortalTokenRequest {
  /** Attributes of that resource the token asserts, e.g. `{"site.environment": "staging"}`. */
  attributes?: { [key: string]: string } | null | undefined;
  /**
   * Token lifetime in seconds. Defaults to 86400 (24 hours).
   * Must be between 60 and 2592000 (30 days).
   */
  expiresInSeconds?: number | null | undefined;
  /**
   * The one resource the token's entitlement checks are for, by one of its type's keys, e.g.
   * `{"site_id": "s1"}`. The client API refuses any other; without it, the customer only.
   */
  resources?: { [key: string]: string } | null | undefined;
  /**
   * Scopes granted to the token. Defaults to `["read", "manage"]`.
   * Use `["read"]` for tokens that only read billing state, e.g. to gate features in a browser.
   */
  scopes?: CustomerPortalScope[] | null | undefined;
}

/** Converts `CustomerPortalTokenRequest` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerPortalTokenRequestSerializer = {
  parse(json: any, path = "$"): CustomerPortalTokenRequest {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "attributes",
        "expires_in_seconds",
        "resources",
        "scopes",
      ]),
      attributes:
        json["attributes"] != null
          ? decodeMap(
              json["attributes"],
              path,
              "attributes",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : json["attributes"],
      expiresInSeconds:
        json["expires_in_seconds"] != null
          ? decodeInteger(json["expires_in_seconds"], path, "expires_in_seconds")
          : json["expires_in_seconds"],
      resources:
        json["resources"] != null
          ? decodeMap(
              json["resources"],
              path,
              "resources",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : json["resources"],
      scopes:
        json["scopes"] != null
          ? decodeList(
              json["scopes"],
              path,
              "scopes",
              (item: any, p: string, i: number) =>
                CustomerPortalScopeSerializer.parse(item, decodePath(p, i))
            )
          : json["scopes"],
    };
  },

  serialize(value: CustomerPortalTokenRequest): any {
    return {
      ...extraProperties(value, [
        "attributes",
        "expiresInSeconds",
        "resources",
        "scopes",
      ]),
      attributes: value.attributes,
      expires_in_seconds: value.expiresInSeconds,
      resources: value.resources,
      scopes:
        value.scopes != null
          ? value.scopes.map((item: any) => CustomerPortalScopeSerializer.serialize(item))
          : value.scopes,
    };
  },
};
