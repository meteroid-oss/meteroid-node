// this file is @generated
import { decodeString } from "../decode.js";
/** `sales_led` for a subscription a person sold (its reasons say how), else `self_serve`. */
export const RolloutSegment = {
  SelfServe: "self_serve",
  SalesLed: "sales_led",
} as const;
export type RolloutSegment =
  | (typeof RolloutSegment)[keyof typeof RolloutSegment]
  | (string & {});

/** Converts `RolloutSegment` values from (`parse`) and to (`serialize`) their JSON form. */
export const RolloutSegmentSerializer = {
  parse(json: any, path = "$"): RolloutSegment {
    return decodeString(json, path);
  },

  serialize(value: RolloutSegment): any {
    return value;
  },
};
