// this file is @generated
import { decodeString } from "../decode.js";
/**
 * When a change takes effect: `immediate` now, prorated; `period_end` at the end of the current
 * period; `date` on `date` (cancellations only).
 */
export const WhenType = {
  Immediate: "immediate",
  PeriodEnd: "period_end",
  Date: "date",
} as const;
export type WhenType = (typeof WhenType)[keyof typeof WhenType] | (string & {});

/** Converts `WhenType` values from (`parse`) and to (`serialize`) their JSON form. */
export const WhenTypeSerializer = {
  parse(json: any, path = "$"): WhenType {
    return decodeString(json, path);
  },

  serialize(value: WhenType): any {
    return value;
  },
};
