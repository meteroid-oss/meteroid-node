// this file is @generated
import { decodeString } from "../decode.js";
/** What a change does to an entry of the timeline. */
export const TimelineChangeEffect = {
  Kept: "kept",
  Inactive: "inactive",
  Prorated: "prorated",
  Dropped: "dropped",
  SwitchReplaced: "switch_replaced",
} as const;
export type TimelineChangeEffect =
  | (typeof TimelineChangeEffect)[keyof typeof TimelineChangeEffect]
  | (string & {});

/** Converts `TimelineChangeEffect` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimelineChangeEffectSerializer = {
  parse(json: any, path = "$"): TimelineChangeEffect {
    return decodeString(json, path);
  },

  serialize(value: TimelineChangeEffect): any {
    return value;
  },
};
