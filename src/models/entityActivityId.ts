// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `act_` and base62. */
export type EntityActivityId = string;

/** Converts `EntityActivityId` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntityActivityIdSerializer = {
  parse(json: any, path = "$"): EntityActivityId {
    return decodeString(json, path);
  },

  serialize(value: EntityActivityId): any {
    return value;
  },
};
