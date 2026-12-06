// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodeString } from "../decode.js";
/**
 * A token opening the customer portal. A call may return the token of an earlier one with the
 * same scopes, with up to 10% less lifetime: rely on `expires_at`.
 */
export interface PortalToken {
  /** The base URL of the API a browser calls with the token. */
  apiUrl: string;
  /** When the token stops being accepted. */
  expiresAt: Date;
  /** The bearer token the portal and the client API (`api_url`) take. */
  token: string;
  /** The hosted portal, the token included. */
  url: string;
}

/** Converts `PortalToken` values from (`parse`) and to (`serialize`) their JSON form. */
export const PortalTokenSerializer = {
  parse(json: any, path = "$"): PortalToken {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["api_url", "expires_at", "token", "url"]),
      apiUrl: decodeString(json["api_url"], path, "api_url"),
      expiresAt: decodeDateTime(json["expires_at"], path, "expires_at"),
      token: decodeString(json["token"], path, "token"),
      url: decodeString(json["url"], path, "url"),
    };
  },

  serialize(value: PortalToken): any {
    return {
      ...extraProperties(value, ["apiUrl", "expiresAt", "token", "url"]),
      api_url: value.apiUrl,
      expires_at: value.expiresAt,
      token: value.token,
      url: value.url,
    };
  },
};
