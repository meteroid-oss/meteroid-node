// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `rc_` and base62. */
export type RateCardId = string;

/** Converts `RateCardId` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateCardIdSerializer = {
  parse(json: any, path = "$"): RateCardId {
    return decodeString(json, path);
  },

  serialize(value: RateCardId): any {
    return value;
  },
};
