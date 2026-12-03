// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `opt_` and base62. */
export type PlanOptionId = string;

/** Converts `PlanOptionId` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanOptionIdSerializer = {
  parse(json: any, path = "$"): PlanOptionId {
    return decodeString(json, path);
  },

  serialize(value: PlanOptionId): any {
    return value;
  },
};
