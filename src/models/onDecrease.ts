// this file is @generated
import { decodeString } from "../decode.js";
/**
 * When a decrease of a subscription's count takes effect: `at_period_end` (the default), the
 * count billed until the next renewal; `immediately`, the unused time given back.
 */
export const OnDecrease = {
  AtPeriodEnd: "at_period_end",
  Immediately: "immediately",
} as const;
export type OnDecrease = (typeof OnDecrease)[keyof typeof OnDecrease] | (string & {});

/** Converts `OnDecrease` values from (`parse`) and to (`serialize`) their JSON form. */
export const OnDecreaseSerializer = {
  parse(json: any, path = "$"): OnDecrease {
    return decodeString(json, path);
  },

  serialize(value: OnDecrease): any {
    return value;
  },
};
