// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `spl_` and base62. */
export type SpendLimitId = string;

/** Converts `SpendLimitId` values from (`parse`) and to (`serialize`) their JSON form. */
export const SpendLimitIdSerializer = {
  parse(json: any, path = "$"): SpendLimitId {
    return decodeString(json, path);
  },

  serialize(value: SpendLimitId): any {
    return value;
  },
};
