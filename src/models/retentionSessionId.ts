// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `rses_` and base62. */
export type RetentionSessionId = string;

/** Converts `RetentionSessionId` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionSessionIdSerializer = {
  parse(json: any, path = "$"): RetentionSessionId {
    return decodeString(json, path);
  },

  serialize(value: RetentionSessionId): any {
    return value;
  },
};
