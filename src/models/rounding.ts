// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How a period's usage is rounded once divided by `factor`: `up`, `down`, `nearest` (halves
 * away from zero), `nearest_half` (to the nearest 0.5), `nearest_decile` (to the nearest 0.1),
 * or `none` (kept as divided).
 */
export const Rounding = {
  Up: "up",
  Down: "down",
  Nearest: "nearest",
  NearestHalf: "nearest_half",
  NearestDecile: "nearest_decile",
  None: "none",
} as const;
export type Rounding = (typeof Rounding)[keyof typeof Rounding] | (string & {});

/** Converts `Rounding` values from (`parse`) and to (`serialize`) their JSON form. */
export const RoundingSerializer = {
  parse(json: any, path = "$"): Rounding {
    return decodeString(json, path);
  },

  serialize(value: Rounding): any {
    return value;
  },
};
