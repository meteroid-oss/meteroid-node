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
import { type PortalScope, PortalScopeSerializer } from "./portalScope.js";
import { type ResourceName, ResourceNameSerializer } from "./resourceName.js";
/** The token asked for; the body may be left out (a day, every scope). */
export interface CreatePortalToken {
  /** The attributes it may assert, `{"site.environment": "staging"}`. */
  attributes?: { [key: string]: string } | undefined;
  /** Lifetime in seconds, 60 to 2592000 (30 days); a day by default. */
  expiresIn?: number | null | undefined;
  /**
   * The one resource a browser holding the token may check and read the entitlements of
   * (`{"id": …}` or `{"type": …, "key": …}`); without it, the customer only.
   */
  resource?: ResourceName | null | undefined;
  /**
   * Your page to send the customer back to after a payment provider's own page (adding a card
   * or a mandate, paying an invoice), with `meteroid_status=succeeded|processing|failed|canceled`.
   * A hint for your UI: confirm through the API or a webhook. Without it, the customer stays on
   * the portal. An embedded portal ignores it: its tab closes and the embed reports the outcome.
   */
  returnUrl?: string | null | undefined;
  /**
   * Every scope by default; `["read"]` for a token that only reads, e.g. to gate features in
   * a browser.
   */
  scopes?: PortalScope[] | null | undefined;
}

/** Converts `CreatePortalToken` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreatePortalTokenSerializer = {
  parse(json: any, path = "$"): CreatePortalToken {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "attributes",
        "expires_in",
        "resource",
        "return_url",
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
          : undefined,
      expiresIn:
        json["expires_in"] != null
          ? decodeInteger(json["expires_in"], path, "expires_in")
          : json["expires_in"],
      resource:
        json["resource"] != null
          ? ResourceNameSerializer.parse(json["resource"], decodePath(path, "resource"))
          : json["resource"],
      returnUrl:
        json["return_url"] != null
          ? decodeString(json["return_url"], path, "return_url")
          : json["return_url"],
      scopes:
        json["scopes"] != null
          ? decodeList(
              json["scopes"],
              path,
              "scopes",
              (item: any, p: string, i: number) =>
                PortalScopeSerializer.parse(item, decodePath(p, i))
            )
          : json["scopes"],
    };
  },

  serialize(value: CreatePortalToken): any {
    return {
      ...extraProperties(value, [
        "attributes",
        "expiresIn",
        "resource",
        "returnUrl",
        "scopes",
      ]),
      attributes: value.attributes,
      expires_in: value.expiresIn,
      resource:
        value.resource != null
          ? ResourceNameSerializer.serialize(value.resource)
          : value.resource,
      return_url: value.returnUrl,
      scopes:
        value.scopes != null
          ? value.scopes.map((item: any) => PortalScopeSerializer.serialize(item))
          : value.scopes,
    };
  },
};
