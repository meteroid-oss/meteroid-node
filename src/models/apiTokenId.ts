// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `tkn_` and base62. */
export type ApiTokenId = string;

/** Converts `ApiTokenId` values from (`parse`) and to (`serialize`) their JSON form. */
export const ApiTokenIdSerializer = {
  parse(json: any, path = "$"): ApiTokenId {
    return decodeString(json, path);
  },

  serialize(value: ApiTokenId): any {
    return value;
  },
};
