// this file is @generated
import { decodeString } from "../decode.js";
/** What a timeline entry is of. */
export const TimelineOwnerType = {
  Phase: "phase",
  Item: "item",
  Renewal: "renewal",
} as const;
export type TimelineOwnerType =
  | (typeof TimelineOwnerType)[keyof typeof TimelineOwnerType]
  | (string & {});

/** Converts `TimelineOwnerType` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineOwnerTypeSerializer = {
  parse(json: any, path = "$"): TimelineOwnerType {
    return decodeString(json, path);
  },

  serialize(value: TimelineOwnerType): any {
    return value;
  },
};
