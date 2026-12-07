// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `rofr_` and base62. */
export type RetentionOfferId = string;

/** Converts `RetentionOfferId` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionOfferIdSerializer = {
  parse(json: any, path = "$"): RetentionOfferId {
    return decodeString(json, path);
  },

  serialize(value: RetentionOfferId): any {
    return value;
  },
};
