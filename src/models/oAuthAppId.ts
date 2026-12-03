// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `app_` and base62. */
export type OAuthAppId = string;

/** Converts `OAuthAppId` values from (`parse`) and to (`serialize`) their JSON form. */
export const OAuthAppIdSerializer = {
  parse(json: any, path = "$"): OAuthAppId {
    return decodeString(json, path);
  },

  serialize(value: OAuthAppId): any {
    return value;
  },
};
