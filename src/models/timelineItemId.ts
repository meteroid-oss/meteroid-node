// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `tli_` and base62. */
export type TimelineItemId = string;

/** Converts `TimelineItemId` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineItemIdSerializer = {
  parse(json: any, path = "$"): TimelineItemId {
    return decodeString(json, path);
  },

  serialize(value: TimelineItemId): any {
    return value;
  },
};
