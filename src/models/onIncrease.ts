// this file is @generated
import { decodeString } from "../decode.js";
/**
 * When an increase of a subscription's count takes effect: `immediately` (the default), billed
 * as the change's collection mode says; `next_period`, from the next renewal, nothing billed
 * now.
 */
export const OnIncrease = {
  Immediately: "immediately",
  NextPeriod: "next_period",
} as const;
export type OnIncrease = (typeof OnIncrease)[keyof typeof OnIncrease] | (string & {});

/** Converts `OnIncrease` values from (`parse`) and to (`serialize`) their JSON form. */
export const OnIncreaseSerializer = {
  parse(json: any, path = "$"): OnIncrease {
    return decodeString(json, path);
  },

  serialize(value: OnIncrease): any {
    return value;
  },
};
