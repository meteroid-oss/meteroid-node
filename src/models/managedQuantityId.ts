// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `mq_` and base62. */
export type ManagedQuantityId = string;

/** Converts `ManagedQuantityId` values from (`parse`) and to (`serialize`) their JSON form. */
export const ManagedQuantityIdSerializer = {
  parse(json: any, path = "$"): ManagedQuantityId {
    return decodeString(json, path);
  },

  serialize(value: ManagedQuantityId): any {
    return value;
  },
};
