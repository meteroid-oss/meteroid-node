// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `alrt_` and base62. */
export type AlertId = string;

/** Converts `AlertId` values from (`parse`) and to (`serialize`) their JSON form. */
export const AlertIdSerializer = {
  parse(json: any, path = "$"): AlertId {
    return decodeString(json, path);
  },

  serialize(value: AlertId): any {
    return value;
  },
};
