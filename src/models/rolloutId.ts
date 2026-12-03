// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `rlt_` and base62. */
export type RolloutId = string;

/** Converts `RolloutId` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutIdSerializer = {
  parse(json: any, path = "$"): RolloutId {
    return decodeString(json, path);
  },

  serialize(value: RolloutId): any {
    return value;
  },
};
