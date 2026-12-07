// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `rrsn_` and base62. */
export type RetentionReasonId = string;

/** Converts `RetentionReasonId` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionReasonIdSerializer = {
  parse(json: any, path = "$"): RetentionReasonId {
    return decodeString(json, path);
  },

  serialize(value: RetentionReasonId): any {
    return value;
  },
};
